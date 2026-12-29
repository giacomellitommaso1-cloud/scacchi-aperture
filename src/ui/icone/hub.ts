/**
 * Icone delle schermate nuove: disegni originali del progetto (GPL-3.0-or-later).
 * Stesso formato di `../icone.ts` (interno di un <svg viewBox="0 0 24 24">, tratto `currentColor`, estremi tondi),
 * così `Icona` le mostra unendo i due elenchi. Tratto consigliato 2,1.
 */
const PIENO = 'fill="currentColor"';

export const ICONE_HUB = {
  // menù
  oggi: '<path d="M5 4h14v16H5zM8 9h8M8 13l2.5 2.5L16 11"/>',
  aperture: '<path d="M4 5c3-1 6 0 8 2 2-2 5-3 8-2v13c-3-1-6 0-8 2-2-2-5-3-8-2zM12 7v13"/>',
  puzzlePezzo: '<path d="M9 4h4v3a2 2 0 1 0 4 0h3v4h-2a2.5 2.5 0 0 0 0 5h2v4H4v-5h2a2.5 2.5 0 0 0 0-5H4V7h5z"/>',
  palestra: '<path d="M4 4h16v16H4zM12 4v16M4 12h16"/>',
  partite: '<path d="M4 4v16h16M7 15l4-5 3 3 5-7"/>',
  // comandi
  indietro: '<path d="m15 5-7 7 7 7"/>',
  avanti: '<path d="m9 5 7 7-7 7"/>',
  personalizza: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  gira: '<path d="M7 4v14M4 15l3 3 3-3M17 20V6M14 9l3-3 3 3"/>',
  disegna: '<path d="m4 20 4-1L19 8l-3-3L5 16zM14 7l3 3"/>',
  condividi: '<path d="M12 15V4M8 8l4-4 4 4M5 13v7h14v-7"/>',
  copia: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',
  importa: '<path d="M12 4v11M8 11l4 4 4-4M5 17v3h14v-3"/>',
  calendario: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
  trascina: '<path d="M8 7h.01M8 12h.01M8 17h.01M16 7h.01M16 12h.01M16 17h.01" stroke-width="3"/>',
  sposta_su: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  sposta_giu: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  gioca: `<path d="m8 5 11 7-11 7z" ${PIENO}/>`,
  pausa: '<path d="M9 5v14M15 5v14" stroke-width="3"/>',
  aiuto: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.8.6 1 1.3 1 2.1h5c0-.8.2-1.5 1-2.1A6 6 0 0 0 12 3z"/>',
  // tema
  sole: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
  luna: '<path d="M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10z"/>',
  // esiti e stati
  errore: '<path d="M6 6l12 12M18 6 6 18" stroke-width="3"/>',
  quasi: '<path d="M5 9c2.5-2.5 4.5-2 7-.5s4.5 2 7-.5M5 16c2.5-2.5 4.5-2 7-.5s4.5 2 7-.5"/>',
  ottima: `<path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z" ${PIENO}/>`,
  senzaRete: '<path d="M4 4l16 16M8.5 8.500C6.8 9 5.3 10 4 11.300M12 7c3 0 5.8 1.2 8 3.300M8 15c1.1-1 2.5-1.6 4-1.600M12 19h.01"/>',
} as const;

export type NomeIconaHub = keyof typeof ICONE_HUB;
