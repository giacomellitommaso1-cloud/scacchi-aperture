// Il testo mostrato si rivolge a qualcuno («tu»)? Serve a decidere se scrivere chi è il «tu» (PannelloSpiegazioni, NotaTu).
// Funzione pura. L'elenco è chiuso e viene dalla lettura dei testi pubblicati: `seconda-persona.test.ts` si ferma se nei testi
// compare una parola non ancora esaminata in «-i» (la desinenza della seconda persona) o che può essere un imperativo.

export const PRONOMI_TU = ['tu', 'ti', 'te', 'tuo', 'tua', 'tuoi', 'tue'] as const;

/** Verbi alla seconda persona presenti nei testi (indicativo e imperativo, anche con il pronome attaccato). */
export const VERBI_TU = [
  'accetti', 'allarghi', 'apri', 'arrocchi', 'aspettati', 'attaccalo', 'attacchi', 'avvicini', 'chiedi', 'continui', 'contrattacchi',
  'controlli', 'fermi', 'guardi', 'hai', 'lasci', 'metti', 'occupi', 'potresti', 'preoccuparti', 'puoi', 'recuperi', 'riprendi',
  'rispondi', 'ritirarti', 'sappi', 'scambi', 'spingi', 'tieni', 'torni', 'trovarti', 'vai', 'vedrai', 'vinci',
] as const;

/** Verbi di seconda persona non ancora nei testi, ma che un testo nuovo userebbe facilmente. */
const ALTRI = ['devi', 'vuoi', 'giochi', 'muovi', 'prendi', 'sposti', 'togli', 'sei', 'fai', 'stai', 'sai', 'potrai', 'dovrai', 'avrai', 'sarai', 'dovresti'];

const PAROLE = new Set<string>([...PRONOMI_TU, ...VERBI_TU, ...ALTRI]);

// Imperativi uguali alla terza persona («continua», «correre»): contano solo in queste espressioni.
const ESPRESSIONI = /(?:^|[.!?:;]\s+)continua a dargli|\bnon correre\b/i;

export function parlaATu(testo: string): boolean {
  // I riferimenti a fatti e linee non sono parole del testo.
  const pulito = testo.replace(/\[\[[^\]]*\]\]/g, ' ');
  return ESPRESSIONI.test(pulito) || pulito.toLowerCase().split(/[^\p{L}]+/u).some((p) => PAROLE.has(p));
}
