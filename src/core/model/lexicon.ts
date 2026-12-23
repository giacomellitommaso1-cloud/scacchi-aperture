// Lessico delle parole di giudizio (SPEC 3.8, "Regola dei giudizi"; file `data/manual/lessico-giudizi.json`).
import { add, at, checkFormatVersion, fArr, fBool, fEnum, fStr, fStrList, idx, isRec, obj, only, pushAll, unique } from './check';
import type { Errors } from './check';
import { checkSrc } from './sources';
import type { SourceCtx } from './sources';
import { FORMAT_VERSION } from './types';

/**
 * Una radice di giudizio. Una parola del testo che COMINCIA con la radice (senza maiuscole né accenti) è un giudizio
 * (con `exact` la parola deve essere uguale alla radice): la sua frase deve contenere un `[[f:n]]` a un fatto vero.
 * Se `confirm` è presente, il fatto deve avere una delle chiavi elencate (`CONFIRM_KEYS`): la chiave dipende dal TIPO
 * e dal CONTENUTO del fatto (es. `materiale:+` solo se il materiale cambia, `valutazione:equilibrio` solo per l'equilibrio).
 * `lato`: se la frase nomina un solo colore, il fatto deve favorire quel colore (`favorito`) o l'altro (`sfavorito`).
 */
export interface LexiconEntry {
  root: string;
  status: 'bozza' | 'approvato';
  src: string; // fonte `team-text`
  confirm?: string[];
  exact?: boolean;
  lato?: 'favorito' | 'sfavorito';
}
export interface LexiconFile {
  formatVersion: number;
  roots: LexiconEntry[];
}

/** Chiavi di conferma ammesse (V1-019, giro 2). I tipi che dipendono dal contenuto non hanno la forma "nuda". */
export const CONFIRM_KEYS: readonly string[] = [
  'valutazione:equilibrio', 'valutazione:vantaggio', 'valutazione:leggero-vantaggio', 'valutazione:vantaggio-chiaro', 'valutazione:vantaggio-decisivo',
  'materiale:+', 'minaccia:matto', 'minaccia:materiale', 'perdita', 'perdita:errore', 'perdita:grave',
  'matto', 'migliore', 'frequenza', 'risultati', 'principio', 'nome', 'tema', 'metrica',
  'statico:attacca', 'statico:indifeso', 'statico:centro', 'statico:sviluppo', 'statico:arrocco',
  'effetto:arrocco', 'effetto:libera-arrocco', 'effetto:perde-arrocco',
];

/** Chiave di conferma ben formata: una di `CONFIRM_KEYS` oppure `statico:arrocco:<stato>`. */
export function isConfirmKey(k: string): boolean {
  if (CONFIRM_KEYS.includes(k)) return true;
  const [t, a, b, ...rest] = k.split(':');
  return rest.length === 0 && t === 'statico' && a === 'arrocco' && b !== undefined && /^[a-z-]+$/.test(b);
}

export function validateLexiconEntry(v: unknown, ctx: SourceCtx, p = 'voce'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['root', 'status', 'src', 'confirm', 'exact', 'lato']);
  const root = fStr(o, p, 'root', e);
  if (root !== undefined && !/^[a-zà-ÿ]{3,}$/.test(root)) add(e, at(p, 'root'), 'la radice è in minuscolo, solo lettere, almeno 3');
  fEnum(o, p, 'status', e, ['bozza', 'approvato']);
  checkSrc(o, p, 'src', ctx, e, ['team-text']);
  fBool(o, p, 'exact', e, true);
  fEnum(o, p, 'lato', e, ['favorito', 'sfavorito'], true);
  const c = fStrList(o, p, 'confirm', e, true, 1);
  c?.forEach((k, i) => { if (!isConfirmKey(k)) add(e, idx(at(p, 'confirm'), i), `chiave di conferma non valida: ${k}`); });
  return e;
}

export function validateLexiconFile(v: unknown, ctx: SourceCtx, p = 'lessico'): Errors {
  const e: Errors = [];
  const o = obj(v, p, e);
  if (!o) return e;
  only(o, p, e, ['formatVersion', 'roots']);
  checkFormatVersion(o, p, e, FORMAT_VERSION);
  const a = fArr(o, p, 'roots', e, false, 1);
  if (!a) return e;
  a.forEach((x, i) => pushAll(e, validateLexiconEntry(x, ctx, idx(at(p, 'roots'), i))));
  unique(a.map((x) => (isRec(x) && typeof x['root'] === 'string' ? x['root'] : undefined)), at(p, 'roots'), e, 'radice');
  return e;
}
