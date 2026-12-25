// Schermate che nascondono la navigazione (DESIGN, «Navigazione principale»: durante puzzle e allenamento resta solo «Esci»).
// La schermata imposta qui la sua azione «Esci» mentre è attiva e la toglie quando finisce.
import { signal } from '@preact/signals';

export const schermoIntero = signal<(() => void) | null>(null);
/** «Fermati qui» dell'allenamento: sta nella testata, accanto a «Esci». */
export const fermatiQui = signal<(() => void) | null>(null);
