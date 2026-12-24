// Pila dei pannelli aperti (dialogo, foglio): solo quello in cima reagisce a Esc e Tab (un dialogo sopra un foglio).
const pila: HTMLElement[] = [];

export function mettiInPila(el: HTMLElement): void {
  pila.push(el);
}

export function togliDallaPila(el: HTMLElement): void {
  const i = pila.lastIndexOf(el);
  if (i >= 0) pila.splice(i, 1);
}

/** Vero se `el` è il pannello in cima. */
export function inCima(el: HTMLElement): boolean {
  return pila[pila.length - 1] === el;
}

/** Vero se c'è almeno un dialogo o un foglio aperto (i tasti di scelta rapida della pagina si fermano). */
export function pannelloAperto(): boolean {
  return pila.length > 0;
}
