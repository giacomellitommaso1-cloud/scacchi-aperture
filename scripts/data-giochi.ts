// data:giochi (SPEC_HUB 4.1, H08): le domande di «Valuta la posizione», scelte da public/data/pos. Nessuna richiesta di rete.
// Scrive public/data/giochi/valuta.json.gz e reports/data/valuta.json (poi: data:bundle). Stessi dati, stessi byte.
// Con --uscita <cartella> i due file vanno lì: public/data e reports non si toccano.
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA, FORMAT_VERSION } from '../src/core/model';
import type { FileValuta } from '../src/core/model';
import { BUDGET_HUB, VALUTA } from '../src/core/params';
import { controllaGradiValuta } from '../src/core/valuta';
import { leggiPosizioni } from './lib/dati-pubblicati';
import { scriviRiepilogo } from './lib/fonti';
import { esaminaValuta, MOTIVI_VALUTA, scegliValuta } from './lib/giochi';
import type { CandidataValuta, MotivoValuta } from './lib/giochi';
import { jsonStabile, scriviSicuro } from './lib/segreti';
import { RADICE } from './lib/token';

const argv = process.argv.slice(2);
const i = argv.indexOf('--uscita');
const altrove = i >= 0 ? argv[i + 1] : undefined;
if (argv.length !== (i >= 0 ? 2 : 0) || (i >= 0 && !altrove)) throw new Error('Uso: data-giochi.ts [--uscita <cartella>]');
const uscita = altrove ? resolve(altrove) : join(RADICE, 'public', 'data', 'giochi');

const record = leggiPosizioni(join(RADICE, 'public', 'data'));
const scartate = Object.fromEntries(MOTIVI_VALUTA.map((m) => [m, 0])) as Record<MotivoValuta, number>;
const candidate: CandidataValuta[] = [];
let conValutazione = 0;
for (const r of record.values()) {
  const esito = esaminaValuta(r);
  if (esito === undefined) continue;
  conValutazione++;
  if (typeof esito === 'string') scartate[esito]++;
  else candidate.push(esito);
}
const { voci, troppoVicine } = scegliValuta(candidate);

const perClasse = (elenco: readonly { classe: string; difficolta: string }[]) => Object.fromEntries(CLASSI_VALUTA.map((c) => [c, {
  totale: elenco.filter((v) => v.classe === c).length,
  ...Object.fromEntries(DIFFICOLTA_VALUTA.map((d) => [d, elenco.filter((v) => v.classe === c && v.difficolta === d).length])),
}]));
const problemi = controllaGradiValuta(voci);
for (const c of CLASSI_VALUTA) {
  const n = voci.filter((v) => v.classe === c).length;
  if (n !== VALUTA.perClasse) problemi.push(`classe ${c}: ${n} posizioni invece di ${VALUTA.perClasse}`);
}
if (problemi.length > 0) throw new Error(`Valuta non pubblicabile: ${problemi.join('; ')}`);

const file: FileValuta = { formatVersion: FORMAT_VERSION, posizioni: voci };
const testo = jsonStabile(file);
const buf = gzipSync(Buffer.from(testo), { level: 9 });
if (buf.length > BUDGET_HUB.valutaBytes) throw new Error(`valuta.json.gz è di ${buf.length} byte, il massimo è ${BUDGET_HUB.valutaBytes}`);
mkdirSync(uscita, { recursive: true });
scriviSicuro(join(uscita, 'valuta.json.gz'), buf, { controllo: testo });
const fonti = [...new Set(voci.map((v) => v.src))];
const profondita = voci.map((v) => v.depth).sort((a, b) => a - b);
scriviRiepilogo({
  passo: 'valuta', fonti,
  dati: {
    posizioniLette: record.size, conValutazione, scartate, utilizzabili: candidate.length, utilizzabiliPerClasse: perClasse(candidate),
    saltatePerchéAUnaMossa: troppoVicine, pubblicate: voci.length, pubblicatePerClasse: perClasse(voci), byte: buf.length,
    profonditaMinima: profondita[0], profonditaMediana: profondita[Math.floor(profondita.length / 2)],
    perFonte: Object.fromEntries(fonti.sort().map((f) => [f, voci.filter((v) => v.src === f).length])),
    filtri: { ...VALUTA },
  },
}, altrove ? uscita : undefined);
console.log(`Valuta: ${voci.length} posizioni (utilizzabili ${candidate.length} su ${conValutazione} con valutazione), ${buf.length} byte in ${uscita}`);
