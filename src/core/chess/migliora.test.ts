// Prove di «migliora un principio» (migliora.ts): posizioni costruite a mano, elenchi completi di mosse (nessuna in più, nessuna in meno).
import { describe, expect, it } from "vitest";
import { CHECK_ESCLUSI, CHECK_MIGLIORABILI, eMigliorabile, miglioraPrincipio, MOTIVO_SOTTO_SCACCO, mosseCheMigliorano } from "./migliora";
import { PRINCIPLE_CHECKS } from "../model/types";

const ordina = (l: string[]): string[] => [...l].sort();
const INIZIO = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const E4_E5 = "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2";
const NERO_DOPO_NF3 = "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1";
const ARROCCO_CORTO = "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1";
const ARROCCO_ENTRAMBI = "r3k2r/pppqbppp/2n1bn2/3pp3/3PP3/2N1BN2/PPPQBPPP/R3K2R b KQkq - 0 1";
const DONNA_IN_MEZZO = "4k3/8/8/8/8/8/4K3/R2Q3R w - - 0 1";

describe("migliora: definizioni per principio", () => {
  it("sviluppo: crescono i cavalli e gli alfieri fuori dalle case iniziali (nessun pedone, nessun arrocco)", () => {
    expect(ordina(mosseCheMigliorano(E4_E5, "sviluppo"))).toEqual(ordina(["b1a3", "b1c3", "f1e2", "f1d3", "f1c4", "f1b5", "f1a6", "g1e2", "g1f3", "g1h3"]));
    expect(ordina(mosseCheMigliorano(NERO_DOPO_NF3, "sviluppo"))).toEqual(ordina(["b8c6", "b8a6", "f8e7", "f8d6", "f8c5", "f8b4", "f8a3"]));
    expect(miglioraPrincipio(E4_E5, "g1f3", "sviluppo")).toBe(true);
    expect(miglioraPrincipio(E4_E5, "d2d4", "sviluppo")).toBe(false);
    expect(miglioraPrincipio(E4_E5, "d1h5", "sviluppo")).toBe(false);
  });
  it("sviluppo: un pezzo già sviluppato che si muove ancora non migliora", () => {
    expect(miglioraPrincipio("rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 2", "g8f6", "sviluppo")).toBe(true);
    expect(miglioraPrincipio("rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3", "f3g5", "sviluppo")).toBe(false);
  });
  it("centro: pedoni e attacchi sulle case centrali non calano e almeno uno cresce", () => {
    expect(ordina(mosseCheMigliorano(INIZIO, "centro"))).toEqual(ordina(["c2c3", "c2c4", "d2d3", "d2d4", "e2e3", "e2e4", "f2f3", "f2f4", "b1c3", "g1f3"]));
    expect(miglioraPrincipio(INIZIO, "e2e4", "centro")).toBe(true);
    expect(miglioraPrincipio(INIZIO, "a2a3", "centro")).toBe(false);
    expect(miglioraPrincipio(INIZIO, "g1h3", "centro")).toBe(false);
  });
  it("centro: un pedone centrale che avanza resta nel centro ma attacca meno case centrali: non migliora", () => {
    const f = "4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1";
    expect(miglioraPrincipio(f, "e1d2", "centro")).toBe(false);
    expect(miglioraPrincipio(f, "e4e5", "centro")).toBe(false); // e5 è centrale, ma il pedone non attacca più d5
    expect(miglioraPrincipio(f, "e4d5", "centro")).toBe(false); // un pedone solo, e non attacca più case centrali
  });
  it("sicurezzaRe: solo l'arrocco (o il re che arriva in g/c con la torre accanto)", () => {
    expect(mosseCheMigliorano(ARROCCO_CORTO, "sicurezzaRe")).toEqual(["e1g1"]);
    expect(ordina(mosseCheMigliorano(ARROCCO_ENTRAMBI, "sicurezzaRe"))).toEqual(["e8c8", "e8g8"]);
    expect(miglioraPrincipio(ARROCCO_CORTO, "e1f1", "sicurezzaRe")).toBe(false);
    expect(miglioraPrincipio(ARROCCO_CORTO, "a2a3", "sicurezzaRe")).toBe(false);
  });
  it("sicurezzaRe: una mossa di torre che non è un arrocco non migliora anche se il re è già in g con la torre in f", () => {
    expect(miglioraPrincipio("4k3/8/8/8/8/8/8/4R1K1 w - - 0 1", "e1f1", "sicurezzaRe")).toBe(false);
    expect(mosseCheMigliorano("4k3/8/8/8/8/8/8/4R1K1 w - - 0 1", "sicurezzaRe")).toEqual([]);
  });
  it("centro: un pezzo inchiodato al re non conta come attacco (la mossa del re lo libera)", () => {
    // il cavallo è inchiodato in e2: se contasse già prima, la mossa del re non farebbe crescere nulla
    expect(miglioraPrincipio("4r1k1/8/8/8/8/8/4N3/4K3 w - - 0 1", "e1d1", "centro")).toBe(true);
  });
  it("centro: con il proprio re su una casa centrale, il difensore inchiodato lungo la linea conta già prima", () => {
    // re in e4, torre in e3 inchiodata dalla torre in e1 (difende e4): l'alfiere in e2 la libera ma non aggiunge attacchi al centro
    const f = "7k/8/B7/8/4K3/4R3/8/4r3 w - - 0 1";
    expect(miglioraPrincipio(f, "a6e2", "centro")).toBe(false);
  });
  it("chi muove sotto scacco: rifiutato per tutti i principi; senza scacco la stessa disposizione è accettata", () => {
    const scacco = "4r1k1/8/8/8/1b6/8/4N3/4K3 w - - 0 1";
    for (const c of CHECK_MIGLIORABILI) {
      expect(() => mosseCheMigliorano(scacco, c), c).toThrow(MOTIVO_SOTTO_SCACCO);
      expect(() => miglioraPrincipio(scacco, "e1d1", c), c).toThrow(MOTIVO_SOTTO_SCACCO);
    }
    // senza l'alfiere in b4 non c'è scacco: il cavallo è solo inchiodato e la mossa del re lo libera
    const senza = "4r1k1/8/8/8/8/8/4N3/4K3 w - - 0 1";
    expect(mosseCheMigliorano(senza, "centro")).toContain("e1d1");
  });
  it("sviluppo: anche il quinto pezzo leggero conta (nessun tetto)", () => {
    expect(miglioraPrincipio("4k3/8/8/8/2NN4/2BB4/8/1N2K3 w - - 0 1", "b1a3", "sviluppo")).toBe(true);
  });
  it("sviluppo: una promozione a cavallo o ad alfiere non è sviluppo; cavallo in c1/f1 non è sviluppato (come principles.ts)", () => {
    expect(miglioraPrincipio("7k/8/8/8/8/8/3p4/K7 b - - 0 1", "d2d1n", "sviluppo")).toBe(false);
    expect(miglioraPrincipio("7k/8/8/8/8/8/3p4/K7 b - - 0 1", "d2d1b", "sviluppo")).toBe(false);
    expect(miglioraPrincipio("4k3/8/8/8/8/8/8/1N2K3 w - - 0 1", "b1c3", "sviluppo")).toBe(true);
    expect(miglioraPrincipio("4k3/8/8/8/8/3N4/8/4K3 w - - 0 1", "d3c1", "sviluppo")).toBe(false);
    expect(miglioraPrincipio("4k3/8/8/8/8/8/8/1N2K3 w - - 0 1", "b1d2", "sviluppo")).toBe(true);
  });
  it("torriCollegate: le torri passano da non collegate a collegate", () => {
    expect(ordina(mosseCheMigliorano(DONNA_IN_MEZZO, "torriCollegate"))).toEqual(ordina(["d1c2", "d1b3", "d1a4", "d1d2", "d1d3", "d1d4", "d1d5", "d1d6", "d1d7", "d1d8"]));
    expect(miglioraPrincipio(DONNA_IN_MEZZO, "d1e1", "torriCollegate")).toBe(false); // la donna resta in mezzo
    expect(mosseCheMigliorano("4k3/8/8/8/8/8/4K3/R6R w - - 0 1", "torriCollegate")).toEqual([]); // già collegate: nulla da migliorare
  });
  it("una mossa illegale lancia", () => {
    expect(() => miglioraPrincipio(INIZIO, "e2e5", "centro")).toThrow();
  });
});

describe("migliora: principi ammessi ed esclusi", () => {
  it("ogni controllo di principi.json è ammesso o escluso con un motivo, mai entrambi né nessuno dei due", () => {
    for (const c of PRINCIPLE_CHECKS) {
      const ammesso = eMigliorabile(c);
      const escluso = c in CHECK_ESCLUSI;
      expect(ammesso !== escluso, c).toBe(true);
      if (escluso) expect(CHECK_ESCLUSI[c]!.length).toBeGreaterThan(10);
    }
    expect([...CHECK_MIGLIORABILI]).toEqual(["sviluppo", "centro", "sicurezzaRe", "torriCollegate"]);
    expect(Object.keys(CHECK_ESCLUSI).sort()).toEqual(["donnaPresto", "pezziIndifesi", "stessoPezzo"]);
  });
});
