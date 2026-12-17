import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";
import {
  applicaUci,
  arroccoUciStandard,
  materiale,
  parseSan,
  positionKey,
  sanToUci,
  uciToSan,
} from "./index";

/** Gioca mosse SAN dalla posizione iniziale e restituisce la FEN. */
function gioca(...mosse: string[]): string {
  const g = new Chess();
  for (const m of mosse) g.move(m);
  return g.fen();
}

// Entrambi i lati liberi per l'arrocco di entrambi i colori.
const PRONTA = [
  "e4",
  "e5",
  "Nf3",
  "Nf6",
  "Bc4",
  "Bc5",
  "Nc3",
  "Nc6",
  "d3",
  "d6",
  "Be3",
  "Be6",
  "Qd2",
  "Qd7",
  "O-O-O",
];

describe("positionKey", () => {
  it("posizione iniziale: 4 campi", () => {
    expect(positionKey(new Chess().fen())).toBe(
      "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -",
    );
  });
  /** Riscrive il quarto campo della FEN, come fanno le FEN esterne (explorer, Stockfish). */
  function conEp(fen: string, ep: string): string {
    const c = fen.split(" ");
    c[3] = ep;
    return c.join(" ");
  }
  it("en passant non legale: diventa - (anche con campo riscritto)", () => {
    const fen = gioca("e4"); // nessun pedone nero può prendere
    expect(positionKey(fen).split(" ")[3]).toBe("-");
    expect(positionKey(conEp(fen, "e3")).split(" ")[3]).toBe("-");
    expect(positionKey(conEp(fen, "e3"))).toBe(
      "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -",
    );
  });
  it("en passant legale: la casa resta (anche con campo riscritto)", () => {
    const fen = gioca("e4", "a6", "e5", "d5");
    expect(positionKey(fen).split(" ")[3]).toBe("d6");
    expect(positionKey(conEp(fen, "d6")).split(" ")[3]).toBe("d6");
  });
  it("due pedoni possono prendere en passant: la casa resta", () => {
    const fen = gioca("d4", "a6", "d5", "a5", "f4", "a4", "f5", "e5");
    expect(fen.split(" ")[3]).toBe("e6");
    expect(positionKey(fen).split(" ")[3]).toBe("e6");
    expect(positionKey(conEp(fen, "e6")).split(" ")[3]).toBe("e6");
  });
  it("en passant non legale con pedone vicino: diventa -", () => {
    // il pedone nero è accanto, ma la presa è impossibile perché il bianco ha spinto di un solo passo
    const fen = gioca("e4", "a6", "e5", "a5", "e6");
    expect(positionKey(fen).split(" ")[3]).toBe("-");
    // casa en passant impossibile: la FEN viene rifiutata, come nelle altre funzioni
    expect(() => positionKey(conEp(fen, "e6"))).toThrow(/FEN non valida/);
  });
  it("en passant con pedone inchiodato: diventa - (sequenza trovata con ricerca su partite legali)", () => {
    // Dopo f4 il pedone nero e4 è accanto ma inchiodato dalla donna e2 sul re e8: exf3 è illegale.
    const mosse = [
      "Nc3",
      "Nh6",
      "e4",
      "f6",
      "a3",
      "b5",
      "Nd5",
      "e6",
      "c4",
      "a5",
      "g4",
      "Ba6",
      "a4",
      "g5",
      "c5",
      "exd5",
      "Bh3",
      "d6",
      "c6",
      "dxe4",
      "b4",
      "axb4",
      "Qe2",
      "Qc8",
      "Kf1",
      "Bg7",
      "f4",
    ];
    const g = new Chess();
    for (const m of mosse) g.move(m);
    expect(g.moves({ verbose: true }).some((m) => m.flags.includes("e"))).toBe(
      false,
    );
    const fen = g.fen();
    expect(positionKey(fen).split(" ")[3]).toBe("-");
    expect(positionKey(conEp(fen, "f3")).split(" ")[3]).toBe("-");
  });
  it("diritti di arrocco incoerenti: chess.js non li normalizza né li rifiuta, la chiave li conserva", () => {
    // KQ con torre h1 assente: chess.js 1.4 accetta la FEN e scrive di nuovo KQ (verificato).
    // Il test fissa questo comportamento: se cambia, va rivalutato.
    const incoerente = "4k3/8/8/8/8/8/8/R3K3 w KQ - 0 1";
    expect(positionKey(incoerente)).toBe("4k3/8/8/8/8/8/8/R3K3 w KQ -");
  });
  it("rifiuta FEN non valide", () => {
    expect(() => positionKey("non una fen")).toThrow(/FEN non valida/);
  });
});

describe("arrocco Chess960 → standard", () => {
  it("bianco corto", () => {
    const fen = gioca("e4", "e5", "Nf3", "Nf6", "Bc4", "Bc5");
    expect(arroccoUciStandard(fen, "e1h1")).toBe("e1g1");
    expect(uciToSan(fen, "e1h1")).toBe("O-O");
    expect(uciToSan(fen, "e1g1")).toBe("O-O");
  });
  it("bianco lungo e nero lungo", () => {
    const fen = gioca(...PRONTA.slice(0, -1));
    expect(arroccoUciStandard(fen, "e1a1")).toBe("e1c1");
    const dopo = gioca(...PRONTA);
    expect(arroccoUciStandard(dopo, "e8a8")).toBe("e8c8");
    expect(uciToSan(dopo, "e8a8")).toBe("O-O-O");
  });
  it("nero corto", () => {
    const fen = gioca("e4", "e5", "Nf3", "Nf6", "Bc4", "Bc5", "O-O");
    expect(arroccoUciStandard(fen, "e8h8")).toBe("e8g8");
    expect(applicaUci(fen, "e8h8").split(" ")[0]).toContain("rnbq1rk1");
  });
  it("mosse normali restano invariate", () => {
    expect(arroccoUciStandard(new Chess().fen(), "e2e4")).toBe("e2e4");
    // un alfiere che si muove da f1 non è arrocco
    const fen = gioca("e4", "e5", "Nf3", "Nf6", "Bc4", "Bc5");
    expect(arroccoUciStandard(fen, "f1c4")).toBe("f1c4");
  });
  it("mosse di torre e di re non vengono trasformate", () => {
    const fen = gioca("e4", "e5", "Nf3", "Nf6", "Bc4", "Bc5", "O-O", "O-O");
    // re in g1, torre in f1
    expect(arroccoUciStandard(fen, "f1e1")).toBe("f1e1");
    expect(arroccoUciStandard(fen, "g1h1")).toBe("g1h1");
    const prima = gioca("e4", "e5", "Nf3", "Nf6", "Bc4", "Bc5");
    expect(arroccoUciStandard(prima, "h1f1")).toBe("h1f1");
    expect(arroccoUciStandard(prima, "e1e2")).toBe("e1e2");
  });
  it("re e torre vicini (f1g1): nessuna mossa inventata", () => {
    const fen = gioca("e4", "e5", "Nf3", "Nf6", "Bc4", "Bc5", "O-O", "O-O");
    expect(arroccoUciStandard(fen, "g1f1")).toBe("g1f1");
    expect(() => uciToSan(fen, "g1f1")).toThrow(/illegale/);
  });
  it("arrocco senza diritti: errore", () => {
    // il re va in e2 e torna in e1: niente più arrocco
    const fen = gioca(
      "e4",
      "e5",
      "Nf3",
      "Nf6",
      "Bc4",
      "Bc5",
      "Ke2",
      "Ke7",
      "Ke1",
      "Ke8",
    );
    expect(arroccoUciStandard(fen, "e1h1")).toBe("e1g1");
    expect(() => uciToSan(fen, "e1h1")).toThrow(/illegale/);
    expect(() => applicaUci(fen, "e1g1")).toThrow(/illegale/);
  });
  it("arrocco lungo con uciToSan", () => {
    const fen = gioca(...PRONTA.slice(0, -1));
    expect(uciToSan(fen, "e1a1")).toBe("O-O-O");
    expect(uciToSan(fen, "e1c1")).toBe("O-O-O");
  });
  it("arrocco lungo del nero con applicaUci", () => {
    const dopo = gioca(...PRONTA);
    expect(applicaUci(dopo, "e8a8").split(" ")[0]).toContain("2kr");
  });
});

describe("UCI <-> SAN", () => {
  it("mossa semplice e ritorno", () => {
    const f = new Chess().fen();
    expect(uciToSan(f, "g1f3")).toBe("Nf3");
    expect(sanToUci(f, "Nf3")).toBe("g1f3");
  });
  it("promozione con e senza cattura", () => {
    const fen = gioca("h4", "g5", "hxg5", "h6", "gxh6", "Nf6", "h7", "Rg8");
    expect(sanToUci(fen, "hxg8=N")).toBe("h7g8n");
    expect(uciToSan(fen, "h7g8q")).toMatch(/^hxg8=Q/);
    expect(uciToSan(fen, "h7h8q")).toMatch(/^h8=Q/);
    expect(sanToUci(fen, "h8=R")).toBe("h7h8r");
  });
  it("promozione del nero e sottopromozioni a torre e alfiere", () => {
    const w = gioca("h4", "g5", "hxg5", "h6", "gxh6", "Nf6", "h7", "Rg8");
    expect(sanToUci(w, "h8=R")).toBe("h7h8r");
    expect(sanToUci(w, "hxg8=B")).toBe("h7g8b");
    expect(uciToSan(w, "h7g8r")).toMatch(/^hxg8=R/);
    expect(uciToSan(w, "h7g8b")).toMatch(/^hxg8=B/);
    // il nero promuove in g1 o prende in h1/f1 dopo hxg2 e Nf3
    const pre = gioca(
      "a4",
      "h5",
      "a5",
      "h4",
      "a6",
      "h3",
      "axb7",
      "hxg2",
      "Nf3",
    );
    expect(sanToUci(pre, "g1=R")).toBe("g2g1r");
    expect(sanToUci(pre, "gxh1=B")).toBe("g2h1b");
    expect(uciToSan(pre, "g2g1q")).toMatch(/^g1=Q/);
    expect(uciToSan(pre, "g2g1r")).toMatch(/^g1=R/);
    expect(uciToSan(pre, "g2f1b")).toMatch(/^gxf1=B/);
    expect(applicaUci(pre, "g2h1n").split(" ")[0]).toContain("n");
  });
  it("en passant con applicaUci: il pedone preso sparisce", () => {
    const fen = gioca("e4", "a6", "e5", "d5");
    const dopo = applicaUci(fen, "e5d6");
    expect(dopo.split(" ")[0]).toBe(
      "rnbqkbnr/1pp1pppp/p2P4/8/8/8/PPPP1PPP/RNBQKBNR",
    );
    expect(uciToSan(fen, "e5d6")).toBe("exd6");
  });
  it("promozione superflua o mancante: rifiutata", () => {
    const f = new Chess().fen();
    expect(() => uciToSan(f, "e2e4q")).toThrow(/illegale/);
  });
  it("scacco e matto", () => {
    const f = gioca("e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6");
    expect(uciToSan(f, "h5f7")).toBe("Qxf7#");
    const g = gioca("e4", "e5", "Bc4", "Nc6");
    expect(uciToSan(g, "c4f7")).toBe("Bxf7+");
  });
  it("mosse illegali rifiutate", () => {
    const f = new Chess().fen();
    expect(() => uciToSan(f, "e2e5")).toThrow(/illegale/);
    expect(() => sanToUci(f, "Nf6")).toThrow(/illegale/);
    expect(() => uciToSan(f, "zz")).toThrow(/UCI non valido/);
  });
});

describe("parseSan", () => {
  it("pezzo, cattura, scacco", () => {
    expect(parseSan("Bxf7+")).toEqual({
      pezzo: "B",
      partenza: "",
      cattura: true,
      casa: "f7",
      promozione: null,
      arrocco: null,
      suffisso: "+",
    });
  });
  it("pedone, promozione con cattura e matto", () => {
    expect(parseSan("exd8=Q#")).toEqual({
      pezzo: null,
      partenza: "e",
      cattura: true,
      casa: "d8",
      promozione: "Q",
      arrocco: null,
      suffisso: "#",
    });
  });
  it("disambiguazione e arrocchi", () => {
    expect(parseSan("Nbd7").partenza).toBe("b");
    expect(parseSan("R1a3").partenza).toBe("1");
    expect(parseSan("O-O+")).toMatchObject({
      arrocco: "corto",
      suffisso: "+",
      casa: null,
    });
    expect(parseSan("O-O-O").arrocco).toBe("lungo");
  });
  it("rifiuta SAN non valide", () => {
    expect(() => parseSan("Cf3")).toThrow(/SAN non valida/);
  });
});

describe("materiale", () => {
  it("posizione iniziale 39 a 39", () => {
    expect(materiale(new Chess().fen())).toEqual({ bianco: 39, nero: 39 });
  });
  it("dopo una cattura", () => {
    const f = gioca("e4", "d5", "exd5");
    expect(materiale(f)).toEqual({ bianco: 39, nero: 38 });
  });
});
