// Gli alberi pubblicati (`rep/index` e un file per albero), come li legge l'app.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import type { AlberoUnito, FileAlberoUnito, IndiceRepertori } from '../../src/core/model/types';

const leggi = <T>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
export const INDICE = leggi<IndiceRepertori>('rep/index.json.gz');
export const ALBERI: AlberoUnito[] = INDICE.trees.map((t) => leggi<FileAlberoUnito>(`rep/${t.id}.json.gz`).tree);
