export const MAESTRI = ['ada', 'bruno', 'tasso'] as const;
export type IdMaestro = (typeof MAESTRI)[number];

export const ESPRESSIONI = ['spiega', 'approva', 'avverte', 'riflette'] as const;
export type Espressione = (typeof ESPRESSIONI)[number];

/** Quello che ogni file di un maestro esporta. */
export interface Disegno {
  TESTA: string;
  disegno: (e: Espressione) => string;
}
