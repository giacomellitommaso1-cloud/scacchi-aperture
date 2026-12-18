// V10: principi e glossario (SPEC 6, V10; SPEC 3.9, V1-012).
// - `data/manual/nomi-it.tsv`: formato, niente CRLF né spazi ai bordi, nessun duplicato. Una riga "famiglia" deve
//   essere una famiglia dell'archivio delle aperture (openings.json.gz), una riga "variante" un nome dell'archivio (confronto esatto).
// - `data/manual/principi.json`: obbligatorio. Deve avere un elenco `principles` non vuoto; ogni `check` è una funzione
//   esistente di `src/core/chess/principles.ts` e i `params` sono quelli che il controllo usa, con i valori di `PRINCIPLES`.
// Il lessico dei giudizi (`lessico-giudizi.json`) è validato da V1 tramite `file-tipi.ts` (validateLexiconFile).
import * as principi from '../../../src/core/chess/principles';
import { PRINCIPLES } from '../../../src/core/params';
import { leggiGlossario, GLOSSARIO_FILE } from './glossario';
import { APERTURE_FILE, accorcia } from './tipi';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

export const PRINCIPI_FILE = 'data/manual/principi.json';

/** Parametri ammessi per ogni controllo di principi (vuoto = nessun parametro). */
export const PARAMETRI_CONTROLLI: Readonly<Record<string, readonly string[]>> = {
  sviluppo: [],
  centro: [],
  sicurezzaRe: [],
  stessoPezzo: ['minLightDeveloped'],
  donnaPresto: ['minLightDeveloped'],
  pezziIndifesi: [],
  torriCollegate: [],
};

/** Motivi per un principio (vuoto = ok): funzione esistente, parametri coerenti con `PRINCIPLES`. */
export function controllaPrincipio(p: Obj): string[] {
  const out: string[] = [];
  const check = p['check'];
  if (typeof check !== 'string' || !Object.hasOwn(principi, check) || typeof (principi as unknown as Record<string, unknown>)[check] !== 'function') {
    return [`controllo "${String(check)}" non è una funzione di src/core/chess/principles.ts`];
  }
  const ammessi = PARAMETRI_CONTROLLI[check];
  if (ammessi === undefined) return [`controllo "${check}" senza parametri dichiarati in V10`];
  const params = p['params'];
  if (params === undefined) return out;
  if (!isObj(params)) return ['params deve essere un oggetto'];
  for (const k of Object.keys(params)) {
    if (!ammessi.includes(k)) out.push(`parametro "${k}" non usato dal controllo "${check}"`);
  }
  if (params['minLightDeveloped'] !== undefined && params['minLightDeveloped'] !== PRINCIPLES.minLightDeveloped) {
    out.push(`minLightDeveloped ${String(params['minLightDeveloped'])} diverso da PRINCIPLES (${PRINCIPLES.minLightDeveloped})`);
  }
  return out;
}

export const v10NomiPrincipi: Controllo = {
  id: 'V10',
  nome: 'Principi e glossario',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const scarto = (file: string, id: string, motivo: string, tipo = 'glossario'): void => {
      scarti.push({ file, id, tipo, motivo });
    };

    // Archivio delle aperture: famiglie e nomi a parte, perché una riga "famiglia" e una "variante" si confrontano con insiemi diversi.
    let famiglieArchivio: Set<string> | undefined;
    let nomiArchivio: Set<string> | undefined;
    const ar = ctx.leggiJson(APERTURE_FILE);
    if (ar.ok && isObj(ar.valore) && Array.isArray(ar.valore['openings'])) {
      const aperture = lista(ar.valore['openings']).filter(isObj);
      nomiArchivio = new Set(aperture.flatMap((o) => (typeof o['name'] === 'string' ? [o['name']] : [])));
      famiglieArchivio = new Set(aperture.flatMap((o) => (typeof o['family'] === 'string' ? [o['family']] : [])));
    } else {
      scarto(APERTURE_FILE, 'archivio', `archivio delle aperture non leggibile: confronto dei nomi impossibile (${ar.ok ? 'senza elenco' : ar.motivo})`);
    }

    // Glossario.
    const gl = leggiGlossario(ctx);
    if (gl === undefined) {
      scarto(GLOSSARIO_FILE, 'glossario', 'file dei nomi italiani assente');
    } else {
      controllati += gl.righeDati;
      for (const e of gl.errori) scarto(GLOSSARIO_FILE, `riga ${e.riga}`, e.motivo);
      for (const v of gl.voci) {
        if (!nomiArchivio || !famiglieArchivio) break;
        if (v.tipo === 'famiglia' && !famiglieArchivio.has(v.en)) {
          scarto(GLOSSARIO_FILE, `riga ${v.riga}`, `"${accorcia(v.en, 60)}" non è una famiglia dell'archivio (confronto esatto)`);
        } else if (v.tipo === 'variante' && !nomiArchivio.has(v.en)) {
          scarto(GLOSSARIO_FILE, `riga ${v.riga}`, `"${accorcia(v.en, 60)}" non è un nome dell'archivio (confronto esatto)`);
        }
      }
    }

    // Principi: il file è obbligatorio, con un elenco non vuoto. In modalità severa un'assenza è uno scarto.
    const lp = ctx.leggiJson(PRINCIPI_FILE);
    let elenco: unknown[] = [];
    let problemaPrincipi: string | undefined;
    if (!lp.ok) problemaPrincipi = `illeggibile o assente (${lp.motivo})`;
    else if (!isObj(lp.valore) || !Array.isArray(lp.valore['principles'])) problemaPrincipi = 'senza un elenco "principles"';
    else if (lp.valore['principles'].length === 0) problemaPrincipi = 'elenco "principles" vuoto';
    else elenco = lp.valore['principles'];
    if (problemaPrincipi !== undefined) {
      const testo = `principi non verificabili: ${PRINCIPI_FILE} ${problemaPrincipi}`;
      if (ctx.locale) avvisi.push(`${testo} (solo --locale)`);
      else scarto(PRINCIPI_FILE, 'principi', testo, 'principio');
    }
    const visti = new Set<string>();
    for (const [i, p] of elenco.entries()) {
      controllati++;
      if (!isObj(p)) {
        scarto(PRINCIPI_FILE, `#${i}`, 'principio non è un oggetto', 'principio');
        continue;
      }
      const id = typeof p['id'] === 'string' ? p['id'] : `#${i}`;
      if (visti.has(id)) scarto(PRINCIPI_FILE, id, 'identificativo di principio duplicato', 'principio');
      visti.add(id);
      const motivi = controllaPrincipio(p);
      if (motivi.length > 0) scarto(PRINCIPI_FILE, id, motivi.join('; '), 'principio');
    }
    return { id: 'V10', nome: 'Principi e glossario', controllati, scarti, avvisi };
  },
};
