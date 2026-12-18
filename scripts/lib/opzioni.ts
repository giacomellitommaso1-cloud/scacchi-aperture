// Opzioni comuni a tutti gli script.
export interface OpzioniScript {
  soloCache: boolean;
}
export function leggiOpzioni(argv: readonly string[] = process.argv.slice(2)): OpzioniScript {
  return { soloCache: argv.includes('--solo-cache') };
}
