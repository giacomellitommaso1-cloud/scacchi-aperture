// V2-018, solo misura (non cambia nulla): negli alberi unici, le mie mosse consigliate che secondo la linea del motore lasciano
// prendere un pedone o più, quando la mossa migliore non cede niente. Uso: npx tsx scripts/misura-cessioni.ts
// Legge public/data (alberi, posizioni, aperture) e scrive reports/data/cessioni.json. Ripetibile, nessuna rete, nessun motore.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { applicaUci, materiale, positionKey } from '../src/core/chess';
import type { AlberoUnito, Color, Evaluation, FileAlberoUnito, NodoUnito, PvLine } from '../src/core/model';
import { MIN_EVAL_DEPTH } from '../src/core/params';
import { INITIAL_FEN, keyLineOf } from '../src/core/repertoire';
import { findLine, lineScore, povScore, usableEval } from '../src/core/repertoire/score';
import { leggiAperture, leggiPosizioni } from './lib/dati-pubblicati';
import { RE_ALBERO_UNITO } from './lib/repertori-uniti';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

/** Semimosse della linea guardate al massimo: la mia mossa e tre coppie di risposta e controrisposta. */
const ORIZZONTE = 7;
/** Perdite minime secondo il motore (centipedoni) con cui stimare l'effetto della regola. */
const SOGLIE_CP = [0, 20, 30, 50];
const ESEMPI = 10;

const DATI = join(RADICE, 'public', 'data');
const posizioni = leggiPosizioni(DATI);
const aperture = leggiAperture(DATI);
const nomiDi = new Map<string, string[]>();
for (const a of aperture) nomiDi.set(a.key, [...(nomiDi.get(a.key) ?? []), a.name]);

const saldo = (fen: string, me: Color): number => {
  const m = materiale(fen);
  return me === 'w' ? m.bianco - m.nero : m.nero - m.bianco;
};

/** La linea più lunga che parte con `uci`: tra quelle della posizione e la prima della posizione che segue. */
function lineaDi(e: Evaluation, fen: string, uci: string): { mosse: string[]; punti: PvLine | undefined; depth: number } {
  const qui = findLine(e, uci);
  const figlio = posizioni.get(positionKey(applicaUci(fen, uci)))?.eval;
  const dopo = usableEval(figlio, MIN_EVAL_DEPTH) ? figlio.pvs[0] : undefined;
  const a = qui?.moves ?? [uci], b = dopo ? [uci, ...dopo.moves] : [uci];
  const daQui = a.length >= b.length;
  return { mosse: daQui ? [...a] : b, punti: qui ?? dopo, depth: daQui ? e.depth : figlio!.depth };
}

/** Come si guarda la linea: fin dove, e se conta il saldo alla fine o il momento peggiore. */
interface Modo { orizzonte: number; ovunque: boolean }
const BASE: Modo = { orizzonte: ORIZZONTE, ovunque: false };
/** Le varianti del criterio, per vedere quanto il conteggio dipende dalla scelta. La prima è quella usata. */
const VARIANTI: (Modo & { nome: string })[] = [
  { nome: 'saldo alla fine, 7 semimosse', ...BASE },
  { nome: 'saldo alla fine, 5 semimosse', orizzonte: 5, ovunque: false },
  { nome: 'saldo alla fine, 3 semimosse', orizzonte: 3, ovunque: false },
  { nome: 'sotto di materiale in un momento qualunque, 7 semimosse', orizzonte: ORIZZONTE, ovunque: true },
];

/**
 * Materiale guadagnato o perso (pedoni) dopo una mia mossa (numero dispari di semimosse, così uno scambio in corso ha avuto
 * la ripresa): all'ultima entro l'orizzonte, oppure nel momento peggiore. `undefined` se la linea è troppo corta.
 */
function cambio(fen: string, mosse: readonly string[], me: Color, modo: Modo): { pedoni: number; semimosse: number } | undefined {
  const n = Math.min(modo.orizzonte, mosse.length - ((mosse.length + 1) % 2));
  if (n < 3) return undefined;
  let f = fen, peggio = 0, fine = 0;
  for (let i = 0; i < n; i++) {
    f = applicaUci(f, mosse[i]!);
    if (i % 2 === 0) {
      fine = saldo(f, me) - saldo(fen, me);
      peggio = Math.min(peggio, fine);
    }
  }
  return { pedoni: modo.ovunque ? peggio : fine, semimosse: n };
}

function san(fen: string, mosse: readonly string[]): string[] {
  const c = new Chess(fen);
  return mosse.map((m) => c.move({ from: m.slice(0, 2), to: m.slice(2, 4), ...(m[4] ? { promotion: m[4] } : {}) }).san);
}
const numerata = (mosse: readonly string[], da = 0): string =>
  mosse.map((m, i) => { const p = da + i; return p % 2 === 0 ? `${p / 2 + 1}.${m}` : i === 0 ? `${(p + 1) / 2}...${m}` : m; }).join(' ');

interface Caso {
  albero: string; chiave: string; percorso: string; mossa: string; migliore: string; regola: string; reach: number; fascia: number;
  linea: string; lineaMigliore: string; pedoni: number; perditaCp: number; profondita: number;
  gambetto: boolean; gambettoSoloDalNomeAlbero: boolean; sullaLineaDellaChiave: boolean; posizioniSotto: number; fen: string;
}

const casi: Caso[] = [];
const perAlbero: Record<string, unknown>[] = [];
const non = { senzaValutazione: 0, lineaCorta: 0 };
const vistiDaQualcheAlbero = new Set<string>(), cedutiInQualcheAlbero = new Set<string>();
const perVariante = VARIANTI.map(() => new Set<string>());
let nonMigliori = 0;
/** Posizioni che cedono in almeno una variante, anche fuori dal criterio usato: per avere più esempi da guardare. */
const altre = new Map<string, Record<string, unknown>>();

for (const nome of readdirSync(join(DATI, 'rep')).filter((n) => RE_ALBERO_UNITO.test(n) && n !== 'index.json.gz').sort()) {
  const t: AlberoUnito = (JSON.parse(gunzipSync(readFileSync(join(DATI, 'rep', nome))).toString('utf8')) as FileAlberoUnito).tree;
  const lineaChiave = keyLineOf(aperture, t.key!, t.color, t.firstMove) ?? [];
  const percorsi: string[][] = [];
  t.nodes.forEach((n) => percorsi.push(n.parent === undefined ? [] : [...percorsi[n.parent]!, n.via!]));
  const sotto = (i: number): number => {
    const dentro = new Set([i]);
    const chiavi = new Set<string>();
    t.nodes.forEach((n, j) => { if (n.parent !== undefined && dentro.has(n.parent)) { dentro.add(j); if (n.my) chiavi.add(n.key); } });
    return chiavi.size;
  };
  const mie = new Set<string>();
  const marcati = new Set<number>();
  const suoi: Caso[] = [];
  t.nodes.forEach((n: NodoUnito, i) => {
    if (!n.my || mie.has(n.key)) return;
    mie.add(n.key);
    vistiDaQualcheAlbero.add(`${t.color} ${n.key}`);
    const fen = i === 0 ? INITIAL_FEN : `${n.key} 0 1`;
    const e = posizioni.get(n.key)?.eval;
    if (!usableEval(e, MIN_EVAL_DEPTH)) { non.senzaValutazione++; return; }
    const top = e.pvs[0]!.moves[0]!;
    if (n.my.uci === top) return;
    const mia = lineaDi(e, fen, n.my.uci), meglio = lineaDi(e, fen, top);
    nonMigliori++;
    VARIANTI.forEach((v, k) => {
      const x = cambio(fen, mia.mosse, t.color, v), y = cambio(fen, meglio.mosse, t.color, v);
      if (!x || !y || x.pedoni > -1 || y.pedoni < 0) return;
      const id = `${t.color} ${n.key}`;
      perVariante[k]!.add(id);
      const gia = altre.get(id) as { varianti: string[] } | undefined;
      if (gia) { if (!gia.varianti.includes(v.nome)) gia.varianti.push(v.nome); return; }
      const da = percorsi[i]!;
      altre.set(id, {
        albero: t.id, percorso: numerata(san(INITIAL_FEN, da)), mossa: san(fen, [n.my!.uci])[0]!, migliore: san(fen, [top])[0]!, regola: n.my!.rule, reach: n.reach,
        linea: numerata(san(fen, mia.mosse.slice(0, x.semimosse)), da.length), lineaMigliore: numerata(san(fen, meglio.mosse.slice(0, y.semimosse)), da.length),
        perditaCp: povScore(lineScore(e.pvs[0])!, t.color) - povScore(lineScore(mia.punti!)!, t.color), varianti: [v.nome],
      });
    });
    const a = cambio(fen, mia.mosse, t.color, BASE), b = cambio(fen, meglio.mosse, t.color, BASE);
    if (!a || !b) { non.lineaCorta++; return; }
    if (a.pedoni > -1 || b.pedoni < 0) return;
    const figlio = positionKey(applicaUci(fen, n.my.uci));
    const gambettoMossa = (nomiDi.get(figlio) ?? []).some((x) => x.includes('Gambit'));
    const gambettoAlbero = `${t.key} ${t.label ?? ''}`.includes('Gambit');
    const percorso = percorsi[i]!;
    marcati.add(i);
    suoi.push({
      albero: t.id, chiave: n.key, percorso: numerata(san(INITIAL_FEN, percorso)), mossa: san(fen, [n.my.uci])[0]!, migliore: san(fen, [top])[0]!,
      regola: n.my.rule, reach: n.reach, fascia: n.giro,
      linea: numerata(san(fen, mia.mosse.slice(0, a.semimosse)), percorso.length), lineaMigliore: numerata(san(fen, meglio.mosse.slice(0, b.semimosse)), percorso.length),
      pedoni: -a.pedoni, perditaCp: povScore(lineScore(e.pvs[0])!, t.color) - povScore(lineScore(mia.punti!)!, t.color), profondita: Math.min(e.depth, mia.depth),
      gambetto: gambettoMossa || gambettoAlbero, gambettoSoloDalNomeAlbero: gambettoAlbero && !gambettoMossa,
      sullaLineaDellaChiave: percorso.length < lineaChiave.length && [...percorso, n.my.uci].every((m, k) => lineaChiave[k] === m),
      posizioniSotto: sotto(i), fen,
    });
    cedutiInQualcheAlbero.add(`${t.color} ${n.key}`);
  });
  // Quota di partite che incontrano almeno una di queste posizioni: si sommano solo quelle senza un'altra sopra (stima: il
  // `reach` di ogni nodo è quello della sua fascia di partenza).
  const primo = [...marcati].filter((i) => { for (let p = t.nodes[i]!.parent; p !== undefined; p = t.nodes[p]!.parent) if (marcati.has(p)) return false; return true; });
  perAlbero.push({
    albero: t.id, posizioniMie: mie.size, cedono: suoi.length, percentuale: Math.round((1000 * suoi.length) / mie.size) / 10,
    gambetti: suoi.filter((c) => c.gambetto).length, sullaLineaDellaChiave: suoi.filter((c) => !c.gambetto && c.sullaLineaDellaChiave).length,
    daCorreggere: suoi.filter((c) => !c.gambetto && !c.sullaLineaDellaChiave).length,
    quotaPartiteCheLeIncontrano: Math.round(1000 * Math.min(1, primo.reduce((s, i) => s + t.nodes[i]!.reach, 0))) / 10,
  });
  casi.push(...suoi);
}

const ordinati = [...casi].sort((a, b) => b.reach - a.reach || (a.albero < b.albero ? -1 : a.albero > b.albero ? 1 : a.chiave < b.chiave ? -1 : 1));
const conta = (l: readonly Caso[], campo: (c: Caso) => string): Record<string, number> => l.reduce<Record<string, number>>((o, c) => ({ ...o, [campo(c)]: (o[campo(c)] ?? 0) + 1 }), {});
const candidati = casi.filter((c) => !c.gambetto && !c.sullaLineaDellaChiave);
// Esempi: i più frequenti, una posizione sola per chiave, più l'esempio del compito se c'è.
const visti = new Set<string>();
const esempi = ordinati.filter((c) => !c.gambetto && !c.sullaLineaDellaChiave && !visti.has(c.chiave) && visti.add(c.chiave)).slice(0, ESEMPI);
const qh5 = casi.find((c) => c.percorso === '1.e4 e5 2.Qh5');
if (qh5 && !esempi.includes(qh5)) esempi.splice(ESEMPI - 1, 1, qh5);

const rapporto = {
  criterio: `mia posizione in cui la mossa consigliata non è la prima del motore; entro ${ORIZZONTE} semimosse (misura dopo una mia mossa) la sua linea perde almeno 1 punto di materiale (pedone 1) e quella della mossa migliore non ne perde; linee dalle valutazioni pubblicate (profondità >= ${MIN_EVAL_DEPTH})`,
  totale: {
    posizioniDistinte: vistiDaQualcheAlbero.size, cedonoDistinte: cedutiInQualcheAlbero.size, casiPerAlbero: casi.length,
    nonLaMiglioreDelMotore: nonMigliori, nonMisurabili: non, perRegola: conta(casi, (c) => c.regola), gambetti: casi.filter((c) => c.gambetto).length,
    gambettiSoloDalNomeAlbero: casi.filter((c) => c.gambettoSoloDalNomeAlbero).length,
    sullaLineaDellaChiave: casi.filter((c) => !c.gambetto && c.sullaLineaDellaChiave).length, daCorreggere: candidati.length,
  },
  perAlbero,
  sensibilita: VARIANTI.map((v, k) => ({ criterio: v.nome, posizioniDistinte: perVariante[k]!.size })),
  esempi,
  casiDiTutteLeVarianti: [...altre.values()],
  proposta: {
    regola: 'Nella scelta della mia mossa, un candidato della regola «identita» si scarta se la sua linea del motore perde un pedone o più mentre quella della mossa migliore non perde niente, e perde almeno X centipedoni rispetto alla migliore. Eccezioni: apertura scelta o posizione ottenuta con «Gambit» nel nome; mosse della linea che definisce l’apertura; scelte fatte dall’utente. Si passa al candidato successivo della stessa identità, altrimenti alla migliore. Se una linea è troppo corta per misurare, la regola non si applica.',
    effetto: SOGLIE_CP.map((x) => {
      const l = candidati.filter((c) => c.perditaCp >= x && c.regola === 'identita');
      return {
        sogliaCp: x, casi: l.length, posizioniDistinte: new Set(l.map((c) => c.chiave)).size, alberi: new Set(l.map((c) => c.albero)).size,
        posizioniSottoDaRifare: l.reduce((s, c) => s + c.posizioniSotto, 0),
        perditaMediaCp: l.length ? Math.round(l.reduce((s, c) => s + c.perditaCp, 0) / l.length) : 0,
        esempioQh5Corretto: l.some((c) => c.percorso === '1.e4 e5 2.Qh5'),
      };
    }),
  },
  casi: ordinati.map(({ fen: _fen, ...c }) => c),
};
scriviSicuro(join(RADICE, 'reports', 'data', 'cessioni.json'), jsonStabile(rapporto));
console.log(JSON.stringify({ totale: rapporto.totale, sensibilita: rapporto.sensibilita, effetto: rapporto.proposta.effetto }, null, 1));
for (const c of esempi) console.log(`${c.albero} | ${c.percorso} | ${c.mossa} (meglio ${c.migliore}) | -${c.pedoni}, ${c.perditaCp} cp, ${c.regola}, reach ${c.reach.toFixed(4)} | ${c.linea}`);
