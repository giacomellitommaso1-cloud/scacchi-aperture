// Completamento delle fasce (SPEC_UNICA 1.3, U4): aperture da costruire anche in fasce dove non sono tra le 12 più giocate.
// Gli alberi si costruiscono con lo stesso `buildTree` e lo stesso fornitore degli altri. Non entrano nei file per fascia
// `rep/1…5` (le loro proposte non devono cambiare): entrano negli alberi uniti `rep/<id>` e, per gli altri passi della
// pipeline (spiegazioni, confutazioni), in `data/riferimento/alberi-fasce-extra.json.gz`.
// QUANDO SI TOLGONO I FILE `rep/1…5` (U8): in quel file vanno salvati tutti gli alberi per fascia, non solo gli extra.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { applicaUci, positionKey } from '../../src/core/chess';
import { FORMAT_VERSION } from '../../src/core/model';
import type { Color, Level, RepertoireTree } from '../../src/core/model';
import { buildTree, idAlbero } from '../../src/core/repertoire';
import type { ChiaveCandidata } from './grafo';
import type { EsitoChiave, FornitoreLivello } from './repertori';
import { jsonStabile } from './segreti';
import { RADICE } from './token';

export interface AperturaExtra { nome: string; colore: Color; fasce: readonly Level[] }

/** SPEC_UNICA 1.3: le aperture da completare e le fasce che mancavano. */
export const FASCE_EXTRA: readonly AperturaExtra[] = [
  { nome: "Queen's Pawn Game: Accelerated London System", colore: 'w', fasce: [4, 5] },
  { nome: "Bishop's Opening", colore: 'w', fasce: [5] },
  { nome: "Queen's Gambit", colore: 'w', fasce: [1] },
  { nome: 'Ruy Lopez', colore: 'w', fasce: [1] },
  { nome: "King's Indian Defense", colore: 'w', fasce: [2] },
];

export const FILE_ALBERI_EXTRA = join(RADICE, 'data', 'riferimento', 'alberi-fasce-extra.json.gz');

export interface AlberiExtraFile { formatVersion: number; tipo: 'alberi-fasce-extra'; livelli: { level: Level; trees: RepertoireTree[] }[] }

export function leggiAlberiExtra(percorso: string = FILE_ALBERI_EXTRA): { level: Level; trees: RepertoireTree[] }[] {
  if (!existsSync(percorso)) return [];
  const f = JSON.parse(gunzipSync(readFileSync(percorso)).toString('utf8')) as AlberiExtraFile;
  if (f.tipo !== 'alberi-fasce-extra') throw new Error(`${percorso}: non è il file degli alberi delle fasce extra`);
  return f.livelli;
}

/** Il file degli alberi delle fasce extra (stessi dati, stessi byte), per i passi successivi della pipeline. */
export function costruisciFileAlberiExtra(livelli: readonly { level: Level; trees: RepertoireTree[] }[]): { testo: string; buf: Buffer } {
  const file: AlberiExtraFile = {
    formatVersion: FORMAT_VERSION, tipo: 'alberi-fasce-extra',
    livelli: [...livelli].sort((a, b) => a.level - b.level).map((l) => ({ level: l.level, trees: [...l.trees].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)) })),
  };
  const testo = jsonStabile(file);
  return { testo, buf: gzipSync(Buffer.from(testo), { level: 9 }) };
}

/**
 * Gli alberi extra di una fascia. `gia`: gli alberi della selezione normale (un'apertura già scelta non si ripete).
 * L'esito può essere non idoneo o incompleto: non si forza, lo decide chi chiama.
 */
export async function costruisciAlberiExtra(o: {
  level: Level; candidate: readonly ChiaveCandidata[]; fenIniziale: string;
  fornitore: Pick<FornitoreLivello, 'dati' | 'stats'>; gia: readonly EsitoChiave[];
}): Promise<EsitoChiave[]> {
  const out: EsitoChiave[] = [];
  for (const a of FASCE_EXTRA) {
    if (!a.fasce.includes(o.level)) continue;
    const c = o.candidate.find((x) => x.nome === a.nome && x.color === a.colore);
    if (!c) throw new Error(`Fasce extra: "${a.nome}" non è tra le chiavi candidate`);
    const firstMove = c.color === 'b' ? c.primaMossa : undefined;
    const id = idAlbero(c.color, o.level, c.nome, firstMove);
    if (o.gia.some((x) => x.id === id)) continue;
    const esito = await buildTree({ id, color: c.color, level: o.level, key: c.nome, keyLine: c.linea, ...(firstMove ? { firstMove } : {}) }, o.fornitore.dati);
    const voce: EsitoChiave = {
      id, gruppo: { color: c.color, level: o.level, ...(firstMove ? { primaMossa: firstMove } : {}) }, nome: c.nome, popolarita: 0, linea: c.linea, esito,
    };
    if (esito.tree !== undefined) {
      const fen = c.linea.reduce((f, u) => applicaUci(f, u), o.fenIniziale);
      const s = await o.fornitore.stats(positionKey(fen), fen);
      if (s) voce.keyGames = s.games;
    }
    out.push(voce);
  }
  return out;
}
