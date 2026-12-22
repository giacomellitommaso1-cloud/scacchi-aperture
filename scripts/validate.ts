// npm run validate (SPEC 6): controlla i contenuti in public/data e data/manual.
// Esce con codice 1 se la validazione non è al 100% (zero scarti). Rapporto: reports/validate.json.
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { caricaContesto } from './lib/validate/contesto';
import { eseguiValidazione, scriviRapporto } from './lib/validate/esegui';

const RADICE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const inizio = Date.now();

// Opzioni: `--locale` (sviluppo: usa il registro di lavoro in .cache/; il suo esito NON vale come prova finale)
// e `--profondo` (V7: confronto dei puzzle con la cache dell'archivio `.cache/puzzle`, mai in CI).
const argomenti = process.argv.slice(2);
const AMMESSE = ['--locale', '--profondo'];
const ignote = argomenti.filter((a) => !AMMESSE.includes(a));
if (ignote.length > 0) {
  console.error(`Opzione non riconosciuta: ${ignote.join(' ')}. Opzioni ammesse: ${AMMESSE.join(', ')} (--locale solo sviluppo).`);
  process.exit(2);
}
const locale = argomenti.includes('--locale');
const profondo = argomenti.includes('--profondo');
if (locale) {
  console.warn('ATTENZIONE: modalità locale (--locale). Il registro delle fonti può venire da .cache/. Questo esito NON vale come prova finale: la prova finale è `npm run validate` senza opzioni.');
}

const ctx = caricaContesto({ radice: RADICE, env: process.env, locale, profondo });
const rapporto = await eseguiValidazione(ctx);
const percorso = scriviRapporto(rapporto, RADICE);

const secondi = ((Date.now() - inizio) / 1000).toFixed(1);
console.log(`Validazione: ${rapporto.contenuti} contenuti controllati, ${rapporto.contenutiScartati} scartati (${rapporto.percentuale}% senza scarti). Esito: ${rapporto.esito}.`);
console.log(rapporto.severo ? 'Modalità severa: questo esito è la prova finale.' : 'Modalità locale: questo esito NON è la prova finale (report: "severo": false).');
for (const c of rapporto.controlli) console.log(`  ${c.id} ${c.nome}: ${c.controllati} controllati, ${c.scarti} scarti`);
const tipi = Object.entries(rapporto.scartiPerTipo);
if (tipi.length > 0) console.log(`Scarti per tipo: ${tipi.map(([t, n]) => `${t} ${n}`).join(', ')}`);
for (const s of rapporto.scarti.slice(0, 30)) console.log(`  [${s.tipo}] ${s.file} · ${s.id}: ${s.motivo}`);
if (rapporto.scarti.length > 30) console.log(`  … altri ${rapporto.scarti.length - 30} scarti in ${percorso}`);
for (const a of rapporto.avvisi) console.log(`  avviso: ${a}`);
console.log(`Rapporto: ${percorso} (${secondi} s)`);

process.exitCode = rapporto.esito === 'superata' ? 0 : 1;
