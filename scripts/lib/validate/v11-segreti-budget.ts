// V11: segreti e dimensioni (SPEC 5 e 6, V11).
// Segreti: cerca token Lichess (forma `lip_...`), il valore di LICHESS_TOKEN se presente nell'ambiente e altri
// segreti evidenti. Si scansionano sempre tutti i file di: radice del repository (solo i file di primo livello),
// public/, data/, src/, scripts/, docs/, reports/data/, .github/, tests/ (anche tests/e2e/), .claude/.
// Esclusi dalla scansione, e perché:
// - `.env*`: contengono i segreti veri; non devono stare nel repository e non sono contenuto da controllare;
// - `.cache/`: dati di lavoro della pipeline, temporanei e non pubblicati;
// - `node_modules/`: dipendenze di terzi, enormi e non nostre;
// - `dist/`: output di `npm run build`, rigenerato a ogni build;
// - `qa/` e `test-results/`: prodotti dei collaudi (screenshot, report di Playwright), rigenerati e non pubblicati;
// - `.git/`: storia del repository, non modificabile e non pubblicata come file.
// Eccezione per i file di test (`*.test.ts`): il token finto dei test ha il prefisso `lip_` seguito da FINTO (solo maiuscole,
// cifre e trattino basso). Prima del controllo si tolgono da quei file le sole corrispondenze di quella regex stretta;
// tutto il resto del testo resta controllato, e il confronto con il valore di LICHESS_TOKEN si fa sul testo originale.
// Dimensioni: i limiti di `BUDGET` (SPEC 5) su public/data.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { BUDGET, BUDGET_HUB } from '../../../src/core/params';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';

const RADICI_SCANSIONE = ['public', 'data', 'src', 'scripts', 'docs', 'reports/data', '.github', 'tests', '.claude'];
/** Cartelle che non si scansionano mai (motivi nel commento in testa al file). */
const CARTELLE_ESCLUSE = new Set(['node_modules', '.cache', 'dist', 'qa', 'test-results', '.git']);
/** Token finto dei test: solo in questa forma stretta le sue corrispondenze si tolgono dai `*.test.ts`. */
const RE_TOKEN_FINTO_TEST = /lip_FINTO[A-Z0-9_]{0,24}\b/g;
/** Ogni corrispondenza è un token Lichess (globale: si esaminano tutte). Si usa con `matchAll`, mai con `test`. */
const RE_TOKEN_LICHESS = /lip_[A-Za-z0-9_]{6,}/g;
/** Segreti evidenti (forma, non valore): chiavi private, token GitHub/AWS, Bearer, password o chiavi in chiaro. */
// Nessuna di queste regex ha il flag `g`: si usano con `re.test`, che con `g` avanza lo stato e salta corrispondenze.
// Per le corrispondenze multiple si usa `matchAll` (come RE_TOKEN_LICHESS).
const RE_SEGRETI: readonly [RegExp, string][] = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'chiave privata'],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}\b/, 'token GitHub'],
  [/\bgithub_pat_[A-Za-z0-9_]{30,}/, 'token GitHub'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'chiave AWS'],
  [/\bBearer\s+[A-Za-z0-9._~+/-]{20,}/i, 'intestazione Bearer con credenziale'],
  [/\b(password|passwd|api[_-]?key|access[_-]?token|client[_-]?secret)\s*[:=]\s*["']?[^\s"',;]{8,}/i, 'credenziale in chiaro'],
];

/** Elenca ricorsivamente una cartella (senza le esclusioni e senza `.env*`), con percorsi relativi con "/". */
function elencaRicorsivo(radice: string, rel: string, out: string[]): void {
  const dir = join(radice, rel);
  if (!existsSync(dir)) return;
  for (const nome of readdirSync(dir).sort()) {
    if (CARTELLE_ESCLUSE.has(nome)) continue;
    const r = `${rel}/${nome}`;
    if (statSync(join(radice, r)).isDirectory()) elencaRicorsivo(radice, r, out);
    else if (!nome.startsWith('.env')) out.push(r);
  }
}

/** File di primo livello della radice del repository (le cartelle della radice non si scorrono: vedi le radici). */
function elencaRadice(radice: string, out: string[]): void {
  for (const nome of readdirSync(radice).sort()) {
    if (nome.startsWith('.env')) continue;
    if (statSync(join(radice, nome)).isFile()) out.push(nome);
  }
}

/** Testo di un file da scansionare: se è gzip, il testo decompresso. */
function testoDi(buf: Buffer, rel: string): string {
  if (rel.endsWith('.gz') && buf.length >= 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
    try {
      return gunzipSync(buf).toString('utf8');
    } catch {
      return buf.toString('utf8');
    }
  }
  return buf.toString('utf8');
}

/** SPEC_UNICA 5: un albero unito (`rep/<id>.json.gz`) al massimo 80 KB. */
export const BUDGET_ALBERO_BYTES = 80 * 1024;

/** SPEC_V2 7: tutta la cartella `maestri/` e ogni suo file. */
export const BUDGET_MAESTRI_BYTES = 1024 * 1024;
export const BUDGET_MAESTRI_FILE_BYTES = 150 * 1024;

/** SPEC_HUB 4.3 e 5: i file dei giochi. */
const BUDGET_GIOCHI: readonly [RegExp, number][] = [
  [/^public\/data\/giochi\/valuta\.json\.gz$/, BUDGET_HUB.valutaBytes],
  [/^public\/data\/giochi\/elo\.json\.gz$/, BUDGET_HUB.eloBytes],
  [/^public\/data\/giochi\/giorno-[a-z]\.json\.gz$/, BUDGET_HUB.giornoBytes],
];

/** Limiti di dimensione (SPEC 5) sui file di public/data. */
export function controllaBudget(ctx: Contesto): Scarto[] {
  const out: Scarto[] = [];
  let totale = 0;
  let conf = 0;
  let maestri = 0;
  for (const rel of ctx.file) {
    if (!rel.startsWith('public/data/')) continue;
    const b = ctx.byte(rel);
    totale += b;
    if (rel.startsWith('public/data/conf/')) conf += b;
    const gioco = BUDGET_GIOCHI.find(([re]) => re.test(rel));
    if (gioco && b > gioco[1]) out.push({ file: rel, id: rel, tipo: 'budget', motivo: `${b} byte: oltre il limite di ${gioco[1]} byte per questo gioco` });
    if (b > BUDGET.fileBytes) out.push({ file: rel, id: rel, tipo: 'budget', motivo: `${b} byte: oltre il limite di ${BUDGET.fileBytes} byte per file` });
    if ((rel.startsWith('public/data/pos/') || rel.startsWith('public/data/conf/')) && b > BUDGET.bucketBytes) {
      out.push({ file: rel, id: rel, tipo: 'budget', motivo: `${b} byte: oltre il limite di ${BUDGET.bucketBytes} byte per secchio` });
    }
    if (/^public\/data\/rep\/[wb]-[^/]+\.json\.gz$/.test(rel) && b > BUDGET_ALBERO_BYTES) {
      out.push({ file: rel, id: rel, tipo: 'budget', motivo: `${b} byte: oltre il limite di ${BUDGET_ALBERO_BYTES} byte per albero` });
    }
    if (rel.startsWith('public/data/maestri/')) {
      maestri += b;
      if (b > BUDGET_MAESTRI_FILE_BYTES) out.push({ file: rel, id: rel, tipo: 'budget', motivo: `${b} byte: oltre il limite di ${BUDGET_MAESTRI_FILE_BYTES} byte per file di partite` });
    }
    if (rel === 'public/data/openings.json.gz' && b > BUDGET.openingsIndexBytes) {
      out.push({ file: rel, id: rel, tipo: 'budget', motivo: `${b} byte: oltre il limite di ${BUDGET.openingsIndexBytes} byte per l'indice delle aperture` });
    }
  }
  if (totale > BUDGET.dataTotalBytes) {
    out.push({ file: 'public/data', id: 'totale', tipo: 'budget', motivo: `${totale} byte compressi: oltre il limite di ${BUDGET.dataTotalBytes}` });
  }
  if (conf > BUDGET.confTotalBytes) {
    out.push({ file: 'public/data/conf', id: 'totale', tipo: 'budget', motivo: `${conf} byte: oltre il limite di ${BUDGET.confTotalBytes} per le confutazioni` });
  }
  if (maestri > BUDGET_MAESTRI_BYTES) {
    out.push({ file: 'public/data/maestri', id: 'totale', tipo: 'budget', motivo: `${maestri} byte: oltre il limite di ${BUDGET_MAESTRI_BYTES} per le partite` });
  }
  return out;
}

export const v11SegretiBudget: Controllo = {
  id: 'V11',
  nome: 'Segreti e dimensioni',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    const rel: string[] = [];
    elencaRadice(ctx.radice, rel);
    for (const r of RADICI_SCANSIONE) elencaRicorsivo(ctx.radice, r, rel);
    let neutralizzati = 0;
    const token = ctx.tokenLichess && ctx.tokenLichess.length >= 8 ? ctx.tokenLichess : undefined;

    for (const f of rel) {
      const originale = testoDi(ctx.leggiGrezzo(f), f);
      // Solo nei test: via le sole corrispondenze del token finto (forma stretta). Il resto si controlla.
      let testo = originale;
      if (f.endsWith('.test.ts')) {
        const senza = originale.replace(RE_TOKEN_FINTO_TEST, ' ');
        if (senza !== originale) neutralizzati += 1;
        testo = senza;
      }
      const motivi: string[] = [];
      const trovati = [...testo.matchAll(RE_TOKEN_LICHESS)].length;
      if (trovati > 0) motivi.push(`contiene ${trovati} token Lichess (forma lip_...)`);
      // Il confronto con il valore di LICHESS_TOKEN si fa sempre sul testo originale.
      if (token !== undefined && originale.includes(token)) motivi.push('contiene il valore di LICHESS_TOKEN (valore non mostrato)');
      for (const [re, nome] of RE_SEGRETI) if (re.test(testo)) motivi.push(`contiene un segreto: ${nome}`);
      for (const m of motivi) scarti.push({ file: f, id: f, tipo: 'segreto', motivo: m });
    }
    if (neutralizzati > 0) {
      avvisi.push(`${neutralizzati} file di test con un token finto di prova (forma stretta FINTO): tolto prima del controllo, il resto del file è controllato (docs/DECISIONS.md)`);
    }
    if (ctx.tokenLichess === undefined) avvisi.push('LICHESS_TOKEN non presente nell\'ambiente: confronto con il valore del token saltato');
    scarti.push(...controllaBudget(ctx));
    return { id: 'V11', nome: 'Segreti e dimensioni', controllati: rel.length, scarti, avvisi };
  },
};
