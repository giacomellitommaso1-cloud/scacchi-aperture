// V4: aperture (SPEC 6, V4). Ogni riga di `public/data/openings.json.gz` ha mosse legali che portano alla chiave salvata
// (controllo spostato qui da V3), un nome coerente con la famiglia, e, se ha un nome italiano, quello del glossario.
// Il confronto con l'archivio `chess-openings` è fatto da V10 sul glossario; qui il nome è quello del file pubblicato.
import { positionKey } from '../../../src/core/chess';
import { accorcia, type Contesto, type Controllo, type EsitoControllo, type Scarto } from './tipi';
import { POSIZIONE_INIZIALE, sequenza } from './legalita';
import { leggiGlossario } from './glossario';
import { idVoce, tipoDi, vociDi } from './file-tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Mosse di un'apertura dalla posizione iniziale: legali, e la posizione raggiunta ha la chiave salvata. Motivi (vuoto = ok). */
export function controllaApertura(v: Obj): string[] {
  const uci = lista(v['uci']);
  const r = sequenza(POSIZIONE_INIZIALE, uci);
  if (!r.ok) return [r.motivo];
  const chiave = positionKey(r.fen);
  return chiave === v['key'] ? [] : [`la chiave salvata non coincide con la posizione raggiunta dalle mosse (${accorcia(chiave, 60)})`];
}

/** Nome, famiglia e nome italiano di un'apertura. Motivi (vuoto = ok). */
export function controllaNomi(v: Obj, italiano: ReadonlyMap<string, string>): string[] {
  const out: string[] = [];
  const nome = v['name'];
  const famiglia = v['family'];
  if (typeof nome !== 'string' || nome.trim() === '') out.push('nome mancante');
  if (typeof famiglia !== 'string' || famiglia.trim() === '') out.push('famiglia mancante');
  else if (typeof nome === 'string' && nome !== famiglia && !nome.startsWith(`${famiglia}: `)) {
    out.push(`il nome non inizia con la famiglia "${accorcia(famiglia, 40)}"`);
  }
  if (v['nameIt'] !== undefined) {
    const it = v['nameIt'];
    if (typeof it !== 'string') out.push('nome italiano non testuale');
    else if (typeof nome !== 'string') out.push('nome italiano presente ma il nome inglese manca');
    else {
      const attesa = italiano.get(nome);
      if (attesa === undefined) out.push(`nome italiano presente ma "${accorcia(nome, 60)}" non è nel glossario`);
      else if (attesa !== it) out.push(`nome italiano "${accorcia(it, 60)}" diverso da quello del glossario ("${accorcia(attesa, 60)}")`);
    }
  }
  return out;
}

export const v4Aperture: Controllo = {
  id: 'V4',
  nome: 'Aperture',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const scarto = (file: string, id: string, tipo: string, motivo: string): void => {
      scarti.push({ file, id, tipo, motivo });
    };
    const glossario = leggiGlossario(ctx);
    const italiano = new Map((glossario?.voci ?? []).map((v) => [v.en, v.it] as const));

    for (const rel of ctx.file) {
      if (tipoDi(rel)?.nome !== 'aperture') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const voci = vociDi(tipoDi(rel)!, l.valore).filter(isObj);
      voci.forEach((voce, i) => {
        controllati++;
        const id = idVoce(voce, i);
        const legalita = controllaApertura(voce);
        if (legalita.length > 0) scarto(rel, id, 'legalita', legalita.slice(0, 3).join('; '));
        const nomi = controllaNomi(voce, italiano);
        if (nomi.length > 0) scarto(rel, id, 'nome', nomi.slice(0, 3).join('; '));
      });
    }
    return { id: 'V4', nome: 'Aperture', controllati, scarti, avvisi };
  },
};
