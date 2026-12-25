// data:schede (V1-023, SPEC 4.2): schede dei fatti in reports/schede/ per ogni proposta pubblicata. Non fa richieste.
// In reports/schede/ridotte/ la sola linea principale con gli errori utili (V1-046, V1-048); in reports/schede/famiglie/ quelle
// delle 10 famiglie non proposte più giocate ai livelli 2-3 (V1-049). Riepilogo delle mosse da spiegare in riepilogo.json.
// Uso: npx tsx scripts/data-schede.ts   (dopo data:spiegazioni)
import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { applicaUci, positionKey } from '../src/core/chess';
import { INITIAL_FEN, keyLineOf } from '../src/core/repertoire';
import { leggiAperture, leggiPiani, leggiPosizioni, leggiRepertori } from './lib/dati-pubblicati';
import { leggiFontiNote } from './lib/bundle';
import { famiglieDaSpiegare, lineaPrincipale, nomeFileScheda, scheda } from './lib/schede';
import { scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';
import type { RepertoireTree } from '../src/core/model';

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
const scrivi = (rel: string, testo: string): void => { scriviSicuro(join(CARTELLA, rel), testo); scritte.add(rel); };
/** Per compito: mosse distinte da spiegare («posizione|uci») e quante hanno già un testo del coach. */
const conti = new Map<string, Map<string, boolean>>();
const conta = (compito: string, mosse: ReadonlySet<string>): void => {
  const m = conti.get(compito) ?? conti.set(compito, new Map()).get(compito)!;
  for (const id of mosse) {
    const [pos, uci] = id.split('|') as [string, string];
    m.set(id, posizioni.get(pos)?.explanations?.[uci]?.author === 'coach');
  }
};
const COMPITO: Record<number, string> = { 1: 'V1-046', 2: 'V1-047', 3: 'V1-048' };
const pianoDi = (albero: RepertoireTree) => {
  const fine = positionKey(keyLineOf(aperture, albero.key!, albero.color, albero.firstMove)!.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
  const piano = piani.find((p) => p.key === fine);
  return piano ? { piano } : {};
};
for (const { level, file } of repertori) {
  const alberi = new Map(file.trees.map((t) => [t.id, t] as const));
  for (const proposta of file.proposals) {
    const albero = alberi.get(proposta.treeId)!;
    const dati = { proposta, albero, posizioni, fonti, ...pianoDi(albero) };
    scrivi(nomeFileScheda(proposta), scheda(dati));
    scrivi(join('ridotte', nomeFileScheda(proposta)), scheda({ ...dati, ridotta: true }));
    if (COMPITO[level]) conta(COMPITO[level], lineaPrincipale(albero).mosse);
  }
}
const famiglie = famiglieDaSpiegare(repertori.map((r) => r.file), aperture, [2, 3], 10);
for (const f of famiglie) {
  for (const albero of f.alberi) {
    scrivi(join('famiglie', nomeFileScheda({ id: albero.id })), scheda({ albero, posizioni, fonti, ridotta: true, ...pianoDi(albero) }));
    conta('V1-049', lineaPrincipale(albero).mosse);
  }
}
for (const sotto of ['', 'ridotte', 'famiglie']) {
  const cartella = join(CARTELLA, sotto);
  if (existsSync(cartella)) for (const n of readdirSync(cartella)) if (n.endsWith('.md') && !scritte.has(join(sotto, n))) rmSync(join(cartella, n));
}
const mosse = Object.fromEntries([...conti].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, m]) => [k, { daSpiegare: m.size, conTestoDelCoach: [...m.values()].filter(Boolean).length }]));
scriviSicuro(join(CARTELLA, 'riepilogo.json'), `${JSON.stringify({ famiglie: famiglie.map((f) => ({ nome: f.chiave, colore: f.colore, partiteOgni: f.pop, alberi: f.alberi.map((a) => a.id) })), mosse }, null, 2)}\n`);
console.log(`schede: ${scritte.size} in reports/schede/; mosse da spiegare ${JSON.stringify(mosse)}`);
