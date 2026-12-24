/** Strumenti per il controllo dei confini tra i moduli (usati da architettura.test.ts). */

/**
 * Limiti noti: i `${…}` annidati nei template literal non vengono analizzati (il template è letto
 * fino al backtick successivo), e una regex con apici o backtick (es. /'/) è scambiata per una stringa.
 */
/** Toglie i commenti `//` e `/* *\/` in un solo passaggio, lasciando intatte le stringhe ('', "" e ``). */
export function senzaCommenti(testo: string): string {
  let out = '';
  let i = 0;
  while (i < testo.length) {
    const c = testo[i]!;
    const n = testo[i + 1];
    if (c === "'" || c === '"' || c === '`') {
      let j = i + 1;
      while (j < testo.length && testo[j] !== c) j += testo[j] === '\\' ? 2 : 1;
      out += testo.slice(i, j + 1);
      i = j + 1;
    } else if (c === '/' && n === '/') {
      while (i < testo.length && testo[i] !== '\n') i++;
    } else if (c === '/' && n === '*') {
      const fine = testo.indexOf('*/', i + 2);
      i = fine < 0 ? testo.length : fine + 2;
      out += ' ';
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

/** Elenca i percorsi importati: import/export ... from, import 'x', import type, import('x') e import(`x`). */
export function importi(testo: string): string[] {
  const out: string[] = [];
  const re =
    /\b(?:import|export)\s(?:[^'"`;]*?\sfrom\s*)?['"`]([^'"`]+)['"`]|\bimport\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g;
  for (const m of senzaCommenti(testo).matchAll(re)) out.push((m[1] ?? m[2])!);
  return out;
}
