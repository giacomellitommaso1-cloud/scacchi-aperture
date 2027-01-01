// V12: pagina «Crediti e licenze» (V1-038). `data/manual/crediti.json` è obbligatorio e si controlla qui:
// ogni voce (progetto, fonti, librerie) ha nome, licenza e un link https; gli id non si ripetono;
// ogni dipendenza di `package.json` (non di sviluppo) ha la sua voce tra le librerie (campo `pacchetto`);
// ogni fonte e libreria è registrata anche in `docs/LICENSES.md` (il suo link vi compare).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { accorcia } from './tipi';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const testo = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '' && v === v.trim();

export const CREDITI_FILE = 'data/manual/crediti.json';

function linkHttps(v: unknown): boolean {
  if (typeof v !== 'string') return false;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' && u.hostname.includes('.');
  } catch {
    return false;
  }
}

/** Motivi per una voce (vuoto = ok). */
export function controllaVoce(v: unknown, conId: boolean): string[] {
  if (!isObj(v)) return ['la voce non è un oggetto'];
  const out: string[] = [];
  if (!testo(v['nome'])) out.push('nome mancante o vuoto');
  if (!testo(v['licenza'])) out.push('licenza mancante o vuota');
  if (!linkHttps(v['link'])) out.push(`link non valido (serve un indirizzo https): ${accorcia(v['link'], 50)}`);
  if (conId && !testo(v['id'])) out.push('id mancante o vuoto');
  if (conId && v['uso'] !== undefined && !testo(v['uso'])) out.push('uso vuoto');
  if (v['pacchetto'] !== undefined && !testo(v['pacchetto'])) out.push('pacchetto vuoto');
  return out;
}

/** Tutti i motivi di scarto di un `crediti.json` (vuoto = ok). `dipendenze` sono i nomi di `package.json` non di sviluppo; `undefined` = non verificabili. */
export function controllaCrediti(valore: unknown, dipendenze: readonly string[] | undefined, licenze?: string): { id: string; motivo: string }[] {
  const out: { id: string; motivo: string }[] = [];
  const aggiungi = (id: string, motivi: string[]) => { for (const m of motivi) out.push({ id, motivo: m }); };
  if (!isObj(valore)) return [{ id: 'file', motivo: 'il file non è un oggetto' }];
  if (valore['formatVersion'] !== 1) out.push({ id: 'file', motivo: 'formatVersion deve essere 1' });
  aggiungi('progetto', controllaVoce(valore['progetto'], false));
  const gruppi: [string, unknown][] = [['fonti', valore['fonti']], ['librerie', valore['librerie']]];
  const visti = new Set<string>();
  const pacchetti = new Set<string>();
  for (const [nome, elenco] of gruppi) {
    if (!Array.isArray(elenco) || elenco.length === 0) {
      out.push({ id: nome, motivo: `elenco "${nome}" mancante o vuoto` });
      continue;
    }
    elenco.forEach((v, i) => {
      const id = isObj(v) && testo(v['id']) ? `${nome}/${v['id']}` : `${nome}/#${i}`;
      aggiungi(id, controllaVoce(v, true));
      if (isObj(v) && testo(v['id'])) {
        if (visti.has(v['id'])) out.push({ id, motivo: 'id ripetuto' });
        visti.add(v['id']);
      }
      if (licenze !== undefined && isObj(v) && typeof v['link'] === 'string' && !licenze.includes(v['link'])) out.push({ id, motivo: 'il link non compare in docs/LICENSES.md' });
      if (nome === 'librerie' && isObj(v) && testo(v['pacchetto'])) pacchetti.add(v['pacchetto']);
    });
  }
  if (dipendenze) {
    for (const d of dipendenze) if (!pacchetti.has(d)) out.push({ id: `librerie/${d}`, motivo: `la dipendenza "${d}" di package.json non ha la sua voce (campo "pacchetto")` });
  }
  return out;
}

/**
 * Fonti pubblicate con licenza CC BY-SA (SPEC_V2 6.8): i crediti devono avere la voce con l'id del tipo di fonte,
 * il link al testo della licenza (`linkLicenza`) e l'indicazione delle modifiche.
 */
export function controllaCreditiCondivisione(valore: unknown, fonti: readonly { kind: string; license: string }[]): { id: string; motivo: string }[] {
  const tipi = [...new Set(fonti.filter((f) => /^CC[- ]BY[- ]SA/i.test(f.license)).map((f) => f.kind))].sort();
  const voci = isObj(valore) && Array.isArray(valore['fonti']) ? valore['fonti'].filter(isObj) : [];
  const out: { id: string; motivo: string }[] = [];
  for (const t of tipi) {
    const v = voci.find((x) => x['id'] === t);
    const id = `fonti/${t}`;
    if (!v) out.push({ id, motivo: `manca la voce per la fonte pubblicata di tipo ${t} (licenza CC BY-SA)` });
    else {
      if (!linkHttps(v['linkLicenza'])) out.push({ id, motivo: 'linkLicenza mancante o non valido' });
      if (typeof v['uso'] !== 'string' || !v['uso'].includes('Modifiche')) out.push({ id, motivo: 'manca l\'indicazione delle «Modifiche»' });
    }
  }
  return out;
}

/** Fonti dei giochi (SPEC_HUB 4.3): ogni tipo pubblicato ha la sua voce nei crediti, con questo id. */
const VOCE_DEL_TIPO: Readonly<Record<string, string>> = { 'lichess-games-archive': 'lichess-games', 'lichess-puzzles': 'lichess-puzzle' };

export function controllaCreditiGiochi(valore: unknown, fonti: readonly { kind: string }[]): { id: string; motivo: string }[] {
  const voci = isObj(valore) && Array.isArray(valore['fonti']) ? valore['fonti'].filter(isObj) : [];
  return [...new Set(fonti.map((f) => f.kind))].sort().flatMap((t) => {
    const id = VOCE_DEL_TIPO[t];
    return id === undefined || voci.some((v) => v['id'] === id) ? [] : [{ id: `fonti/${id}`, motivo: `manca la voce per la fonte pubblicata di tipo ${t}` }];
  });
}

/** Dipendenze non di sviluppo di `package.json`, oppure `undefined` se il file non si legge. */
function dipendenzeDi(radice: string): string[] | undefined {
  const p = join(radice, 'package.json');
  if (!existsSync(p)) return undefined;
  try {
    const j = JSON.parse(readFileSync(p, 'utf8')) as unknown;
    return isObj(j) && isObj(j['dependencies']) ? Object.keys(j['dependencies']).sort() : [];
  } catch {
    return undefined;
  }
}

export const v12Crediti: Controllo = {
  id: 'V12',
  nome: 'Crediti e licenze',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    const l = ctx.leggiJson(CREDITI_FILE);
    if (!l.ok) {
      scarti.push({ file: CREDITI_FILE, id: 'file', tipo: 'crediti', motivo: `crediti non verificabili: ${l.motivo}` });
      return { id: 'V12', nome: 'Crediti e licenze', controllati: 0, scarti, avvisi };
    }
    const dip = dipendenzeDi(ctx.radice);
    if (dip === undefined) avvisi.push('package.json non leggibile: dipendenze non verificate');
    const pl = join(ctx.radice, 'docs/LICENSES.md');
    const licenze = existsSync(pl) ? readFileSync(pl, 'utf8') : undefined;
    if (licenze === undefined) avvisi.push('docs/LICENSES.md non trovato: registro delle licenze non verificato');
    for (const s of controllaCrediti(l.valore, dip, licenze)) scarti.push({ file: CREDITI_FILE, id: s.id, tipo: 'crediti', motivo: s.motivo });
    for (const s of controllaCreditiCondivisione(l.valore, Object.values(ctx.registro))) scarti.push({ file: CREDITI_FILE, id: s.id, tipo: 'crediti', motivo: s.motivo });
    for (const s of controllaCreditiGiochi(l.valore, Object.values(ctx.registro))) scarti.push({ file: CREDITI_FILE, id: s.id, tipo: 'crediti', motivo: s.motivo });
    const v = l.valore;
    const n = isObj(v) ? 1 + (Array.isArray(v['fonti']) ? v['fonti'].length : 0) + (Array.isArray(v['librerie']) ? v['librerie'].length : 0) : 0;
    return { id: 'V12', nome: 'Crediti e licenze', controllati: n, scarti, avvisi };
  },
};
