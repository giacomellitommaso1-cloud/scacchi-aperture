// V16: i minigiochi e la sfida del giorno (SPEC_HUB 4.3 e 5). I filtri sono ricalcolati qui, senza usare gli script che hanno
// composto i file (`lib/giochi`, `lib/giorno`, `lib/elo`).
//  valuta  la posizione è in `pos/` con gli stessi numeri e la stessa fonte; ogni filtro rifatto; 400 per classe; nessuna
//          coppia a una mossa; gradi con `controllaGradiValuta`.
//  elo     partite legali; matto e stallo coerenti con il risultato; solo i campi ammessi; differenza e lunghezza entro i
//          filtri; stesso numero per fascia; mese uguale a quello della fonte. `--profondo`: le mosse sono nelle fette salvate.
//  giorno  edizioni congelate (impronta in `data/riferimento/edizioni.json`); 365 giorni di 5 domande, dalla più facile; niente
//          ripetizioni; nessun puzzle delle raccolte; soluzioni e linee legali; i filtri di «Valuta». `--profondo`: rowHash.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { bucketOf } from '../../../src/core/model/bucket';
import { jsonStabile } from '../segreti';
import type { FileElo, FileGiorno, FileValuta, PositionRecord, Puzzle, VoceValuta } from '../../../src/core/model';
import { ELO, SFIDA_GIORNO, VALUTA } from '../../../src/core/params';
import { controllaGradiValuta } from '../../../src/core/valuta';
import { leggiRiga } from '../puzzle';
import { frameInteri } from '../zstd';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

const VALUTA_FILE = 'public/data/giochi/valuta.json.gz';
const ELO_FILE = 'public/data/giochi/elo.json.gz';
const EDIZIONI_FILE = 'data/riferimento/edizioni.json';
/** Ripetuto qui apposta: il controllo non prende il margine dal codice che sceglie. */
const MARGINE_CP = 5;
const SEMIMOSSE_LINEA = 6;
const CAMPI_VOCE = ['key', 'cp', 'depth', 'src', 'classe', 'difficolta'];
const CAMPI_PUZZLE = ['id', 'fen', 'moves', 'rating', 'rd', 'popularity', 'plays', 'themes', 'openingTags', 'families', 'rowHash', 'src'];
const inPiu = (o: object, ammessi: readonly string[]): string[] => Object.keys(o).filter((k) => !ammessi.includes(k));
const RE_GIORNO = /^public\/data\/giochi\/giorno-([a-z])\.json\.gz$/;
const GRADI = ['facile', 'media', 'difficile'];
const PUNTI: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

const fen = (key: string): string => `${key} 0 1`;
const chiaveDi = (f: string): string => f.split(' ').slice(0, 4).join(' ');
const mossa = (g: Chess, u: string): ReturnType<Chess['move']> => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), ...(u[4] ? { promotion: u[4] } : {}) });

/** Le mosse si possono giocare tutte, in fila. */
function legali(partenza: string, mosse: readonly string[]): boolean {
  try {
    const g = new Chess(partenza);
    for (const u of mosse) mossa(g, u);
    return true;
  } catch {
    return false;
  }
}

function gradoDi(key: string, classe: string): string {
  const conto = new Chess(fen(key)).board().flat().reduce((a, q) => a + (q ? (q.color === 'w' ? 1 : -1) * PUNTI[q.type]! : 0), 0);
  if (classe === 'pari') return GRADI[Math.min(2, Math.abs(conto))]!;
  if (conto === 0) return 'media';
  return (conto > 0) === (classe === 'bianco') ? 'facile' : 'difficile';
}

/** I filtri di una posizione da chiedere, con la sua linea (la prima mossa conta). */
function filtriValuta(v: VoceValuta, prima: string | undefined): string[] {
  const out: string[] = [];
  const forza = Math.abs(v.cp);
  if (!(v.depth >= VALUTA.profonditaMin)) out.push(`profondità ${v.depth}`);
  if (forza > VALUTA.pariFinoCp && forza < VALUTA.meglioDaCp) out.push('valutazione ambigua');
  else if (forza > VALUTA.pariFinoCp - MARGINE_CP && forza < VALUTA.meglioDaCp + MARGINE_CP) out.push(`a meno di ${MARGINE_CP} centesimi dal confine di una classe`);
  if (forza > VALUTA.oltreEscluseCp) out.push('vantaggio troppo ovvio');
  const classe = forza <= VALUTA.pariFinoCp ? 'pari' : v.cp > 0 ? 'bianco' : 'nero';
  if (v.classe !== classe) out.push(`classe ${v.classe} invece di ${classe}`);
  try {
    const g = new Chess(fen(v.key));
    if (g.inCheck()) out.push('re sotto scacco');
    if (prima === undefined) out.push('manca la linea del motore');
    else {
      const m = mossa(g, prima);
      if (m.captured || m.promotion || /[+#]/.test(m.san)) out.push('posizione non ferma: la prima mossa è presa, promozione o scacco');
    }
    if (v.difficolta !== gradoDi(v.key, v.classe)) out.push(`difficoltà ${v.difficolta} sbagliata`);
  } catch {
    out.push('posizione o linea illegale');
  }
  return out;
}

/** Coppie a una mossa di distanza, in un insieme di posizioni. */
function vicine(chiavi: ReadonlySet<string>): [string, string][] {
  const out: [string, string][] = [];
  for (const k of chiavi) {
    for (const m of new Chess(fen(k)).moves({ verbose: true })) {
      const figlia = chiaveDi(m.after);
      if (figlia !== k && chiavi.has(figlia)) out.push([k, figlia]);
    }
  }
  return out;
}

function lettorePosizioni(ctx: Contesto): (key: string) => PositionRecord | undefined {
  const secchi = new Map<string, Map<string, PositionRecord>>();
  return (key) => {
    const s = bucketOf(key);
    let m = secchi.get(s);
    if (!m) {
      const l = ctx.leggiJson(`public/data/pos/${s}.json.gz`);
      const records = l.ok ? (l.valore as { records?: PositionRecord[] }).records ?? [] : [];
      secchi.set(s, (m = new Map(records.map((r) => [r.key, r]))));
    }
    return m.get(key);
  };
}

type Aggiungi = (id: string, motivo: string) => void;

function valuta(ctx: Contesto, file: FileValuta, scarta: Aggiungi, pos: (k: string) => PositionRecord | undefined): number {
  const viste = new Set<string>();
  const extra = inPiu(file, ['formatVersion', 'posizioni']);
  if (extra.length > 0) scarta('file', `campi non ammessi: ${extra.join(', ')}`);
  for (const v of file.posizioni) {
    const motivi: string[] = [];
    const altri = inPiu(v, CAMPI_VOCE);
    if (altri.length > 0) motivi.push(`campi non ammessi: ${altri.join(', ')}`);
    const e = pos(v.key)?.eval;
    const pv = e?.pvs[0];
    if (!e || !pv) motivi.push('la posizione non ha una valutazione in pos/');
    else if (pv.cp !== v.cp || e.depth !== v.depth || e.src !== v.src) motivi.push(`numeri o fonte diversi da pos/ (cp ${pv.cp}, profondità ${e.depth}, ${e.src})`);
    if (pv?.mate !== undefined) motivi.push('matto');
    motivi.push(...filtriValuta(v, pv?.moves[0]));
    if (viste.has(v.key)) motivi.push('posizione ripetuta');
    viste.add(v.key);
    if (motivi.length > 0) scarta(v.key, motivi.slice(0, 3).join('; '));
  }
  for (const c of ['bianco', 'pari', 'nero']) {
    const n = file.posizioni.filter((v) => v.classe === c).length;
    if (n !== VALUTA.perClasse) scarta(`classe ${c}`, `${n} posizioni invece di ${VALUTA.perClasse}`);
  }
  for (const p of controllaGradiValuta(file.posizioni)) scarta('gradi', p);
  try {
    for (const [a, b] of vicine(viste)) scarta(b, `a una mossa di distanza da ${a}`);
  } catch {
    scarta('file', 'posizione illeggibile');
  }
  return file.posizioni.length;
}

function elo(ctx: Contesto, file: FileElo, scarta: Aggiungi, avvisi: string[]): number {
  const campi = (o: object, ammessi: string[]): string[] => Object.keys(o).filter((k) => !ammessi.includes(k));
  const extra = campi(file, ['formatVersion', 'src', 'cadenza', 'mese', 'partite']);
  if (extra.length > 0) scarta('file', `campi non ammessi: ${extra.join(', ')}`);
  if (file.cadenza !== ELO.cadenza) scarta('file', `cadenza «${file.cadenza}»: solo ${ELO.cadenza}`);
  const mesi = (ctx.registro[file.src]?.params as { months?: unknown } | undefined)?.months;
  if (!Array.isArray(mesi) || !mesi.includes(file.mese)) scarta('file', `il mese ${file.mese} non è quello della fonte`);
  const fasce = new Map<number, number>();
  const ids = new Set<string>();
  for (const p of file.partite) {
    const motivi: string[] = [];
    const altri = campi(p, ['id', 'w', 'b', 'r', 'uci']);
    if (altri.length > 0) motivi.push(`campi non ammessi: ${altri.join(', ')}`);
    if (!Number.isInteger(p.w) || !Number.isInteger(p.b) || !(p.w > 0 && p.b > 0)) motivi.push('rating mancanti');
    else if (Math.abs(p.w - p.b) > ELO.differenzaMax) motivi.push(`rating distanti ${Math.abs(p.w - p.b)} punti`);
    if (!['1-0', '0-1', '1/2-1/2'].includes(p.r)) motivi.push('risultato non ammesso');
    if (ids.has(p.id)) motivi.push('identificativo ripetuto');
    ids.add(p.id);
    const mosse = String(p.uci).split(' ');
    const intere = Math.ceil(mosse.length / 2);
    if (intere < ELO.mosseMin || intere > ELO.mosseMax) motivi.push(`${intere} mosse, fuori da ${ELO.mosseMin}-${ELO.mosseMax}`);
    try {
      const g = new Chess();
      for (const u of mosse) mossa(g, u);
      if (g.isCheckmate() && p.r !== (g.turn() === 'w' ? '0-1' : '1-0')) motivi.push('il risultato contraddice il matto');
      if (g.isStalemate() && p.r !== '1/2-1/2') motivi.push('il risultato contraddice lo stallo');
    } catch {
      motivi.push('mossa illegale');
    }
    const media = (p.w + p.b) / 2;
    const fascia = ELO.fasceDa.filter((s) => media >= s).length;
    fasce.set(fascia, (fasce.get(fascia) ?? 0) + 1);
    if (motivi.length > 0) scarta(accorcia(p.id, 20), motivi.slice(0, 3).join('; '));
  }
  for (let i = 0; i <= ELO.fasceDa.length; i++) {
    if ((fasce.get(i) ?? 0) !== ELO.perFascia) scarta(`fascia ${i}`, `${fasce.get(i) ?? 0} partite invece di ${ELO.perFascia}`);
  }
  if (ctx.profondo) confrontaElo(ctx, file, scarta, avvisi);
  return file.partite.length;
}

/** Ogni partita pubblicata (rating, risultato e mosse) è in una delle fette dell'archivio salvate. */
function confrontaElo(ctx: Contesto, file: FileElo, scarta: Aggiungi, avvisi: string[]): void {
  const cartella = join(ctx.radice, '.cache', 'elo', file.mese);
  if (!existsSync(cartella)) {
    scarta('archivio', '--profondo: la cache delle fette non c\'è');
    return;
  }
  const attese = new Map<string, Set<string>>();
  for (const p of file.partite) {
    const k = `${p.w}|${p.b}|${p.r}`;
    (attese.get(k) ?? attese.set(k, new Set()).get(k)!).add(p.uci);
  }
  const trovate = new Set<string>();
  for (const nome of readdirSync(cartella).filter((n) => n.endsWith('.bin')).sort()) {
    const testo = Buffer.concat(frameInteri(readFileSync(join(cartella, nome))).map((b) => b.testo)).toString('utf8');
    for (const partita of testo.split(/\n(?=\[Event )/)) {
      const t = (k: string): string => new RegExp(`\\[${k} "([^"]*)"\\]`).exec(partita)?.[1] ?? '';
      const chiave = `${t('WhiteElo')}|${t('BlackElo')}|${t('Result')}`;
      const cercate = attese.get(chiave);
      if (!cercate) continue;
      const san = partita.slice(partita.indexOf('\n\n')).replace(/\{[^}]*\}/g, ' ').split(/\s+/)
        .filter((x) => x !== '' && !/^(\d+\.+|1-0|0-1|1\/2-1\/2|\*|\$\d+)$/.test(x));
      try {
        const g = new Chess();
        const uci = san.map((s) => { const m = g.move(s.replace(/[?!]+$/, ''), { strict: false }); return `${m.from}${m.to}${m.promotion ?? ''}`; }).join(' ');
        if (cercate.has(uci)) trovate.add(`${chiave}|${uci}`);
      } catch { /* partita spezzata o illegale: non è una di quelle pubblicate */ }
    }
  }
  const mancano = file.partite.filter((p) => !trovate.has(`${p.w}|${p.b}|${p.r}|${p.uci}`));
  for (const p of mancano) scarta(accorcia(p.id, 20), 'partita non trovata nelle fette dell\'archivio');
  avvisi.push(`--profondo: ${file.partite.length - mancano.length} partite di «Indovina l'Elo» ritrovate nell'archivio`);
}

/** Id dei puzzle dei file delle raccolte che cominciano con `prefisso`. */
function idRaccolte(ctx: Contesto, prefisso: RegExp): Set<string> {
  const out = new Set<string>();
  for (const rel of ctx.file) {
    const nome = /^public\/data\/puzzles\/([^/]+)\.json\.gz$/.exec(rel)?.[1];
    if (nome === undefined || !prefisso.test(nome)) continue;
    const l = ctx.leggiJson(rel);
    if (l.ok) for (const p of (l.valore as { puzzles?: Puzzle[] }).puzzles ?? []) out.add(p.id);
  }
  return out;
}

function giorno(ctx: Contesto, file: FileGiorno, scarta: Aggiungi, avvisi: string[], pos: (k: string) => PositionRecord | undefined): number {
  const generali = idRaccolte(ctx, /^g-/);
  const altre = idRaccolte(ctx, /^[ft]-/);
  const puzzle = new Map<string, Puzzle>();
  const posizioni = new Set<string>();
  const chiavi = new Set<string>();
  const voci: VoceValuta[] = [];
  const classiPerPosto = [new Map<string, number>(), new Map<string, number>()];
  let cambiate = 0;
  const extra = inPiu(file, ['formatVersion', 'edizione', 'dal', 'giorni']);
  if (extra.length > 0) scarta('file', `campi non ammessi: ${extra.join(', ')}`);
  if (file.giorni.length !== SFIDA_GIORNO.giorniEdizione) scarta('file', `${file.giorni.length} giorni invece di ${SFIDA_GIORNO.giorniEdizione}`);
  file.giorni.forEach((domande, n) => {
    const motivi: string[] = [];
    if (!Array.isArray(domande) || domande.map((d) => d.tipo).join(' ') !== 'puzzle valuta puzzle valuta puzzle') {
      scarta(`giorno ${n}`, 'servono puzzle, valuta, puzzle, valuta, puzzle');
      return;
    }
    let nPuzzle = 0, nValuta = 0, gradoPrima = 0;
    for (const d of domande) {
      const altri = [...inPiu(d, ['tipo', d.tipo === 'puzzle' ? 'puzzle' : 'posizione']),
        ...(d.tipo === 'puzzle' ? inPiu(d.puzzle, CAMPI_PUZZLE) : inPiu(d.posizione, [...CAMPI_VOCE, 'linea']))];
      if (altri.length > 0) motivi.push(`campi non ammessi: ${altri.join(', ')}`);
      if (d.tipo === 'puzzle') {
        const p = d.puzzle;
        const [da, a] = SFIDA_GIORNO.puzzleRating[nPuzzle++]!;
        if (!(p.rating >= da! && p.rating <= a!)) motivi.push(`puzzle ${p.id}: rating ${p.rating} fuori da ${da}-${a}`);
        if (p.moves.length < 2 || p.moves.length % 2 !== 0 || p.moves.length > SFIDA_GIORNO.maxMosseMie * 2) motivi.push(`puzzle ${p.id}: ${p.moves.length} semimosse`);
        if (!legali(p.fen, p.moves)) motivi.push(`puzzle ${p.id}: soluzione illegale`);
        const dove = chiaveDi(p.fen);
        if (puzzle.has(p.id) || posizioni.has(dove)) motivi.push(`puzzle ${p.id} ripetuto`);
        puzzle.set(p.id, p);
        posizioni.add(dove);
        if (generali.has(p.id)) motivi.push(`puzzle ${p.id} è nella raccolta generale`);
        if (altre.has(p.id)) motivi.push(`puzzle ${p.id} è in una raccolta per apertura o per tema`);
      } else {
        const v = d.posizione;
        const posto = nValuta++;
        motivi.push(...filtriValuta(v, v.linea?.[0]).map((m) => `valuta ${accorcia(v.key, 30)}: ${m}`));
        if (!legali(fen(v.key), v.linea ?? [])) motivi.push('linea del motore illegale');
        if (chiavi.has(v.key)) motivi.push(`posizione ripetuta: ${accorcia(v.key, 30)}`);
        chiavi.add(v.key);
        voci.push(v);
        const grado = GRADI.indexOf(v.difficolta);
        if (posto === 1 && grado < gradoPrima) motivi.push('la seconda posizione è più facile della prima');
        gradoPrima = grado;
        classiPerPosto[posto]!.set(v.classe, (classiPerPosto[posto]!.get(v.classe) ?? 0) + 1);
        const e = pos(v.key)?.eval;
        if (e?.pvs[0]?.cp !== v.cp || e.depth !== v.depth || e.src !== v.src) cambiate++;
        // Con gli stessi numeri di pos/ la linea è l'inizio di quella del motore.
        else if (JSON.stringify(v.linea) !== JSON.stringify(e.pvs[0].moves.slice(0, SEMIMOSSE_LINEA))) motivi.push(`linea diversa da quella del motore: ${accorcia(v.key, 30)}`);
      }
    }
    if (motivi.length > 0) scarta(`giorno ${n}`, motivi.slice(0, 3).join('; '));
  });
  for (const p of controllaGradiValuta(voci)) scarta('gradi', p);
  // Il posto della domanda non deve dire la risposta: in ogni posto le tre classi sono presenti quasi allo stesso modo.
  classiPerPosto.forEach((m, i) => {
    for (const c of ['bianco', 'pari', 'nero']) {
      const quota = (m.get(c) ?? 0) / Math.max(1, file.giorni.length);
      if (quota < 0.25 || quota > 0.42) scarta(`posto ${i + 1}`, `la classe ${c} è il ${Math.round(quota * 100)}% delle domande`);
    }
  });
  try {
    for (const [a, b] of vicine(chiavi)) scarta(accorcia(b, 30), `a una mossa di distanza da ${accorcia(a, 30)}`);
  } catch {
    scarta('file', 'posizione illeggibile');
  }
  // L'edizione è congelata: se poi i dati cambiano, si segnala e non si tocca.
  if (cambiate > 0) avvisi.push(`giorno ${file.edizione}: ${cambiate} posizioni hanno oggi numeri diversi in pos/ (l'edizione è congelata)`);
  confrontaDomande(ctx, file, scarta);
  if (ctx.profondo) confrontaPuzzle(ctx, puzzle, scarta, avvisi);
  return file.giorni.length;
}

/** Ogni domanda è quella composta dalle fonti: l'impronta salvata a parte in data/riferimento. */
function confrontaDomande(ctx: Contesto, file: FileGiorno, scarta: Aggiungi): void {
  const rel = `data/riferimento/giorno-${String(file.edizione).toLowerCase()}-domande.json`;
  const l = ctx.esiste(rel) ? ctx.leggiJson(rel) : undefined;
  const attese = l?.ok ? (l.valore as { domande?: unknown }).domande : undefined;
  if (!Array.isArray(attese)) {
    scarta('edizione', `manca il riferimento delle domande ${rel}`);
    return;
  }
  const domande = file.giorni.flat();
  if (domande.length !== attese.length) scarta('edizione', `${domande.length} domande invece di ${attese.length}`);
  domande.forEach((d, i) => {
    if (createHash('sha256').update(jsonStabile(d)).digest('hex').slice(0, 16) !== attese[i]) scarta(`giorno ${Math.floor(i / 5)}`, `domanda ${(i % 5) + 1} diversa da quella composta dalle fonti`);
  });
}

function confrontaPuzzle(ctx: Contesto, puzzle: ReadonlyMap<string, Puzzle>, scarta: Aggiungi, avvisi: string[]): void {
  const cache = join(ctx.radice, '.cache', 'puzzle', 'generale-candidati.csv.gz');
  if (!existsSync(cache)) {
    scarta('archivio', '--profondo: la cache dell\'archivio dei puzzle non c\'è');
    return;
  }
  const righe = new Map<string, string>();
  for (const r of gunzipSync(readFileSync(cache)).toString('utf8').split('\n').slice(1)) if (puzzle.has(r.slice(0, r.indexOf(',')))) righe.set(r.slice(0, r.indexOf(',')), r);
  let uguali = 0;
  for (const p of puzzle.values()) {
    const riga = righe.get(p.id);
    const r = riga === undefined ? undefined : leggiRiga(riga);
    if (!r || r.rowHash !== p.rowHash || r.fen !== p.fen || r.moves.join(' ') !== p.moves.join(' ') || r.rating !== p.rating) scarta(p.id, 'diverso dalla riga dell\'archivio');
    else uguali++;
  }
  avvisi.push(`--profondo: ${uguali} puzzle del giorno confrontati con l'archivio`);
}

export const v16Giochi: Controllo = {
  id: 'V16',
  nome: 'Giochi e sfida del giorno',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const pos = lettorePosizioni(ctx);
    const per = (file: string): Aggiungi => (id, motivo) => void scarti.push({ file, id, tipo: 'giochi', motivo });
    const leggi = <T>(rel: string, elenco: string): T | undefined => {
      const l = ctx.leggiJson(rel);
      if (l.ok && Array.isArray((l.valore as Record<string, unknown> | null)?.[elenco])) return l.valore as T;
      per(rel)('file', l.ok ? `manca l'elenco ${elenco}` : l.motivo);
      return undefined;
    };
    if (ctx.file.includes(VALUTA_FILE)) {
      const f = leggi<FileValuta>(VALUTA_FILE, 'posizioni');
      if (f) controllati += valuta(ctx, f, per(VALUTA_FILE), pos);
    }
    if (ctx.file.includes(ELO_FILE)) {
      const f = leggi<FileElo>(ELO_FILE, 'partite');
      if (f) controllati += elo(ctx, f, per(ELO_FILE), avvisi);
    }

    const edizioni = ctx.esiste(EDIZIONI_FILE) ? leggi<{ edizioni: { edizione: string; dal: string; file: string; sha256: string }[] }>(EDIZIONI_FILE, 'edizioni')?.edizioni ?? [] : [];
    const giorni = ctx.file.filter((f) => RE_GIORNO.test(f));
    for (const e of edizioni) {
      if (!giorni.includes(`public/data/giochi/${e.file}`)) per(EDIZIONI_FILE)(e.edizione, `manca il file ${accorcia(e.file, 40)} di un'edizione congelata`);
    }
    for (const rel of giorni) {
      const f = leggi<FileGiorno>(rel, 'giorni');
      if (!f) continue;
      const scarta = per(rel);
      const e = edizioni.find((x) => `public/data/giochi/${x.file}` === rel);
      if (!e) scarta('edizione', `edizione non congelata in ${EDIZIONI_FILE}`);
      else {
        const zip = ctx.leggiGrezzo(rel);
        const testo = zip[0] === 0x1f && zip[1] === 0x8b ? gunzipSync(zip) : zip;
        if (createHash('sha256').update(testo).digest('hex') !== e.sha256) scarta('edizione', 'il file è cambiato dopo la pubblicazione (impronta diversa)');
        if (f.dal !== e.dal || f.edizione !== e.edizione) scarta('edizione', 'edizione o data diverse da quelle congelate');
      }
      if (f.edizione !== RE_GIORNO.exec(rel)![1]!.toUpperCase() || !/^\d{4}-\d{2}-\d{2}$/.test(f.dal)) scarta('edizione', 'lettera o data di inizio non valide');
      controllati += giorno(ctx, f, scarta, avvisi, pos);
    }
    return { id: 'V16', nome: 'Giochi e sfida del giorno', controllati, scarti, avvisi };
  },
};
