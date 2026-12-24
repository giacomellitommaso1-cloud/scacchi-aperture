// «Migliora» un principio (V1-055, DECISIONS «V1-055 (preparazione del modello)»): confronto del controllo di `principles.ts`
// prima e dopo una mossa, per il lato che muove. Funzioni pure: servono al `check: 'principio'` dei passi `esempio` del corso.
// Solo i principi che si leggono da una posizione sola sono ammessi; gli altri (storia delle mosse, giudizio sulle risposte) sono esclusi.
import { Chess, type Color, type Square } from "chess.js";
import { caricaPosizione } from "./chess";
import { centro, sicurezzaRe, sviluppo, torriCollegate, type Lato } from "./principles";

/** Controlli di `principi.json` per cui «migliora» è definito. */
export const CHECK_MIGLIORABILI = ["sviluppo", "centro", "sicurezzaRe", "torriCollegate"] as const;
export type CheckMigliorabile = (typeof CHECK_MIGLIORABILI)[number];

/**
 * Controlli esclusi, con il motivo (scritto nei test e in DECISIONS):
 * - stessoPezzo e donnaPresto: dipendono dalla storia delle mosse, che una FEN non ha;
 * - pezziIndifesi: il calcolo è statico, ma non è determinabile quando il lato al tratto è sotto scacco (`indifeso: null`); escluso per prudenza.
 */
export const CHECK_ESCLUSI: Readonly<Record<string, string>> = {
  stessoPezzo: "serve la storia delle mosse, non basta la posizione",
  donnaPresto: "serve la storia delle mosse, non basta la posizione",
  pezziIndifesi: "il calcolo è statico, ma sotto scacco non è determinabile (indifeso null): escluso per prudenza",
};

export const eMigliorabile = (check: string): check is CheckMigliorabile => (CHECK_MIGLIORABILI as readonly string[]).includes(check);

const CASE_CENTRO: readonly Square[] = ["d4", "e4", "d5", "e5"];
const TUTTE: Square[] = [];
for (let t = 8; t >= 1; t--) for (const f of "abcdefgh") TUTTE.push(`${f}${t}` as Square);

/**
 * Attacchi del lato sulle case centrali, senza i pezzi inchiodati al re fuori dalla linea dell'inchiodatura
 * (quelli che non potrebbero davvero catturare). Il lato non è sotto scacco: `miglioraPrincipio` rifiuta quelle posizioni,
 * e dopo una mossa legale non può esserlo.
 */
function attacchiCentroReali(fen: string, lato: Lato): number {
  const c: Color = lato === "bianco" ? "w" : "b";
  const g = new Chess(fen, { skipValidation: true });
  const casaRe = TUTTE.find((sq) => { const p = g.get(sq); return p?.type === "k" && p.color === c; });
  let n = 0;
  for (const sq of CASE_CENTRO) {
    for (const da of g.attackers(sq, c)) {
      // Sulla casa del proprio re non c'è cattura da simulare (togliere il re falserebbe la prova): qui ogni attaccante si
      // conta senza controllare l'inchiodatura, anche un cavallo o un pedone che non potrebbe lasciare la sua linea.
      if (!casaRe || sq === casaRe) { n++; continue; }
      const h = new Chess(fen, { skipValidation: true });
      const pezzo = h.get(da)!;
      h.remove(da);
      h.remove(sq);
      h.put({ type: pezzo.type, color: c }, sq);
      const re = pezzo.type === "k" ? sq : casaRe;
      if (!h.isAttacked(re, c === "w" ? "b" : "w")) n++;
    }
  }
  return n;
}

/** Con chi muove sotto scacco «migliora» non è definito, per nessun controllo: l'elenco delle mosse sarebbe incompleto o fuorviante. */
export const MOTIVO_SOTTO_SCACCO = "check 'principio' non ammesso con chi muove sotto scacco";

function caricaSenzaScacco(fen: string): Chess {
  const g = caricaPosizione(fen);
  if (g.inCheck()) throw new Error(MOTIVO_SOTTO_SCACCO);
  return g;
}

/**
 * La mossa `uci` (legale in `fen`) migliora il controllo `check` per il lato che muove?
 * - sviluppo: cresce il numero di cavalli e alfieri «sviluppati» (le case di `sviluppo` di principles.ts, senza il tetto a 4:
 *   non sulle case b1 c1 f1 g1 per il Bianco, b8 c8 f8 g8 per il Nero, qualunque sia il tipo di pezzo); le promozioni non contano;
 * - centro: pedoni e attacchi (solo di pezzi che potrebbero catturare: non inchiodati fuori linea) sulle case centrali non calano e almeno uno cresce;
 * - sicurezzaRe: solo l'arrocco (flag k/q di chess.js), con il re che finisce in posto d'arrocco;
 * - torriCollegate: le torri passano da non collegate a collegate.
 * Lancia se chi muove è sotto scacco (`MOTIVO_SOTTO_SCACCO`) o se la mossa non è legale.
 */
export function miglioraPrincipio(fen: string, uci: string, check: CheckMigliorabile): boolean {
  const g = caricaSenzaScacco(fen);
  const lato: Lato = g.turn() === "w" ? "bianco" : "nero";
  const prima = fen;
  const d = new Chess(g.fen());
  const mossa = d.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  const dopo = d.fen();
  switch (check) {
    case "sviluppo": return !mossa.promotion && sviluppo(dopo)[lato].case.length > sviluppo(prima)[lato].case.length;
    case "centro": {
      const a = centro(prima)[lato];
      const b = centro(dopo)[lato];
      const dp = b.pedoni.length - a.pedoni.length;
      const da = attacchiCentroReali(dopo, lato) - attacchiCentroReali(prima, lato);
      return dp >= 0 && da >= 0 && dp + da > 0;
    }
    case "sicurezzaRe": return (mossa.isKingsideCastle() || mossa.isQueensideCastle()) && sicurezzaRe(prima)[lato].postoArrocco === null && sicurezzaRe(dopo)[lato].postoArrocco !== null;
    case "torriCollegate": return !torriCollegate(prima)[lato].collegate && torriCollegate(dopo)[lato].collegate;
  }
}

/** Mosse legali (UCI) che migliorano il controllo: l'`expect` esatto di un passo con `check: 'principio'`. Lancia se chi muove è sotto scacco. */
export function mosseCheMigliorano(fen: string, check: CheckMigliorabile): string[] {
  return caricaSenzaScacco(fen).moves({ verbose: true })
    .map((m) => m.from + m.to + (m.promotion ?? ""))
    .filter((u) => miglioraPrincipio(fen, u, check));
}
