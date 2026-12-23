// Esempio interattivo di una lezione (SPEC 3.12, DECISIONS V1-053): `expect` è l'elenco COMPLETO delle mosse giuste per il `check`;
// `avoid` sono le mosse che seguono il principio ma costano; ogni altra mossa vale «Riprova». Funzioni pure.
import { applicaUci, arroccoUciStandard, caricaPosizione } from '../core/chess';
import type { Step } from '../core/model';

export type Esempio = Extract<Step, { type: 'esempio' }>;

export type Giudizio =
  | { tipo: 'illegale' }
  | { tipo: 'giusta'; uci: string; fen: string }
  | { tipo: 'evita' }
  | { tipo: 'riprova' };

const normalizza = (fen: string, uci: string): string => {
  try { return arroccoUciStandard(fen, uci); } catch { return uci; }
};

/** Posizione dopo una mossa, o `null` se non è legale. */
export function dopoMossa(fen: string, uci: string): string | null {
  try { return applicaUci(fen, normalizza(fen, uci)); } catch { return null; }
}

export function giudicaMossa(e: Esempio, uci: string): Giudizio {
  const fen = dopoMossa(e.fen, uci);
  if (fen === null) return { tipo: 'illegale' };
  const mossa = normalizza(e.fen, uci);
  const tra = (elenco: readonly string[]): boolean => elenco.some((m) => normalizza(e.fen, m) === mossa);
  if (tra(e.expect)) return { tipo: 'giusta', uci: mossa, fen };
  if (tra(e.avoid ?? [])) return { tipo: 'evita' };
  return { tipo: 'riprova' };
}

const NOMI_PEZZI = { p: 'del pedone', n: 'del cavallo', b: "dell'alfiere", r: 'della torre', q: 'della donna', k: 'del re' } as const;

/** Che cosa si cerca, ricavato dal `check` dell'esempio (che `npm run validate` confronta con `expect`). */
export function cosaSiCerca(e: Esempio): string {
  switch (e.check) {
    case 'scacco': return 'Cerca una mossa che dà scacco.';
    case 'matto': return 'Cerca una mossa che dà scacco matto.';
    case 'stallo': return "Cerca una mossa che lascia l'avversario in stallo.";
    case 'materiale': return 'Cerca la cattura del pezzo che vale di più.';
    case 'principio': return "Cerca una mossa che segue l'idea della lezione senza rimetterci.";
    case 'mosse-legali': {
      const case0 = [...new Set(e.expect.map((m) => m.slice(0, 2)))];
      const casa = case0[0];
      const pezzo = case0.length === 1 && casa ? caricaPosizione(e.fen).get(casa as 'a1') : undefined;
      return pezzo ? `Cerca una mossa ${NOMI_PEZZI[pezzo.type]} in ${casa}.` : 'Cerca una delle mosse chieste nella domanda.';
    }
  }
}

export const MESSAGGIO_EVITA = "Segue l'idea, ma secondo l'analisi ci rimetti. Riprova.";
export const messaggioRiprova = (e: Esempio): string => `Riprova. ${cosaSiCerca(e)}`;
