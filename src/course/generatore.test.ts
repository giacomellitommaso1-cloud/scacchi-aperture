import { describe, expect, it } from 'vitest';
import { caricaPosizione } from '../core/chess';
import { PRIMI_PASSI } from '../core/params';
import { CHIAVI_CONSEGNA, eserciziTappa, giudicaCasa, giudicaEsercizio, type Esercizio, type TappaGenerata } from './generatore';

// ---- calcolo separato delle regole (non usa chess.js): senza arrocco, presa al varco e promozione, che qui non esistono ----
type B = (string | null)[]; // indice = colonna + 8 * (traversa - 1)
interface Mossa { da: number; a: number; presa: boolean }

const idx = (q: string): number => q.charCodeAt(0) - 97 + 8 * (Number(q[1]) - 1);
const casa = (i: number): string => `${'abcdefgh'[i % 8]}${Math.floor(i / 8) + 1}`;
const bianco = (p: string): boolean => p === p.toUpperCase();

function leggi(fen: string): B {
  const [posti, tratto, arrocco, varco] = fen.split(' ');
  expect([tratto, arrocco, varco]).toEqual(['w', '-', '-']);
  const b: B = new Array<string | null>(64).fill(null);
  posti!.split('/').forEach((riga, r) => {
    let c = 0;
    for (const ch of riga) {
      if (/\d/.test(ch)) c += Number(ch);
      else b[c++ + 8 * (7 - r)] = ch;
    }
    expect(c).toBe(8);
  });
  return b;
}

const ORTO = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const SALTI = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

/** Case controllate dal pezzo in `i`. */
function controlla(b: B, i: number): number[] {
  const p = b[i]!;
  const t = p.toLowerCase();
  const x = i % 8, y = Math.floor(i / 8);
  const out: number[] = [];
  const prova = (dx: number, dy: number, lungo: boolean) => {
    for (let k = 1; k <= (lungo ? 7 : 1); k++) {
      const cx = x + dx * k, cy = y + dy * k;
      if (cx < 0 || cx > 7 || cy < 0 || cy > 7) return;
      out.push(cx + 8 * cy);
      if (b[cx + 8 * cy]) return;
    }
  };
  if (t === 'p') { const d = bianco(p) ? 1 : -1; prova(1, d, false); prova(-1, d, false); }
  else if (t === 'n') SALTI.forEach(([dx, dy]) => prova(dx!, dy!, false));
  else {
    if (t !== 'b') ORTO.forEach(([dx, dy]) => prova(dx!, dy!, t !== 'k'));
    if (t !== 'r') DIAG.forEach(([dx, dy]) => prova(dx!, dy!, t !== 'k'));
  }
  return out;
}

const reDi = (b: B, w: boolean): number => b.indexOf(w ? 'K' : 'k');
const sottoScacco = (b: B, w: boolean): boolean => b.some((p, i) => p !== null && bianco(p) !== w && controlla(b, i).includes(reDi(b, w)));

function gioca(b: B, m: Mossa): B {
  const n = b.slice();
  n[m.a] = n[m.da]!;
  n[m.da] = null;
  return n;
}

function legali(b: B, w: boolean): Mossa[] {
  const out: Mossa[] = [];
  b.forEach((p, i) => {
    if (p === null || bianco(p) !== w) return;
    let arrivi: number[];
    if (p.toLowerCase() === 'p') {
      const d = w ? 8 : -8;
      arrivi = controlla(b, i).filter((a) => b[a] !== null);
      if (!b[i + d]) {
        arrivi.push(i + d);
        if (Math.floor(i / 8) === (w ? 1 : 6) && !b[i + 2 * d]) arrivi.push(i + 2 * d);
      }
    } else arrivi = controlla(b, i);
    for (const a of arrivi) {
      const bersaglio = b[a];
      if (bersaglio && (bianco(bersaglio) === w || bersaglio.toLowerCase() === 'k')) continue;
      const m = { da: i, a, presa: !!bersaglio };
      if (!sottoScacco(gioca(b, m), w)) out.push(m);
    }
  });
  return out;
}

const uci = (m: Mossa): string => casa(m.da) + casa(m.a);
const matto = (b: B): boolean => sottoScacco(b, false) && legali(b, false).length === 0;

function verifica(e: Esercizio): void {
  const b = leggi(e.fen);
  const dove = `${e.tappa} ${e.tipo} ${e.fen}`;
  const ok = (v: boolean, che: string) => { if (!v) throw new Error(`${che}: ${dove}`); };
  ok(b.filter((p) => p === 'K').length === 1 && b.filter((p) => p === 'k').length === 1, 're');
  ok(!sottoScacco(b, true) && !sottoScacco(b, false), 'scacco in partenza');
  ok(!controlla(b, reDi(b, true)).includes(reDi(b, false)), 're adiacenti');
  ok(b.every((p, i) => p?.toLowerCase() !== 'p' || (i >= 8 && i < 56)), 'pedone in prima o ottava');
  const da = idx(e.da);
  ok(b[da] === e.pezzo.toUpperCase(), 'protagonista');
  ok(b.filter((p) => p !== null && bianco(p)).length === (e.pezzo === 'k' ? 1 : 2), 'un solo pezzo bianco oltre al re');
  const tutte = legali(b, true);
  const mie = tutte.filter((m) => m.da === da);
  ok(e.pezzo !== 'p' || mie.every((m) => m.a < 56), 'promozione possibile');

  if (e.tipo === 'case') {
    const attese = mie.map((m) => casa(m.a)).sort();
    ok(attese.length >= 2 && attese.join() === e.case.join(), `case ${attese.join()}`);
    return;
  }
  let attese: string[][];
  if (e.tipo === 'scacco') {
    const danno = tutte.filter((m) => sottoScacco(gioca(b, m), false));
    ok(danno.every((m) => m.da === da), 'scacco di un altro pezzo');
    ok(danno.every((m) => !matto(gioca(b, m))), 'matto');
    ok(b.filter((p) => p !== null && !bianco(p)).length === 1, 'il Nero ha solo il re');
    ok(danno.every((m) => legali(gioca(b, m), false).every((r) => r.a !== m.a)), 'il pezzo resta in presa');
    attese = danno.map((m) => [uci(m)]);
  } else if (e.tipo === 'cattura') {
    const prese = tutte.filter((m) => m.presa);
    ok(prese.every((m) => m.da === da && casa(m.a) === e.casa), 'presa ambigua');
    attese = prese.map((m) => [uci(m)]);
  } else {
    const meta = idx(e.casa);
    ok(b[meta] === null, 'meta occupata');
    const dirette = mie.filter((m) => m.a === meta);
    if (e.mosse === 1) {
      attese = dirette.map((m) => [uci(m)]);
    } else {
      ok(dirette.length === 0, 'raggiungibile in una');
      attese = [];
      for (const prima of mie) {
        const dopo = gioca(b, prima);
        ok(!sottoScacco(dopo, false), 'la prima mossa dà scacco');
        for (const seconda of legali(dopo, true)) if (seconda.da === prima.a && seconda.a === meta) attese.push([uci(prima), uci(seconda)]);
      }
    }
    ok(attese.every((s) => !sottoScacco(gioca(b, { da: idx(s[0]!.slice(0, 2)), a: idx(s[0]!.slice(2)), presa: false }), false)), 'scacco');
  }
  ok(attese.length > 0, 'senza soluzione');
  ok(attese.map(String).sort().join(';') === e.soluzioni.map(String).sort().join(';'), `soluzioni ${attese.join(';')}`);
}

const TAPPE: TappaGenerata[] = [1, 2, 3, 4, 5];
const PEZZI: Record<TappaGenerata, string> = { 1: 'br', 2: 'n', 3: 'kq', 4: 'p', 5: 'bnqr' };

// 500 semi di norma; tutti i 10.000 solo a richiesta (durano circa due minuti): SEMI_COMPLETI=1 npx vitest run src/course
const SEMI = process.env['SEMI_COMPLETI'] ? PRIMI_PASSI.semiDiProva : 500;

describe('generatore di Primi passi', () => {
  it.each(TAPPE)(`tappa %i: ${SEMI} semi, uguali al calcolo separato, senza ripetizioni ravvicinate`, (tappa) => {
    let recenti: string[] = [];
    const posizioni = new Set<string>();
    const tipi = new Set<string>();
    const pezzi = new Set<string>();
    for (let seme = 0; seme < SEMI; seme++) {
      const tre = eserciziTappa(tappa, seme, recenti);
      expect(tre.length).toBe(PRIMI_PASSI.eserciziPerTappa);
      for (const e of tre) {
        verifica(e);
        // chess.js accetta la posizione così com'è.
        caricaPosizione(e.fen);
        if (recenti.includes(e.firma)) throw new Error(`ripetuto ${e.firma}`);
        recenti = [...recenti, e.firma].slice(-10);
        posizioni.add(e.fen);
        tipi.add(e.tipo);
        pezzi.add(e.pezzo);
      }
    }
    expect(posizioni.size).toBeGreaterThan(SEMI);
    expect([...pezzi].sort().join('')).toBe(PEZZI[tappa]);
    expect([...tipi].sort()).toEqual(tappa === 5 ? ['scacco'] : ['case', 'cattura', 'porta']);
  }, 600_000);

  it('stesso seme, stessi esercizi; `evita` esclude davvero', () => {
    for (const t of TAPPE) {
      const primi = eserciziTappa(t, 42);
      expect(eserciziTappa(t, 42)).toEqual(primi);
      expect(eserciziTappa(t, 43)).not.toEqual(primi);
      const viste = primi.map((e) => e.firma);
      for (const e of eserciziTappa(t, 42, viste)) expect(viste).not.toContain(e.firma);
      for (const e of primi) expect(CHIAVI_CONSEGNA).toContain(e.consegna);
    }
  });

  const primo = <T extends Esercizio['tipo']>(tipo: T, adatto: (e: Extract<Esercizio, { tipo: T }>) => boolean = () => true) => {
    for (let seme = 0; seme < 500; seme++) {
      for (const t of TAPPE) for (const e of eserciziTappa(t, seme)) {
        if (e.tipo === tipo && adatto(e as Extract<Esercizio, { tipo: T }>)) return e as Extract<Esercizio, { tipo: T }>;
      }
    }
    throw new Error('non trovato');
  };

  it('giudizio: porta in due mosse', () => {
    const e = primo('porta', (x) => x.mosse === 2);
    const [uno, due] = e.soluzioni[0]!;
    const a = giudicaEsercizio(e, [], uno!);
    expect(a.esito).toBe('avanti');
    if (a.esito === 'avanti') expect(a.fen.split(' ')[1]).toBe('w');
    expect(giudicaEsercizio(e, [uno!], due!).esito).toBe('risolto');
    expect(giudicaEsercizio(e, [], 'a1a1').esito).toBe('illegale');
    const fuori = leggi(e.fen);
    const prime = new Set(e.soluzioni.map((s) => s[0]));
    const no = legali(fuori, true).map(uci).find((m) => !prime.has(m))!;
    expect(giudicaEsercizio(e, [], no).esito).toBe('sbagliata');
  });

  it('giudizio: cattura, scacco (anche con più risposte) e case', () => {
    const c = primo('cattura');
    expect(giudicaEsercizio(c, [], c.soluzioni[0]![0]!).esito).toBe('risolto');
    const s = primo('scacco', (x) => x.soluzioni.length > 1);
    for (const [m] of s.soluzioni) expect(giudicaEsercizio(s, [], m!).esito).toBe('risolto');
    const k = primo('case');
    const toccate: string[] = [];
    for (const q of k.case) {
      const r = giudicaCasa(k, toccate, q);
      toccate.push(q);
      expect(r).toEqual({ esito: toccate.length === k.case.length ? 'completato' : 'giusta', mancanti: k.case.length - toccate.length });
    }
    expect(giudicaCasa(k, [k.case[0]!], k.case[0]!).esito).toBe('gia-toccata');
    expect(giudicaCasa(k, [], k.da)).toEqual({ esito: 'sbagliata', mancanti: k.case.length });
  });
});
