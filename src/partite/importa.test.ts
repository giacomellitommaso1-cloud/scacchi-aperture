import { readFileSync } from 'node:fs';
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
    expect(vecchia!.moves.slice(0, 3)).toEqual(['e2e4', 'e7e5', 'g1f3']);
    expect(vecchia!.clocksMs).toHaveLength(vecchia!.moves.length);
    expect(vecchia!.clocksMs![0]).toBe(599_900);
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
    expect(p.partite[0]!.clocksMs).toHaveLength(p.partite[0]!.moves.length);
    expect(p.partite[0]!.clocksMs![0]).toBe(600_000);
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
    expect(conVarianti.partite[0]!.moves).toEqual(['e2e4', 'e7e5', 'g1f3', 'b8c6']);
    expect(conVarianti.partite[0]).toMatchObject({ result: '*', troppoCorta: true });
  });

  it('divide anche partite senza intestazioni', () => {
    expect(dividiPgn('1. e4 e5 1-0 1. d4 d5 0-1')).toEqual(['1. e4 e5 1-0', '1. d4 d5 0-1']);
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
    await expect(importaPgn('1. e4 e5 *\n\n[Event "x"]\n\n1. e4 e4 *')).rejects.toMatchObject({
      message: 'Non riesco a leggere la partita 2.',
    });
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
