// Esecuzione di tutti i controlli di `npm run validate` e rapporto finale (reports/validate.json).
// Per aggiungere un controllo: una funzione in un modulo proprio e una riga in `CONTROLLI`.
import { join } from 'node:path';
import { jsonStabile, scriviSicuro } from '../segreti';
import type { Contesto, ControlloQualsiasi, EsitoControllo, OrigineRegistro, Scarto } from './tipi';
import { v1Schema } from './v1-schema';
import { v2Fonti } from './v2-fonti';
import { v3Posizioni } from './v3-posizioni';
import { v4Aperture } from './v4-aperture';
import { v5Repertori } from './v5-repertori';
import { v6Spiegazioni } from './v6-spiegazioni';
import { v7Puzzle } from './v7-puzzle';
import { v8Piani } from './v8-piani';
import { v9Corso } from './v9-corso';
import { v10NomiPrincipi } from './v10-nomi-principi';
import { v11SegretiBudget } from './v11-segreti-budget';
import { v12Crediti } from './v12-crediti';
import { v13SpiegazioniPuzzle } from './v13-spiegazioni-puzzle';
import { v14Confutazioni } from './v14-confutazioni';
import { v14Completezza } from './v14-completezza';
import { v15Maestri } from './v15-maestri';
import { v16Giochi } from './v16-giochi';

export const CONTROLLI: readonly ControlloQualsiasi[] = [v1Schema, v2Fonti, v3Posizioni, v4Aperture, v5Repertori, v6Spiegazioni, v7Puzzle, v8Piani, v9Corso, v10NomiPrincipi, v11SegretiBudget, v12Crediti, v13SpiegazioniPuzzle, v14Confutazioni, v14Completezza, v15Maestri, v16Giochi];

export const FORMATO_RAPPORTO = 1;
export const RAPPORTO_FILE = 'reports/validate.json';

export interface Rapporto {
  formatVersion: number;
  esito: 'superata' | 'non-superata';
  /** Vero se la validazione è severa (senza `--locale`): solo l'esito severo vale come prova finale. */
  severo: boolean;
  /** Contenuti controllati (V1: ogni file conta uno, ogni voce conta uno). */
  contenuti: number;
  /** Contenuti distinti con almeno uno scarto. */
  contenutiScartati: number;
  /** Percentuale di contenuti senza scarti (informativa: l'esito richiede zero scarti). */
  percentuale: number;
  scartiPerTipo: Record<string, number>;
  controlli: { id: string; nome: string; controllati: number; scarti: number }[];
  scarti: Scarto[];
  avvisi: string[];
  registroFonti: { origine: OrigineRegistro; percorso: string };
}

/** Ordina gli scarti per file e identificativo: stesso input, stesso rapporto. */
function ordina(scarti: Scarto[]): Scarto[] {
  return [...scarti].sort((a, b) => (a.file !== b.file ? (a.file < b.file ? -1 : 1) : a.id !== b.id ? (a.id < b.id ? -1 : 1) : a.tipo < b.tipo ? -1 : a.tipo > b.tipo ? 1 : 0));
}

/** Esegue i controlli in ordine (V5 e V8 sono asincroni: chiamano `buildTree` e `calcolaFattiPiano`). */
export async function eseguiValidazione(ctx: Contesto, controlli: readonly ControlloQualsiasi[] = CONTROLLI): Promise<Rapporto> {
  const esiti: EsitoControllo[] = [];
  for (const c of controlli) esiti.push(await c.esegui(ctx));
  return componiRapporto(ctx, esiti);
}

/** Il rapporto dagli esiti dei controlli, nell'ordine di `CONTROLLI` (anche se eseguiti in processi diversi). */
export function componiRapporto(ctx: Contesto, esiti: readonly EsitoControllo[]): Rapporto {
  const scarti = ordina(esiti.flatMap((e) => e.scarti));
  const avvisi = esiti.flatMap((e) => e.avvisi.map((a) => `${e.id}: ${a}`));

  // Il totale dei contenuti è quello di V1 (lo schema tocca ogni file e ogni voce).
  const contenuti = esiti.find((e) => e.id === 'V1')?.controllati ?? 0;
  const distinti = new Set(scarti.map((s) => `${s.file}\u0000${s.id}`));
  const contenutiScartati = distinti.size;
  const percentuale = contenuti > 0 ? Math.max(0, Math.round(((contenuti - contenutiScartati) / contenuti) * 10000) / 100) : 0;

  const scartiPerTipo: Record<string, number> = {};
  for (const s of scarti) scartiPerTipo[s.tipo] = (scartiPerTipo[s.tipo] ?? 0) + 1;

  const nessunContenuto = contenuti === 0;
  if (nessunContenuto) avvisi.push('nessun contenuto controllato: esito non superato');
  const esito = scarti.length === 0 && !nessunContenuto ? 'superata' : 'non-superata';

  return {
    formatVersion: FORMATO_RAPPORTO,
    esito,
    severo: !ctx.locale,
    contenuti,
    contenutiScartati,
    percentuale,
    scartiPerTipo,
    controlli: esiti.map((e) => ({ id: e.id, nome: e.nome, controllati: e.controllati, scarti: e.scarti.length })),
    scarti,
    avvisi,
    registroFonti: { origine: ctx.registroOrigine, percorso: ctx.registroPercorso },
  };
}

/** Scrive `reports/validate.json` (senza date: stesso input, stessi byte). Il controllo dei segreti vale anche qui. */
export function scriviRapporto(r: Rapporto, radice: string): string {
  const percorso = join(radice, RAPPORTO_FILE);
  scriviSicuro(percorso, jsonStabile(r));
  return percorso;
}
