import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import {
  analizzaStoria, attacchiDifese, centro, donnaPresto, pezziIndifesi, sicurezzaRe, stessoPezzo, sviluppo, torriCollegate,
} from "./principles";

/** Posizione ottenuta giocando mosse SAN legali dalla posizione iniziale (o da `da`). */
function gioca(san: string, da?: string): { fen: string; uci: string[] } {
  const g = da ? new Chess(da) : new Chess();
  const uci: string[] = [];
  for (const s of san.split(/\s+/).filter(Boolean)) {
    const m = g.move(s, { strict: true });
    uci.push(m.from + m.to + (m.promotion ?? ""));
  }
  return { fen: g.fen(), uci };
}

describe("posizione iniziale", () => {
  const { fen } = gioca("");
  it("sviluppo 0-0", () => {
    const s = sviluppo(fen);
    expect(s.bianco).toEqual({ sviluppati: 0, case: [] });
    expect(s.nero.sviluppati).toBe(0);
  });
  it("centro vuoto, nessun attacco sul centro oltre ai pedoni non ancora mossi", () => {
    const c = centro(fen);
    expect(c.bianco.pedoni).toEqual([]);
    expect(c.bianco.attacchi).toBe(0);
    expect(c.nero.attacchi).toBe(0);
  });
  it("re sulla casa iniziale con diritti, nessun posto d'arrocco", () => {
    const s = sicurezzaRe(fen);
    expect(s.bianco).toEqual({ casaRe: "e1", suCasaIniziale: true, diritti: { corto: true, lungo: true }, postoArrocco: null });
    expect(s.nero.casaRe).toBe("e8");
  });
  it("nessun pezzo indifeso; torri non collegate", () => {
    expect(pezziIndifesi(fen)).toEqual({ bianco: [], nero: [] });
    expect(torriCollegate(fen).bianco).toEqual({ torri: ["a1", "h1"], collegate: false });
  });
  it("storia vuota", () => {
    expect(stessoPezzo([])).toEqual([]);
    expect(donnaPresto([])).toEqual([]);
  });
  it("attacchiDifese elenca 32 pezzi; il cavallo b1 è difeso solo dalla torre a1", () => {
    const a = attacchiDifese(fen);
    expect(a).toHaveLength(32);
    const nb1 = a.find((x) => x.casa === "b1")!;
    expect(nb1.attaccanti).toEqual([]);
    expect(nb1.difensori).toEqual(["a1"]);
  });
});

describe("sviluppo e centro", () => {
  it("1.e4 e5 2.Nf3 Nc6 3.Bc4", () => {
    const { fen } = gioca("e4 e5 Nf3 Nc6 Bc4");
    const s = sviluppo(fen);
    expect(s.bianco.sviluppati).toBe(2);
    expect(s.bianco.case.sort()).toEqual(["c4", "f3"]);
    expect(s.nero.sviluppati).toBe(1);
    const c = centro(fen);
    expect(c.bianco.pedoni).toEqual(["e4"]);
    expect(c.nero.pedoni).toEqual(["e5"]);
    expect(c.bianco.perCasa.e5).toBe(1); // Nf3
    expect(c.nero.perCasa.e5).toBe(1); // Nc6
    expect(c.bianco.perCasa.d4).toBe(1); // Dd1
  });
  it("un cavallo che torna sulla casa iniziale non conta", () => {
    expect(sviluppo(gioca("Nf3 Nf6 Ng1 Ng8").fen).bianco.sviluppati).toBe(0);
  });
});

describe("sicurezza del re", () => {
  it("arrocco corto bianco", () => {
    const s = sicurezzaRe(gioca("e4 e5 Nf3 Nc6 Bc4 Bc5 O-O").fen);
    expect(s.bianco).toEqual({ casaRe: "g1", suCasaIniziale: false, diritti: { corto: false, lungo: false }, postoArrocco: "corto" });
    expect(s.nero.postoArrocco).toBeNull();
    expect(s.nero.diritti).toEqual({ corto: true, lungo: true });
  });
  it("arrocco lungo bianco", () => {
    const s = sicurezzaRe(gioca("d4 d5 Nc3 Nc6 Bf4 Bf5 Qd2 Qd7 O-O-O").fen);
    expect(s.bianco).toMatchObject({ casaRe: "c1", postoArrocco: "lungo", diritti: { corto: false, lungo: false } });
  });
  it("arrocco corto nero", () => {
    const s = sicurezzaRe(gioca("e4 e5 Nf3 Nf6 Bc4 Be7 d3 O-O").fen);
    expect(s.nero).toMatchObject({ casaRe: "g8", postoArrocco: "corto", diritti: { corto: false, lungo: false } });
    expect(s.bianco.diritti).toEqual({ corto: true, lungo: true });
  });
  it("arrocco lungo nero", () => {
    const s = sicurezzaRe(gioca("e4 d5 Nf3 Nc6 d4 Bf5 Bd3 Qd7 Nc3 O-O-O").fen);
    expect(s.nero).toMatchObject({ casaRe: "c8", postoArrocco: "lungo" });
  });
  it("re mosso: perde i diritti, non sulla casa iniziale, nessun posto d'arrocco", () => {
    const s = sicurezzaRe(gioca("e4 e5 Ke2").fen);
    expect(s.bianco).toMatchObject({ casaRe: "e2", suCasaIniziale: false, diritti: { corto: false, lungo: false }, postoArrocco: null });
  });
  it("diritto perso muovendo una torre", () => {
    const s = sicurezzaRe(gioca("a4 a5 Ra3").fen);
    expect(s.bianco.diritti).toEqual({ corto: true, lungo: false });
  });
});

describe("torri collegate", () => {
  it("dopo arrocco e sviluppo la prima traversa è libera", () => {
    const t = torriCollegate(gioca("e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 Nc3 O-O Bg5 h6 Bh4 Bg4 Qd2 Qd7").fen);
        expect(t.bianco).toEqual({ torri: ["a1", "f1"], collegate: true });
    expect(t.nero).toEqual({ torri: ["a8", "f8"], collegate: true }); // anche il nero ha liberato la prima traversa
  });
  it("un pezzo in mezzo impedisce il collegamento", () => {
    expect(torriCollegate(gioca("e4 e5 Nf3 Nf6 Bc4 Bc5 O-O O-O").fen).bianco.collegate).toBe(false);
  });
});

describe("pezzi indifesi", () => {
  it("1.e4 e5 2.Nf3 d6 3.Nxe5? attacca: il pedone nero e5 era difeso dal d6", () => {
    // 1.e4 e5 2.Nf3 Nc6 3.Nxe5: il cavallo bianco su e5 è attaccato dal Cc6 e non difeso (Pe4 non difende e5).
    const r = pezziIndifesi(gioca("e4 e5 Nf3 Nc6 Nxe5").fen);
    expect(r.bianco).toHaveLength(1);
    expect(r.bianco[0]).toMatchObject({ casa: "e5", pezzo: "n", attaccanti: ["c6"], difensori: [] });
    expect(r.nero).toEqual([]);
  });
  it("il pedone e5 attaccato da Cf3 e difeso da Cc6 non è indifeso", () => {
    expect(pezziIndifesi(gioca("e4 e5 Nf3 Nc6").fen)).toEqual({ bianco: [], nero: [] });
  });
});

describe("inchiodature e re", () => {
  /** Verifica con chess.js che la FEN sia legale e restituisce i fatti della casa. */
  const cas = (fen: string, casa: string) => {
    expect(() => new Chess(fen)).not.toThrow();
    return attacchiDifese(fen).find((x) => x.casa === casa)!;
  };
  it("attaccante inchiodato: non attacca, quindi il pezzo non è 'attaccato e indifeso'", () => {
    const libero = "3k4/8/8/3n4/8/2N5/8/4K3 w - - 0 1"; // Cd5 non inchiodato: attacca c3
    expect(cas(libero, "c3").attaccanti).toEqual(["d5"]);
    expect(pezziIndifesi(libero).bianco.map((x) => x.casa)).toEqual(["c3"]);
    const inchiodato = "3k4/8/8/3n4/8/2N5/8/3RK3 w - - 0 1"; // Cd5 inchiodato da Td1 sul re d8
    expect(cas(inchiodato, "c3").attaccanti).toEqual([]);
    expect(pezziIndifesi(inchiodato).bianco).toEqual([]);
  });
  it("difensore inchiodato: non difende", () => {
    // Cb4 attaccato da Ca6; il Cd5, che lo difenderebbe, è inchiodato da Td8 sul re d1.
    const fen = "3rk3/8/n7/3N4/1N6/8/8/3K4 w - - 0 1";
    const b4 = cas(fen, "b4");
    expect(b4.attaccanti).toEqual(["a6"]);
    expect(b4.difensori).toEqual([]);
    expect(pezziIndifesi(fen).bianco.map((x) => x.casa)).toEqual(["b4"]);
  });
  it("re come difensore di una casa battuta: non difende; senza il secondo attaccante sì", () => {
    const battuta = "3r2k1/8/8/6b1/8/8/3P4/4K3 w - - 0 1"; // d2 attaccata da Td8 e Ag5
    expect(cas(battuta, "d2").attaccanti).toEqual(["d8", "g5"]);
    expect(cas(battuta, "d2").difensori).toEqual([]);
    expect(pezziIndifesi(battuta).bianco.map((x) => x.casa)).toEqual(["d2"]);
    const libera = "3r2k1/8/8/8/8/8/3P4/4K3 w - - 0 1"; // solo Td8: Rxd2 Kxd2 è legale
    expect(cas(libera, "d2").difensori).toEqual(["e1"]);
  });
  it("due attaccanti, uno inchioda il difensore: il pezzo è indifeso", () => {
    // Cb4 bianco attaccato da Ca6 e Ta4; Cd5 lo difende ma è inchiodato da Td8 sul Rd1: dopo Cxb4 non può ricatturare.
    const fen = "3rk3/8/n7/3N4/rN6/8/8/3K4 w - - 0 1";
    const b4 = cas(fen, "b4");
    expect(b4.attaccanti).toEqual(["a4", "a6"]);
    expect(b4.difensori).toEqual([]);
    expect(b4.indifeso).toBe(true);
    expect(pezziIndifesi(fen).bianco.map((x) => x.casa)).toEqual(["b4"]);
  });
  it("due attaccanti e due difensori complementari: non indifeso, difensori prudenti vuoti", () => {
    // Pd4 bianco attaccato da Td3 e Ae3. Dopo Axd4 ricattura solo Ag1 (la Td1 è bloccata da Td3);
    // dopo Txd4 ricattura solo Td1 (l'Ag1 è bloccato da Ae3): ogni difensore risponde a un solo attaccante.
    const fen = "4k3/8/8/8/3P4/3rb3/8/3R2BK w - - 0 1";
    const d4 = cas(fen, "d4");
    expect(d4.attaccanti).toEqual(["d3", "e3"]);
    expect(d4.ricatturePerAttaccante).toEqual({ d3: ["d1"], e3: ["g1"] });
    expect(d4.difensori).toEqual([]);
    expect(d4.indifeso).toBe(false);
    expect(pezziIndifesi(fen).bianco.map((x) => x.casa)).toEqual(["d1"]); // solo la Td1 (presa da Td3 senza ricattura), non il pedone d4
  });
  it("en passant per il lato che ha il tratto: 1.e4 a6 2.e5 d5, d5 è attaccato da e5", () => {
    const { fen } = gioca("e4 a6 e5 d5");
    const d5 = cas(fen, "d5");
    expect(d5.attaccanti).toEqual(["e5"]);
    expect(d5.difensori).toEqual(["c7", "d8", "e7"]); // ricattura sulla casa d6
    expect(d5.indifeso).toBe(false);
  });
  it("lato del pezzo al tratto e sotto scacco: indifeso non determinabile, mai in pezziIndifesi", () => {
    // Bianco al tratto, Re1 sotto scacco di Te8; Pb3 attaccato da Ad5 e difeso da Da2 (ricattura reale Dxb3 dopo Axb3).
    const fen = "4r1k1/8/8/3b4/8/1P6/Q7/4K3 w - - 0 1";
    const g = new Chess(fen);
    expect(g.isCheck()).toBe(true);
    expect(g.turn()).toBe("w");
    const b3 = cas(fen, "b3");
    expect(b3.attaccanti).toEqual(["d5"]);
    expect(b3.determinabile).toBe(false);
    expect(b3.indifeso).toBeNull();
    expect(b3.difensori).toEqual([]);
    expect(b3.ricatturePerAttaccante).toEqual({});
    expect(pezziIndifesi(fen).bianco.map((x) => x.casa)).not.toContain("b3");
    // Senza scacco il caso e' determinabile.
    const senza = "6k1/8/8/3b4/8/1P6/Q7/4K3 w - - 0 1";
    expect(cas(senza, "b3").determinabile).toBe(true);
    expect(cas(senza, "b3").indifeso).toBe(false);
  });
  it("en passant: per il lato senza tratto la casa en passant non genera catture spurie", () => {
    // Bianco al tratto, il nero ha appena giocato f7-f5 (casa en passant f6). Girando il turno al nero e tenendo f6,
    // i Pg7/Pe7 neri avrebbero catture en passant spurie (su f7, vuota per costruzione): non deve comparire nessun attaccante.
    // Nota: in una FEN legale la casa catturata e' sempre vuota, quindi qui il test e' una protezione di regressione.
    const fen = "4k3/4p1p1/8/5pN1/8/8/8/4K3 w - f6 0 1";
    expect(() => new Chess(fen)).not.toThrow();
    for (const a of attacchiDifese(fen).filter((x) => x.lato === "bianco")) expect(a.attaccanti).toEqual([]);
  });
  it("re attaccante di un pezzo difeso: nessuna cattura legale, non conta come attacco", () => {
    const fen = "k7/8/8/6b1/8/8/3p4/3K4 w - - 0 1"; // Rd1 accanto al pedone d2, difeso da Ag5
    const d2 = cas(fen, "d2");
    expect(d2.attaccanti).toEqual([]);
    expect(d2.difensori).toEqual(["g5"]);
    expect(pezziIndifesi(fen)).toEqual({ bianco: [], nero: [] });
  });
  it("cattura lungo la linea d'inchiodatura: ammessa", () => {
    // Tb1 è inchiodata sulla traversa dalla Ta1 contro Re1, ma può prendere a1 (e viceversa).
    const fen = "4k3/8/8/8/8/8/8/rR2K3 w - - 0 1";
    expect(cas(fen, "a1").attaccanti).toEqual(["b1"]);
    expect(cas(fen, "b1").attaccanti).toEqual(["a1"]);
  });
});

/** UCI giocate da `fen` e verificate come legali con chess.js. */
function uciLegali(fen: string, uci: string[]): string[] {
  const g = new Chess(fen);
  for (const u of uci) g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  return uci;
}

describe("storia: stessoPezzo e donnaPresto", () => {
  const promo = "7k/P7/8/8/8/8/8/K7 w - - 0 1";
  it("promozione: il contatore riparte da zero e il tipo è quello nuovo", () => {
    const uci = uciLegali(promo, ["a7a8n", "h8g8", "a8b6", "g8h8", "b6c4"]);
    const st = analizzaStoria(uci, promo);
    expect(st[0]).toMatchObject({ pezzo: "p", promosso: false });
    expect(st[2]).toMatchObject({ pezzo: "n", volteMossoPrima: 0, promosso: true });
    // solo la seconda mossa del cavallo promosso è segnalata (non la prima)
    expect(stessoPezzo(uci, promo).filter((x) => x.pezzo === "n")).toEqual([{ lato: "bianco", pezzo: "n", da: "b6", a: "c4", ply: 5, sviluppatiPrima: 1 }]);
  });
  it("una donna promossa non è 'la donna uscita presto'", () => {
    const uci = uciLegali(promo, ["a7a8q", "h8h7", "a8b8"]);
    expect(analizzaStoria(uci, promo)[2]).toMatchObject({ pezzo: "q", promosso: true });
    expect(donnaPresto(uci, promo)).toEqual([]);
  });
  it("sviluppatiPrima conta i pezzi presenti: un pezzo sviluppato e poi catturato abbassa il conteggio", () => {
    const { uci } = gioca("Nf3 Nf6 Ng5 e6 Nxh7 Nxh7 d4");
    const st = analizzaStoria(uci);
    expect(st[4]!.sviluppatiPrima).toBe(1); // Ng5 presente
    expect(st[6]!.sviluppatiPrima).toBe(0); // il cavallo è stato catturato su h7
  });
  it("1.e4 e5 2.Nf3 Nc6 3.Ng5: cavallo mosso due volte con 1 pezzo sviluppato", () => {
    const { uci } = gioca("e4 e5 Nf3 Nc6 Ng5");
    expect(stessoPezzo(uci)).toEqual([{ lato: "bianco", pezzo: "n", da: "f3", a: "g5", ply: 5, sviluppatiPrima: 1 }]);
    expect(donnaPresto(uci)).toEqual([]);
  });
  it("non segnala se i pezzi sviluppati sono già 2", () => {
    expect(stessoPezzo(gioca("e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5").uci)).toEqual([]);
  });
  it("le mosse di pedone, re e arrocco non contano; Nf3-Ng1 e simili sì", () => {
    expect(stessoPezzo(gioca("e4 e5").uci)).toEqual([]);
    const { uci } = gioca("Nf3 Nf6 Ng1");
    expect(stessoPezzo(uci)).toHaveLength(1);
  });
  it("il re mosso due volte presto non è segnalato", () => {
    const { uci } = gioca("e4 e5 Ke2 Ke7 Ke1 Ke8");
    expect(stessoPezzo(uci)).toEqual([]);
  });
  it("un pezzo che cattura il pezzo mosso: l'identità non si confonde", () => {
    // Il secondo cavallo arriva su f3 dopo che il primo è partito: la sua 2a mossa (ply 7) avviene con 2 pezzi sviluppati.
    const { uci } = gioca("Nf3 a6 Ng5 a5 Nc3 a4 Nf3");
    expect(stessoPezzo(uci).map((x) => x.ply)).toEqual([3]);
    // Stesso inizio, ma la 2a mossa del cavallo b1 avviene con 1 solo pezzo sviluppato: Nc3 Na4? usiamo Nb1-c3-b5
    expect(stessoPezzo(gioca("Nc3 a6 Nb5 a5").uci).map((x) => x.ply)).toEqual([3]);
  });
  it("donnaPresto: 1.e4 e5 2.Qh5", () => {
    const { uci } = gioca("e4 e5 Qh5");
    expect(donnaPresto(uci)).toEqual([{ lato: "bianco", da: "d1", a: "h5", ply: 3, sviluppatiPrima: 0 }]);
    // stessoPezzo non segnala la prima mossa della donna
    expect(stessoPezzo(uci)).toEqual([]);
  });
  it("donnaPresto: solo la prima mossa della donna; nero dopo 2 pezzi non segnala", () => {
    const { uci } = gioca("e4 e5 Qh5 Nc6 Qxe5+ Nxe5");
    expect(donnaPresto(uci)).toHaveLength(1);
    const dopo = gioca("e4 e5 Nf3 Nc6 Bc4 Nf6 Qe2");
    expect(donnaPresto(dopo.uci)).toEqual([]);
  });
  it("en passant e arrocco nella storia non confondono l'identità", () => {
    const { uci } = gioca("e4 a6 e5 d5 exd6 Nf6 Nf3 e6 Be2 Be7 O-O O-O Re1");
    expect(stessoPezzo(uci)).toEqual([]);
    const lungo = gioca("d4 d5 Nc3 Nc6 Bf4 Bf5 Qd2 Qd7 O-O-O O-O-O Kb1 Kb8").uci;
    expect(stessoPezzo(lungo)).toEqual([]);
  });
  it("accetta l'arrocco in UCI Chess960 (e1h1) e rifiuta mosse illegali", () => {
    const { uci } = gioca("e4 e5 Nf3 Nc6 Bc4 Bc5");
    expect(() => stessoPezzo([...uci, "e1h1"])).not.toThrow();
    expect(() => stessoPezzo(["e2e5"])).toThrow();
  });
  it("storia da una FEN iniziale", () => {
    const { fen } = gioca("e4 e5 Nf3 Nc6");
    // dalla FEN la storia riparte: f3-g5 è la prima mossa di quel cavallo, la seconda lo segnala
    expect(stessoPezzo(["f3g5"], fen)).toEqual([]);
    expect(stessoPezzo(["f3g5", "a8b8", "g5f3"], fen)).toHaveLength(1);
  });
});
