import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { creaImportatore, daSalvare, importaPgn, salvaPartita, testoNascoste } from './importa';
import { dividiPgn } from './pgn';
import type { ImportedGame } from './tipi';

// Risposte finte, ricavate da partite vere senza nomi né indirizzi: i test non chiamano mai i siti.
const file = (n: string) => readFileSync(`${__dirname}/fixtures/${n}`, 'utf8');
const MESE = file('chesscom-mese.json');
const NDJSON = file('lichess.ndjson');
const PGN = file('partite.pgn');
const API = 'https://api.chess.com/pub/player/utente_prova/games/';

const risposta = (corpo: string, status = 200) => new Response(corpo, { status });
const elenco = (...mesi: string[]) => JSON.stringify({ archives: mesi.map((m) => `${API}${m}`) });

function finto(pagine: (url: string) => Response | Promise<Response>, o: { online?: () => boolean; adesso?: () => number } = {}) {
  const chiamate: { url: string; init: RequestInit }[] = [];
  const imp = creaImportatore({
    ...o,
    fetch: async (u, init) => {
      chiamate.push({ url: String(u), init: init! });
      return pagine(String(u));
    },
  });
  return { imp, chiamate };
}

afterEach(() => vi.useRealTimers());

describe('Chess.com', () => {
  const sito = (url: string) =>
    risposta(url.endsWith('archives') ? elenco('2026/01', '2026/02') : url.endsWith('02') ? MESE : '{"games":[]}');

  it('legge il mese più recente, senza cookie, e poi il precedente a richiesta', async () => {
    const { imp, chiamate } = finto(sito);
    const p = await imp.cerca('chesscom', '  Utente_Prova ');
    expect(chiamate.map((c) => c.url)).toEqual([`${API}archives`, `${API}2026/02`]);
    expect(chiamate[0]!.init).toMatchObject({ credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    expect(p.partite).toHaveLength(2);
    expect(p.nascoste).toBe(1);
    const [nuova, vecchia] = p.partite;
    expect(nuova).toMatchObject({ id: 'chesscom:live-1000000002', myColor: 'b', troppoCorta: false });
    expect(vecchia).toMatchObject({ id: 'chesscom:live-1000000001', myColor: 'w', result: '1-0', ending: 'resigned' });
    const lette = vecchia!.mosse();
    expect(lette.moves.slice(0, 3)).toEqual(['e2e4', 'e7e5', 'g1f3']);
    expect(lette.moves).toHaveLength(vecchia!.semimosse);
    expect(lette.clocksMs).toHaveLength(lette.moves.length);
    expect(lette.clocksMs![0]).toBe(599_900);
    expect(p.altre).not.toBeNull();
    const dopo = await imp.altre(p.altre!);
    expect(chiamate.at(-1)!.url).toBe(`${API}2026/01`);
    expect(dopo.partite).toHaveLength(0);
    expect(dopo.altre).toBeNull();
  });

  it('salta al massimo 6 mesi vuoti', async () => {
    const mesi = Array.from({ length: 10 }, (_, i) => `2025/${i + 1}`);
    const { imp, chiamate } = finto((u) => risposta(u.endsWith('archives') ? elenco(...mesi) : '{"games":[]}'));
    const p = await imp.cerca('chesscom', 'utente_prova');
    expect(chiamate).toHaveLength(1 + 7);
    expect(p.altre).not.toBeNull();
  });

  it('403, pagina di verifica e blocco CORS: invito a incollare il PGN, senza riprovare', async () => {
    for (const r of [() => risposta('<html>', 403), () => risposta('<html>'), () => Promise.reject(new TypeError('Failed to fetch'))]) {
      const { imp, chiamate } = finto(r);
      await expect(imp.cerca('chesscom', 'utente_prova')).rejects.toMatchObject({
        tipo: 'sito-non-risponde',
        message: "Chess.com non risponde all'app. Puoi incollare la partita (PGN).",
      });
      expect(chiamate).toHaveLength(1);
    }
  });

  it('404, senza rete, nome non valido', async () => {
    await expect(finto(() => risposta('{"code":0}', 404)).imp.cerca('chesscom', 'nessuno')).rejects.toMatchObject({
      tipo: 'non-trovato',
      message: 'Non trovo questo nome su Chess.com. Controlla come è scritto.',
    });
    const giu = finto(() => Promise.reject(new TypeError('x')), { online: () => false });
    await expect(giu.imp.cerca('chesscom', 'abc')).rejects.toMatchObject({ tipo: 'senza-rete' });
    for (const n of ['a', 'a b', '../x', 'x'.repeat(31)]) {
      const { imp, chiamate } = finto(sito);
      await expect(imp.cerca('chesscom', n)).rejects.toMatchObject({ tipo: 'nome-non-valido' });
      expect(chiamate).toHaveLength(0);
    }
  });

  it('non segue indirizzi fuori dal sito', async () => {
    const { imp, chiamate } = finto(() => risposta(JSON.stringify({ archives: ['https://altro.example/x'] })));
    expect((await imp.cerca('chesscom', 'abc')).partite).toEqual([]);
    expect(chiamate).toHaveLength(1);
  });
});

describe('Lichess', () => {
  it('legge NDJSON, nasconde le varianti', async () => {
    const { imp, chiamate } = finto(() => risposta(NDJSON));
    const p = await imp.cerca('lichess', 'utente_prova');
    expect(chiamate[0]!.url).toBe(
      'https://lichess.org/api/games/user/utente_prova?max=20&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence&clocks=true',
    );
    expect(chiamate[0]!.init.headers).toEqual({ Accept: 'application/x-ndjson' });
    expect(p.nascoste).toBe(1);
    expect(p.altre).toBeNull();
    expect(p.partite[0]).toMatchObject({ id: 'lichess:prova001', myColor: 'w', result: '1-0', timeControl: '600+5' });
    const lette = p.partite[0]!.mosse();
    expect(lette.clocksMs).toHaveLength(lette.moves.length);
    expect(lette.clocksMs![0]).toBe(600_000);
  });

  it('pagina piena: «Altre partite» parte dalla più vecchia meno un millisecondo', async () => {
    const riga = JSON.parse(NDJSON.split('\n')[0]!) as Record<string, unknown>;
    const piena = Array.from({ length: 20 }, (_, i) => JSON.stringify({ ...riga, id: `g${i}`, createdAt: 5000 - i })).join('\n');
    const { imp, chiamate } = finto(() => risposta(piena));
    const p = await imp.cerca('lichess', 'utente_prova');
    await imp.altre(p.altre!);
    expect(chiamate[1]!.url).toContain('&until=4980');
  });

  it('429: 60 secondi senza altre richieste, poi solo a richiesta', async () => {
    let ora = 0;
    let stato = 429;
    const { imp, chiamate } = finto(() => risposta('', stato), { adesso: () => ora });
    await expect(imp.cerca('lichess', 'abc')).rejects.toMatchObject({ tipo: 'troppe-richieste', attesaMs: 60_000 });
    ora = 59_000;
    await expect(imp.cerca('lichess', 'abc')).rejects.toMatchObject({ attesaMs: 1000 });
    expect(chiamate).toHaveLength(1);
    ora = 60_000;
    stato = 200;
    await expect(imp.cerca('lichess', 'abc')).resolves.toMatchObject({ partite: [] });
  });

  it('una richiesta alla volta, scadenza a 20 secondi e annullamento', async () => {
    vi.useFakeTimers();
    const chiamate: string[] = [];
    const appesa = creaImportatore({
      fetch: (u, init) => {
        chiamate.push(String(u));
        return new Promise((_ok, no) => init!.signal!.addEventListener('abort', () => no(new Error('abort'))));
      },
    });
    const annulla = new AbortController();
    const a = appesa.cerca('lichess', 'uno');
    const b = appesa.cerca('lichess', 'due', annulla.signal);
    const ra = expect(a).rejects.toMatchObject({ tipo: 'sito-non-risponde' });
    const rb = expect(b).rejects.toMatchObject({ tipo: 'annullata' });
    await vi.advanceTimersByTimeAsync(19_999);
    expect(chiamate).toHaveLength(1);
    annulla.abort();
    await vi.advanceTimersByTimeAsync(1);
    await ra;
    await rb;
    expect(chiamate).toHaveLength(1);
  });
});

describe('PGN', () => {
  it('più partite, commenti e varianti ignorati, nomi solo in memoria', async () => {
    const e = await importaPgn(PGN);
    expect(e.partite).toHaveLength(2);
    expect(e.partite[0]!.id).toMatch(/^pgn:[0-9a-f]{64}$/);
    expect(e.partite[0]!.myColor).toBeUndefined();
    expect(e.partite[0]!.url).toBeUndefined();
    const conVarianti = await importaPgn('1. e4 {bella (no) [x] 1-0} e5 (1... c5 2. Nf3) 2. Nf3!? $2 Nc6 ; fine\n*');
    expect(conVarianti.partite[0]!.mosse().moves).toEqual(['e2e4', 'e7e5', 'g1f3', 'b8c6']);
    expect(conVarianti.partite[0]).toMatchObject({ result: '*', troppoCorta: true });
  });

  it('divide anche partite senza intestazioni', () => {
    expect(dividiPgn('1. e4 e5 1-0 1. d4 d5 0-1')).toEqual(['1. e4 e5 1-0', '1. d4 d5 0-1']);
  });

  it('un commento dopo il risultato non diventa una partita né si fonde con la successiva', async () => {
    for (const nota of [' {nota}', ' ; fine', '\n; fine', '\n{nota\nsu due righe}']) {
      expect((await importaPgn(`1. e4 e5 1-0${nota}`)).partite).toHaveLength(1);
      const e = await importaPgn(`[White "a"]\n\n1. e4 e5 *${nota}\n\n[White "b"]\n[Result "0-1"]\n\n1. d4 0-1`);
      expect(e.partite.map((p) => p.nomi.w)).toEqual(['a', 'b']);
      expect(e.partite[1]!.result).toBe('0-1');
    }
    expect(dividiPgn('1. e4 1-0 {nota} 1. d4 0-1')).toHaveLength(2);
  });

  it('partita non finita e doppioni', async () => {
    const e = await importaPgn('[Result "*"]\n\n1. e4 *\n\n[Result "*"]\n\n1. e4 *\n');
    expect(e.partite).toHaveLength(1);
    expect(e.partite[0]!.result).toBe('*');
  });

  it('varianti nascoste, posizione iniziale scritta per esteso ammessa', async () => {
    const e = await importaPgn(
      '[Variant "Chess960"]\n\n1. e4 *\n\n[FEN "8/8/8/8/8/8/8/K6k w - - 0 1"]\n\n1. Kb2 *\n\n' +
        '[Variant "Standard"]\n[FEN "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"]\n\n1. e4 *\n',
    );
    expect(e.nascoste).toBe(2);
    expect(e.partite).toHaveLength(1);
    expect(testoNascoste(2)).toBe('2 partite con regole diverse non sono mostrate');
    expect(testoNascoste(0)).toBeNull();
  });

  it('testo rovinato: non si salva nulla', async () => {
    await expect(importaPgn('1. e4 e5 *\n\n[Event "x"]\n\n1. e4 boh *')).rejects.toMatchObject({
      message: 'Non riesco a leggere la partita 2.',
    });
    // Mossa illegale in mezzo a più partite: si scopre scegliendola, e non si salva nulla.
    const due = await importaPgn('1. e4 e5 *\n\n[Event "x"]\n\n1. e4 e4 *');
    const scritte: ImportedGame[] = [];
    const archivio = { leggi: async () => undefined, salva: async (g: ImportedGame) => void scritte.push(g) };
    await expect(salvaPartita(archivio, due.partite[1]!, 'w')).rejects.toMatchObject({
      tipo: 'pgn-illeggibile',
      message: 'Non riesco a leggere la partita 2.',
    });
    expect(scritte).toEqual([]);
    for (const t of ['', 'ciao come va', '1. e4 Re8']) {
      await expect(importaPgn(t)).rejects.toMatchObject({ tipo: 'pgn-illeggibile' });
    }
  });

  it('limiti: 1 MB e prime 50 partite', async () => {
    await expect(importaPgn('a'.repeat(1024 * 1024 + 1))).rejects.toMatchObject({ tipo: 'pgn-troppo-grande' });
    const tante = Array.from({ length: 52 }, (_, i) => `[UTCDate "2026.01.01"]\n[UTCTime "10:00:${String(i).padStart(2, '0')}"]\n\n1. e4 *`);
    const e = await importaPgn(tante.join('\n\n'));
    expect(e.partite).toHaveLength(50);
    expect(e.oltreLimite).toBe(2);
    expect(e.partite[1]!.playedAt).toBe('2026-01-01T10:00:01.000Z');
  });
});

describe('elenco leggero', () => {
  it('600 partite: nessuna rigiocata finché non se ne sceglie una', async () => {
    const mese = JSON.parse(MESE) as { games: Record<string, unknown>[] };
    const giochi = Array.from({ length: 600 }, (_, i) => ({
      ...mese.games[0],
      url: `https://www.chess.com/game/live/${i + 1}`,
    }));
    const carica = vi.spyOn(Chess.prototype, 'loadPgn');
    const muovi = vi.spyOn(Chess.prototype, 'move');
    const { imp } = finto((u) => risposta(u.endsWith('archives') ? elenco('2026/01') : JSON.stringify({ games: giochi })));
    const p = await imp.cerca('chesscom', 'utente_prova');
    expect(p.partite).toHaveLength(600);
    expect(carica).not.toHaveBeenCalled();
    expect(muovi).not.toHaveBeenCalled();
    expect(p.partite[0]!.mosse().moves).toHaveLength(p.partite[0]!.semimosse);
    expect(muovi).toHaveBeenCalledTimes(p.partite[0]!.semimosse);
    expect(carica).not.toHaveBeenCalled(); // al lettore di chess.js non va mai il testo intero
    vi.restoreAllMocks();
  });
});

describe('dati strani dai siti', () => {
  const chesscom = (giochi: unknown[]) =>
    finto((u) => risposta(u.endsWith('archives') ? elenco('2026/01') : JSON.stringify({ games: giochi }))).imp.cerca(
      'chesscom',
      'utente_prova',
    );
  const vera = () => (JSON.parse(MESE) as { games: Record<string, unknown>[] }).games[0]!;
  const riga = () => JSON.parse(NDJSON.split('\n')[0]!) as Record<string, unknown>;

  it('gli elementi che non sono oggetti si scartano e si contano', async () => {
    const c = await chesscom([null, 5, 'x', [], vera()]);
    expect([c.partite.length, c.illeggibili]).toEqual([1, 4]);
    const righe = ['null', '7', '[]', JSON.stringify(riga())].join('\n');
    const l = await finto(() => risposta(righe)).imp.cerca('lichess', 'utente_prova');
    expect([l.partite.length, l.illeggibili]).toEqual([1, 3]);
  });

  it('indirizzo ricostruito e campi limitati per tipo e lunghezza', async () => {
    const lungo = 'x'.repeat(200);
    const g = vera();
    const sporca = { ...g, time_class: lungo, time_control: { a: 1 }, white: { ...(g['white'] as object), rating: '900', result: lungo } };
    const c = await chesscom([{ ...sporca, url: 'https://chess.com/game/live/12' }]);
    expect(c.partite[0]!.url).toBe('https://www.chess.com/game/live/12');
    for (const k of ['speed', 'timeControl', 'ending']) expect(c.partite[0]).not.toHaveProperty(k);
    expect(c.partite[0]!.elo.w).toBeUndefined();
    for (const url of [
      'javascript:alert(1)//game/live/1',
      'https://altro.example/game/live/1',
      'https://www.chess.com/game/altro/1',
      `https://www.chess.com/game/live/${'1'.repeat(30)}`,
    ]) {
      expect((await chesscom([{ ...g, url }])).illeggibili).toBe(1);
    }
    const l = await finto(() =>
      risposta(JSON.stringify({ ...riga(), status: lungo, speed: 3, clock: { initial: lungo }, players: { white: { rating: 1e9 } } })),
    ).imp.cerca('lichess', 'utente_prova');
    for (const k of ['speed', 'timeControl', 'ending']) expect(l.partite[0]).not.toHaveProperty(k);
    expect(l.partite[0]!.elo).toEqual({});
  });
});

describe('errori del sito e annullamento', () => {
  it('5xx: sito non disponibile, non il messaggio di blocco', async () => {
    for (const stato of [500, 503]) {
      await expect(finto(() => risposta('', stato)).imp.cerca('chesscom', 'abc')).rejects.toMatchObject({
        tipo: 'sito-non-disponibile',
        message: 'Chess.com non è disponibile in questo momento. Riprova più tardi.',
      });
    }
  });

  it('annullare con la richiesta in corso la interrompe', async () => {
    let segnale: AbortSignal | undefined;
    const imp = creaImportatore({
      fetch: (_u, init) => {
        segnale = init!.signal!;
        return new Promise((_ok, no) => segnale!.addEventListener('abort', () => no(new DOMException('', 'AbortError'))));
      },
    });
    const annulla = new AbortController();
    const esito = expect(imp.cerca('chesscom', 'abc', annulla.signal)).rejects.toMatchObject({ tipo: 'annullata' });
    await vi.waitFor(() => expect(segnale).toBeDefined());
    annulla.abort();
    await esito;
    expect(segnale!.aborted).toBe(true);
  });
});

describe('salvataggio', () => {
  it('senza nomi dei giocatori e senza doppioni', async () => {
    const [p] = (await importaPgn(PGN)).partite;
    const m = new Map<string, ImportedGame>();
    const archivio = { leggi: async (id: string) => m.get(id), salva: async (g: ImportedGame) => void m.set(g.id, g) };
    const prima = await salvaPartita(archivio, p!, 'b', '2026-12-28T00:00:00.000Z');
    expect(JSON.stringify(prima)).not.toMatch(/Utente_Prova|avversario|nomi/);
    expect(prima).toMatchObject({ myColor: 'b', deleted: false });
    expect(await salvaPartita(archivio, p!, 'w')).toBe(prima);
    expect(daSalvare({ ...p!, elo: { w: 900, b: 950 } }, 'b', 'ora')).toMatchObject({ myElo: 950, oppElo: 900 });
  });
});

describe('salvataggio dai siti', () => {
  it('Chess.com e Lichess: mosse lette ora, nessun nome salvato', async () => {
    const siti = {
      chesscom: finto((u) => risposta(u.endsWith('archives') ? elenco('2026/02') : MESE)),
      lichess: finto(() => risposta(NDJSON)),
    };
    for (const sito of ['chesscom', 'lichess'] as const) {
      const p = (await siti[sito].imp.cerca(sito, 'utente_prova')).partite[0]!;
      const nomi = Object.values(p.nomi);
      expect(nomi.length).toBeGreaterThan(0);
      let salvata: ImportedGame | undefined;
      await salvaPartita({ leggi: async () => undefined, salva: async (g) => void (salvata = g) }, p, 'w');
      expect(salvata!.moves).toHaveLength(p.semimosse);
      const testo = JSON.stringify(salvata);
      for (const n of nomi) expect(testo.toLowerCase()).not.toContain(n!.toLowerCase());
      for (const k of ['nomi', 'semimosse', 'troppoCorta']) expect(salvata).not.toHaveProperty(k);
    }
  });
});

describe('PGN ostile', () => {
  const MEGA = 1_000_000;
  // Prima: tempo quadratico (circa 4 s già con 100.000 caratteri). Ora un passaggio solo.
  it.each([
    ['parentesi annidate', `1. e4 ${'('.repeat(MEGA / 2)}${')'.repeat(MEGA / 2)} *`],
    ['una serie di cifre', `1. e4 ${'1'.repeat(MEGA)} *`],
    ['cifre e spazi', `1. e4 ${'1'.repeat(MEGA / 2)}${' '.repeat(MEGA / 2)}x *`],
    ['graffe mai chiuse', `1. e4 ${'{'.repeat(MEGA)} *`],
    ['segni di valutazione', `1. e4 ${'!'.repeat(MEGA)}x *`],
  ])('%s: risponde subito', async (_nome, testo) => {
    const da = performance.now();
    await importaPgn(testo).catch(() => undefined);
    expect(performance.now() - da).toBeLessThan(3000);
  }, 20_000);

  it('varianti e commenti non chiusi, o partite senza fine: illeggibile', async () => {
    for (const testo of ['1. e4 (1. d4 *', '1. e4 ) *', '1. e4 {mai chiuso *', `${'Nf3 Nf6 Ng1 Ng8 '.repeat(400)}*`]) {
      await expect(importaPgn(testo)).rejects.toMatchObject({ tipo: 'pgn-illeggibile' });
    }
  });
});
