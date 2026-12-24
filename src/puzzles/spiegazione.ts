// Spiegazione dei puzzle (V1-052, SPEC 3.11). Il codice sta in `core/explain/puzzle-spiegazione.ts` (V1-072): l'app e
// `npm run validate` usano lo stesso modulo. Qui solo la riesportazione, così gli import dell'app non cambiano.
export { datiPuzzle, fattiDelPuzzle, spiegaPuzzle } from '../core/explain/puzzle-spiegazione';
