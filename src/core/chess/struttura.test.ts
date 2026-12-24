import { describe, expect, it } from "vitest";
import { ErroreFenStruttura, strutturaPedoni } from "./index";

describe("strutturaPedoni", () => {
  it("posizione iniziale: nessuna colonna aperta, niente isolati/doppiati, nessun passato", () => {
    const s = strutturaPedoni("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
    expect(s.bianco.pedoni).toHaveLength(8);
    expect(s.bianco.pedoniCentrali).toEqual(["d2", "e2"]);
    expect(s.nero.pedoniCentrali).toEqual(["d7", "e7"]);
    expect(s.bianco.colonneAperte).toEqual([]);
    expect(s.bianco.colonneSemiaperte).toEqual([]);
    expect(s.bianco.isolati).toEqual([]);
    expect(s.bianco.doppiati).toEqual([]);
    expect(s.bianco.passati).toEqual([]);
    expect(s.bianco.bloccati).toEqual([]);
  });

  it("colonne aperte e semiaperte per un solo colore", () => {
    // Bianco: a2 c2 (b assente ma nero ha b7); nero: b7, d7. Colonne: a W, b N, c W, d N, e..h nessuno.
    const s = strutturaPedoni("4k3/1p1p4/8/8/8/8/P1P5/4K3 w - - 0 1");
    expect(s.bianco.colonneAperte).toEqual(["e", "f", "g", "h"]);
    expect(s.nero.colonneAperte).toEqual(["e", "f", "g", "h"]);
    expect(s.bianco.colonneSemiaperte).toEqual(["b", "d"]);
    expect(s.nero.colonneSemiaperte).toEqual(["a", "c"]);
  });

  it("isolati: nessun pedone amico sulle colonne adiacenti", () => {
    // Bianco a2 c2 e4 h2: a2 ha b vuota -> isolato; c2 senza b e d -> isolato; e4 senza d,f -> isolato; h2 senza g -> isolato.
    const s = strutturaPedoni("4k3/8/8/8/4P3/8/P1P4P/4K3 w - - 0 1");
    expect(s.bianco.isolati).toEqual(["a2", "c2", "e4", "h2"]);
    // Con b2 aggiunto, a2 e c2 non sono più isolati.
    const t = strutturaPedoni("4k3/8/8/8/4P3/8/PPP4P/4K3 w - - 0 1");
    expect(t.bianco.isolati).toEqual(["e4", "h2"]);
  });

  it("doppiati elenca tutti i pedoni della colonna; doppiati e isolati insieme", () => {
    // Bianco c2 c3 c4 (triplo) e f2: c è isolata e tripla; f2 isolato non doppiato.
    const s = strutturaPedoni("4k3/8/8/8/2P5/2P5/2P2P2/4K3 w - - 0 1");
    expect(s.bianco.doppiati).toEqual(["c2", "c3", "c4"]);
    expect(s.bianco.isolati).toEqual(["c2", "c3", "c4", "f2"]);
    expect(s.nero.doppiati).toEqual([]);
  });

  it("doppiati non isolati", () => {
    // Bianco b2 b3 c2: b doppiata, b ha vicino c -> non isolati.
    const s = strutturaPedoni("4k3/8/8/8/8/1P6/1PP5/4K3 w - - 0 1");
    expect(s.bianco.doppiati).toEqual(["b2", "b3"]);
    expect(s.bianco.isolati).toEqual([]);
  });

  it("passati: avversari davanti sulla stessa colonna o adiacenti li annullano", () => {
    // Bianco e5; nero d7 -> d è adiacente e davanti: non passato.
    expect(strutturaPedoni("4k3/3p4/8/4P3/8/8/8/4K3 w - - 0 1").bianco.passati).toEqual([]);
    // Nero d4 (dietro/alla pari, rank <= 5): e5 è passato.
    expect(strutturaPedoni("4k3/8/8/4P3/3p4/8/8/4K3 w - - 0 1").bianco.passati).toEqual(["e5"]);
    // Nero g7 lontano: e5 passato.
    expect(strutturaPedoni("4k3/6p1/8/4P3/8/8/8/4K3 w - - 0 1").bianco.passati).toEqual(["e5"]);
    // Nero e7 stessa colonna davanti: non passato.
    expect(strutturaPedoni("4k3/4p3/8/4P3/8/8/8/4K3 w - - 0 1").bianco.passati).toEqual([]);
  });

  it("passati per il nero (direzione opposta)", () => {
    // Nero d4; bianco c3 è davanti al nero (traversa più bassa) e adiacente: non passato.
    const s = strutturaPedoni("4k3/8/8/8/3p4/2P5/8/4K3 w - - 0 1");
    expect(s.nero.passati).toEqual([]);
    // Bianco c5 è dietro al nero d4 (per il Nero "davanti" è verso la traversa 1): d4 è passato e c5 pure.
    const t = strutturaPedoni("4k3/8/8/2P5/3p4/8/8/4K3 w - - 0 1");
    expect(t.nero.passati).toEqual(["d4"]);
    expect(t.bianco.passati).toEqual(["c5"]);
  });

  it("passati sulle colonne laterali a e h", () => {
    // a5 bianco; nero b7 davanti adiacente -> non passato. h4 bianco; nero g3 dietro -> passato.
    const s = strutturaPedoni("4k3/1p6/8/P7/7P/6p1/8/4K3 w - - 0 1");
    expect(s.bianco.passati).toEqual(["h4"]);
    // a-pawn passato se b7 non c'è; h5 nero con g-pawn bianco dietro.
    const t = strutturaPedoni("4k3/8/8/P6p/8/6P1/8/4K3 w - - 0 1");
    expect(t.bianco.passati).toEqual(["a5"]);
    // h5 nero: g3 bianco è davanti (traversa più bassa) e adiacente -> non passato.
    expect(t.nero.passati).toEqual([]);
  });

  it("passato bloccato: un pezzo davanti, anche amico", () => {
    // Bianco e5 passato, nero cavallo su e6: bloccato.
    const s = strutturaPedoni("4k3/8/4n3/4P3/8/8/8/4K3 w - - 0 1");
    expect(s.bianco.passati).toEqual(["e5"]);
    expect(s.bianco.bloccati).toEqual(["e5"]);
    // Pezzo amico davanti (alfiere bianco su a6) blocca a5 passato.
    const t = strutturaPedoni("4k3/8/B7/P7/8/8/8/4K3 w - - 0 1");
    expect(t.bianco.passati).toEqual(["a5"]);
    expect(t.bianco.bloccati).toEqual(["a5"]);
    // Casa davanti libera: non bloccato.
    expect(strutturaPedoni("4k3/8/8/4P3/8/8/8/4K3 w - - 0 1").bianco.bloccati).toEqual([]);
  });

  it("pedoni bloccati reciprocamente (nero bloccato dal pedone bianco)", () => {
    const s = strutturaPedoni("4k3/8/8/8/4p3/4P3/8/4K3 w - - 0 1");
    expect(s.bianco.bloccati).toEqual(["e3"]);
    expect(s.nero.bloccati).toEqual(["e4"]);
    expect(s.bianco.passati).toEqual([]);
    expect(s.nero.passati).toEqual([]);
    expect(s.bianco.colonneSemiaperte).toEqual([]);
    expect(s.bianco.colonneAperte).toEqual(["a", "b", "c", "d", "f", "g", "h"]);
  });

  it("accetta una FEN completa e anche solo il campo dei pezzi", () => {
    const a = strutturaPedoni("4k3/8/8/4P3/8/8/8/4K3 w - - 0 1");
    const b = strutturaPedoni("4k3/8/8/4P3/8/8/8/4K3");
    expect(b).toEqual(a);
  });

  it("il campo en passant della FEN è ignorato", () => {
    const a = strutturaPedoni("4k3/8/8/8/4P3/8/8/4K3 b - - 0 1");
    const b = strutturaPedoni("4k3/8/8/8/4P3/8/8/4K3 b - e3 0 1");
    expect(b).toEqual(a);
  });

  it("pedone posteriore di una coppia doppiata e passata: passato, doppiato e bloccato", () => {
    const s = strutturaPedoni("4k3/8/8/2P5/2P5/8/8/4K3 w - - 0 1");
    expect(s.bianco.doppiati).toEqual(["c4", "c5"]);
    expect(s.bianco.passati).toEqual(["c4", "c5"]);
    expect(s.bianco.bloccati).toEqual(["c4"]);
    const passatiBloccati = s.bianco.passati.filter((c) => s.bianco.bloccati.includes(c));
    expect(passatiBloccati).toEqual(["c4"]);
  });

  it("il risultato è serializzabile", () => {
    const s = strutturaPedoni("4k3/8/8/4P3/8/8/8/4K3 w - - 0 1");
    expect(JSON.parse(JSON.stringify(s))).toEqual(s);
  });

  it("senza pedoni: tutto vuoto, tutte le colonne aperte", () => {
    const s = strutturaPedoni("4k3/8/8/8/8/8/8/4K3 w - - 0 1");
    expect(s.bianco.pedoni).toEqual([]);
    expect(s.bianco.colonneAperte).toHaveLength(8);
  });

  it.each([
    ["", /vuota/],
    ["non una fen", /traverse/],
    ["8/8/8/8/8/8/8 w - - 0 1", /8 traverse/],
    ["4k3/8/8/8/8/8/8/4K4 w - - 0 1", /somma 8/],
    ["4k3/8/8/8/8/8/8/4K2 w - - 0 1", /somma 8/],
    ["4k3/8/8/8/8/8/8/4X3 w - - 0 1", /carattere/],
    ["4k2P/8/8/8/8/8/8/4K3 w - - 0 1", /prima o sull'ultima/],
    ["4k3/8/8/8/8/8/8/p3K3 w - - 0 1", /prima o sull'ultima/],
    ["4k3/pppppppp/p7/8/8/8/8/4K3 w - - 0 1", /più di 8/],
  ])("FEN non valida %j lancia ErroreFenStruttura", (fen, msg) => {
    expect(() => strutturaPedoni(fen)).toThrow(ErroreFenStruttura);
    expect(() => strutturaPedoni(fen)).toThrow(msg);
  });
});
