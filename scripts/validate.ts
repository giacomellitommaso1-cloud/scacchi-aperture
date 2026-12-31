// npm run validate (SPEC 6): controlla i contenuti in public/data e data/manual.
// Esce con codice 1 se la validazione non è al 100% (zero scarti). Rapporto: reports/validate.json.
// Ogni controllo gira in un processo proprio, al massimo tre insieme: sono indipendenti (ognuno rilegge i file), il
// rapporto è lo stesso di un'esecuzione in fila e si conosce il tempo di ciascuno. Un processo che cade ferma tutto.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { caricaContesto } from './lib/validate/contesto';
import { CONTROLLI, componiRapporto, scriviRapporto } from './lib/validate/esegui';
import type { EsitoControllo } from './lib/validate/tipi';

const RADICE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const inizio = Date.now();

// Opzioni: `--locale` (sviluppo: usa il registro di lavoro in .cache/; il suo esito NON vale come prova finale)
// e `--profondo` (V7: confronto dei puzzle con la cache dell'archivio `.cache/puzzle`, mai in CI).
const argomenti = process.argv.slice(2);
const AMMESSE = ['--locale', '--profondo'];
// `--solo=ID` è il processo di un controllo, lanciato da qui sotto: scrive il suo esito nel file di VALIDATE_ESITO.
const solo = argomenti.find((a) => a.startsWith('--solo='))?.slice('--solo='.length);
const ignote = argomenti.filter((a) => !AMMESSE.includes(a) && !a.startsWith('--solo='));
if (ignote.length > 0) {
  console.error(`Opzione non riconosciuta: ${ignote.join(' ')}. Opzioni ammesse: ${AMMESSE.join(', ')} (--locale solo sviluppo).`);
  process.exit(2);
}
const locale = argomenti.includes('--locale');
const profondo = argomenti.includes('--profondo');
const ctx = caricaContesto({ radice: RADICE, env: process.env, locale, profondo });

if (solo !== undefined) {
  const controllo = CONTROLLI.find((c) => c.id === solo);
  const uscita = process.env['VALIDATE_ESITO'];
  if (!controllo || !uscita) throw new Error(`--solo=${solo}: controllo sconosciuto o VALIDATE_ESITO assente`);
  writeFileSync(uscita, JSON.stringify(await controllo.esegui(ctx)));
  process.exit(0);
}

if (locale) {
  console.warn('ATTENZIONE: modalità locale (--locale). Il registro delle fonti può venire da .cache/. Questo esito NON vale come prova finale: la prova finale è `npm run validate` senza opzioni.');
}

const cartella = mkdtempSync(join(tmpdir(), 'validate-'));
function esegui(id: string): Promise<EsitoControllo> {
  const file = join(cartella, `${id}.json`);
  const da = Date.now();
  return new Promise((ok, no) => {
    const p = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), ...argomenti, `--solo=${id}`], {
      stdio: 'inherit', env: { ...process.env, VALIDATE_ESITO: file },
    });
    p.on('error', no);
    p.on('exit', (codice, segnale) => {
      if (codice !== 0) return no(new Error(`${id}: processo terminato con ${segnale ?? codice}`));
      const esito = JSON.parse(readFileSync(file, 'utf8')) as EsitoControllo;
      console.log(`${id} fatto in ${((Date.now() - da) / 1000).toFixed(0)} s: ${esito.scarti.length} scarti`);
      ok(esito);
    });
  });
}

const esiti: EsitoControllo[] = [];
const coda = CONTROLLI.map((c, i) => [i, c.id] as const);
const insieme = Math.max(1, Math.min(3, availableParallelism()));
await Promise.all(Array.from({ length: insieme }, async () => {
  for (let prossimo = coda.shift(); prossimo; prossimo = coda.shift()) esiti[prossimo[0]] = await esegui(prossimo[1]);
}));
rmSync(cartella, { recursive: true, force: true });
if (esiti.filter(Boolean).length !== CONTROLLI.length) throw new Error('Manca l\'esito di qualche controllo');
const rapporto = componiRapporto(ctx, esiti);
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
