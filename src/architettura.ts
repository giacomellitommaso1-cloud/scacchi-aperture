/** Strumenti per il controllo dei confini tra i moduli (usati da architettura.test.ts). */

/** Toglie i commenti `//` e `/* *\/` (senza toccare le stringhe più semplici). */
export function senzaCommenti(testo: string): string {
  return testo.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
}

/** Elenca i percorsi importati: import/export ... from, import 'x', import type, import('x') e import(`x`). */
export function importi(testo: string): string[] {
  const out: string[] = [];
  const re =
    /\b(?:import|export)\s(?:[^'"`;]*?\sfrom\s*)?['"`]([^'"`]+)['"`]|\bimport\s*\(\s*['"`]([^'"`]+)['"`]\s*\)|\bexport\s*(?:\*|\{[^}]*\})\s*from\s*['"`]([^'"`]+)['"`]/g;
  for (const m of senzaCommenti(testo).matchAll(re)) out.push((m[1] ?? m[2] ?? m[3])!);
  return out;
}
