// data:schede (V1-023, SPEC 4.2): schede dei fatti in reports/schede/ per ogni proposta pubblicata. Non fa richieste.
// Uso: npx tsx scripts/data-schede.ts   (dopo data:spiegazioni)
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { applicaUci, positionKey } from '../src/core/chess';
import { INITIAL_FEN, keyLineOf } from '../src/core/repertoire';
import { leggiAperture, leggiPiani, leggiPosizioni, leggiRepertori } from './lib/dati-pubblicati';
import { leggiFontiNote } from './lib/bundle';
import { nomeFileScheda, scheda } from './lib/schede';
import { scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const PUBBLICI = join(RADICE, 'public', 'data');
const CARTELLA = join(RADICE, 'reports', 'schede');
const aperture = leggiAperture(PUBBLICI);
const repertori = leggiRepertori(PUBBLICI);
// Senza alberi non si scrive né si cancella niente: le schede presenti restano.
if (repertori.length === 0) throw new Error('Nessun albero in public/data/rep: lancia prima data:repertori --pubblica');
const posizioni = leggiPosizioni(PUBBLICI);
if (posizioni.size === 0) throw new Error('public/data/pos è vuota: lancia prima data:spiegazioni');
const piani = leggiPiani(PUBBLICI);
const fonti = new Map(leggiFontiNote().sources.map((s) => [s.id, s] as const));
const scritte = new Set<string>();
for (const { file } of repertori) {
  const alberi = new Map(file.trees.map((t) => [t.id, t] as const));
  for (const proposta of file.proposals) {
    const albero = alberi.get(proposta.treeId)!;
    const fineChiave = positionKey(keyLineOf(aperture, albero.key!, albero.color, albero.firstMove)!.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
    const piano = piani.find((p) => p.key === fineChiave);
    const testo = scheda({ proposta, albero, posizioni, fonti, ...(piano ? { piano } : {}) });
    const nome = nomeFileScheda(proposta);
    scriviSicuro(join(CARTELLA, nome), testo);
    scritte.add(nome);
  }
}
if (existsSync(CARTELLA)) for (const n of readdirSync(CARTELLA)) if (n.endsWith('.md') && !scritte.has(n)) rmSync(join(CARTELLA, n));
console.log(`schede: ${scritte.size} in reports/schede/`);
