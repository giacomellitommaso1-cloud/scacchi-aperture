// Blocco contro due corse di data:frequenze insieme (V1-071): file con il PID in `.cache/frequenze.lock`.
// Lo creano la corsa normale e `--pendenti`; si toglie all'uscita (anche SIGTERM, SIGINT, errore). Un blocco di un processo
// morto si sostituisce con un avviso. `--pendenti` cerca anche un altro processo `data-frequenze` vivo in /proc (la corsa lunga
// già avviata col codice vecchio non crea il blocco); dove /proc non c'è basta il file.
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { RADICE } from './token';

export const FILE_BLOCCO_FREQUENZE = join(RADICE, '.cache', 'frequenze.lock');

export function pidVivo(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return (e as NodeJS.ErrnoException).code === 'EPERM'; // esiste ma non è nostro
  }
}

function leggiPid(file: string): number | undefined {
  try {
    const n = Number(readFileSync(file, 'utf8').trim());
    return Number.isInteger(n) && n > 0 ? n : undefined;
  } catch {
    return undefined;
  }
}

/** PID di me e dei miei antenati/discendenti diretti non servono: si escludono me e la catena dei genitori (sh, npm, tsx). */
function catenaGenitori(proc: string, mio: number): Set<number> {
  const out = new Set<number>([mio]);
  let p = mio;
  for (let i = 0; i < 32; i++) {
    try {
      const stat = readFileSync(join(proc, String(p), 'stat'), 'utf8');
      const ppid = Number(stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1]);
      if (!Number.isInteger(ppid) || ppid <= 0 || out.has(ppid)) break;
      out.add(ppid);
      p = ppid;
    } catch { break; }
  }
  return out;
}

/** Altri processi vivi la cui riga di comando contiene `data-frequenze` (esclusi me e i miei genitori). Senza /proc: lista vuota. */
export function altriProcessiFrequenze(proc = '/proc', mio = process.pid): number[] {
  if (!existsSync(proc)) return [];
  const esclusi = catenaGenitori(proc, mio);
  const trovati: number[] = [];
  for (const nome of readdirSync(proc)) {
    if (!/^\d+$/.test(nome)) continue;
    const pid = Number(nome);
    if (esclusi.has(pid)) continue;
    try {
      const riga = readFileSync(join(proc, nome, 'cmdline'), 'utf8').split('\0').join(' ');
      if (riga.includes('data-frequenze')) trovati.push(pid);
    } catch { /* il processo è finito nel frattempo */ }
  }
  return trovati.sort((a, b) => a - b);
}

export interface OpzioniBlocco {
  file?: string;
  pid?: number;
  vivo?: (pid: number) => boolean;
  /** Con true (modalità --pendenti) cerca anche altri processi data-frequenze vivi. */
  cercaAltri?: boolean;
  altri?: () => number[];
  avviso?: (m: string) => void;
  /** Registra la pulizia su `exit` (predefinito sì; i test la tolgono a mano con `rilascia`). */
  suUscita?: boolean;
  /** Chi chiama, per i messaggi (predefinito `data:frequenze --pendenti`). */
  chi?: string;
}

/** Prende il blocco o lancia un errore chiaro. Restituisce la funzione che lo toglie (idempotente, solo se è ancora il mio). */
export function acquisisciBlocco(o: OpzioniBlocco = {}): () => void {
  const file = o.file ?? FILE_BLOCCO_FREQUENZE;
  const pid = o.pid ?? process.pid;
  const vivo = o.vivo ?? pidVivo;
  const chi = o.chi ?? 'data:frequenze --pendenti';
  const avviso = o.avviso ?? ((m: string) => console.log(`  [avviso] ${m}`));
  if (existsSync(file)) {
    const altro = leggiPid(file);
    if (altro !== undefined && altro !== pid && vivo(altro)) {
      throw new Error(`Un'altra corsa che usa il blocco delle richieste è in corso (PID ${altro}, blocco ${file}): aspetta che finisca o fermala, poi rilancia ${chi}.`);
    }
    avviso(`blocco vecchio ${altro !== undefined ? `del PID ${altro} (non più attivo)` : 'illeggibile'}: lo sostituisco`);
  }
  if (o.cercaAltri) {
    const altri = (o.altri ?? (() => altriProcessiFrequenze()))().filter((p) => p !== pid);
    if (altri.length > 0) {
      throw new Error(`Un altro processo data-frequenze è già in corso (PID ${altri.join(', ')}): ${chi} non si lancia insieme alla corsa lunga di data:frequenze: le richieste vanno una alla volta e si riscriverebbero il checkpoint a vicenda. Aspetta che finisca.`);
    }
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${pid}\n`);
  let tolto = false;
  const rilascia = (): void => {
    if (tolto) return;
    tolto = true;
    try { if (leggiPid(file) === pid) unlinkSync(file); } catch { /* già tolto */ }
  };
  if (o.suUscita ?? true) process.on('exit', rilascia);
  return rilascia;
}
