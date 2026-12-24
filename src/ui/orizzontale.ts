// Telefono in orizzontale (DESIGN, layout generale della scacchiera): unica fonte della soglia e dei limiti usati dal codice.
// Il CSS non può importare costanti: `app/stili.css` ripete gli stessi numeri e `orizzontale.test.ts` controlla che coincidano.
export const TELEFONO_ORIZZONTALE = '(orientation: landscape) and (max-height: 500px)';
export const LATO_MINIMO = 240;
export const LATO_MASSIMO = 640;

export const inOrizzontale = (): boolean => typeof window.matchMedia === 'function' && window.matchMedia(TELEFONO_ORIZZONTALE).matches;

/** Lato della scacchiera dato lo spazio in altezza che le resta, entro i limiti. */
export const latoEntro = (spazio: number): number => Math.max(LATO_MINIMO, Math.min(LATO_MASSIMO, spazio));
