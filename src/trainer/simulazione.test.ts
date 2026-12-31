// SPEC_MEMORIA 9 e 10: un utente simulato (oblio casuale a seme fisso) sul repertorio vero di livello 2 e sull'albero unico delle tre
// proposte «Per cominciare», con il tetto di tempo. I tempi per passo sono IPOTESI: servono a confrontare, non a promettere minuti.
// `SIMULAZIONE=1` esegue anche la griglia lunga (30, 90, 180 giorni; tetto 5, 10, 20; oblio normale e forte) e stampa la tabella.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import type { Card, RepertoireTree, Review } from '../core/model/types';
import { lineaImparata, lineeDi, localDay } from '../core/srs';
import { idSenzaFascia, unisciAlberi } from '../core/repertoire';
import { applicaUci } from '../core/chess';
import type { Storage } from '../storage';
import { casuale } from './indice';
import { creaSessione, indicizza, preparaPiano } from './index';

const ALBERI = (JSON.parse(gunzipSync(readFileSync(resolve(__dirname, '../../public/data/rep/2.json.gz'))).toString()) as { trees: RepertoireTree[] }).trees;
const scelti = ['w2-three-knights-opening', 'b2-king-s-pawn-game-e2e4', 'b2-queen-s-pawn-game-d2d4'].map((x) => ALBERI.find((t) => t.id === x)!);
// Il trainer riceve ancora il tipo di una fascia (cambia in U8): qui gli basta la forma comune; `lineeDi` riconosce l'albero unico.
const UNICI = ['w-italian-game', 'b-king-s-pawn-game-e2e4', 'b-queen-s-pawn-game-d2d4'].map((id) => unisciAlberi(
  [1, 2, 3, 4, 5].flatMap((l) => (JSON.parse(gunzipSync(readFileSync(resolve(__dirname, `../../public/data/rep/${l}.json.gz`))).toString()) as { trees: RepertoireTree[] }).trees)
    .filter((t) => idSenzaFascia(t.id) === id),
) as unknown as RepertoireTree);
const TEMPI = { presentazione: 20, prova: 6, richiamo: 6, passaggio: 3, ripasso: 8, saputa: 6, finale: 6, errore: 25 } as const;
const LUNGA = !!process.env['SIMULAZIONE'];
/**
 * Variante dell'utente simulato, per confronto: con `PAVIMENTO=1` la stabilità usata per decidere se ricorda non scende sotto
 * un giorno. Senza, dopo più errori il pianificatore prevede un ricordo del 7% il giorno dopo e la simulazione lo prende per vero.
 */
const PAVIMENTO = Number(process.env['PAVIMENTO'] ?? 0);
const FUSO = 'Europe/Rome';
const SBAGLIATE = ['a2a3', 'h2h3', 'a7a6', 'h7h6', 'a2a4', 'h7h5', 'b1a3', 'b8a6'];

const legale = (fen: string, u: string): boolean => { try { applicaUci(fen, u); return true; } catch { return false; } };

/** Solo ciò che il trainer usa, in memoria: con IndexedDB finta la griglia lunga durerebbe troppo. */
function memoria() {
  const schede = new Map<string, Card>();
  const tutti: Review[] = [];
  const perScheda = new Map<string, Review[]>();
  const storage = {
    cards: { get: async (id: string) => schede.get(id), list: async () => [...schede.values()], put: async (c: Card) => { schede.set(c.id, c); } },
    reviews: { list: async (f?: { cardId?: string }) => (f?.cardId ? perScheda.get(f.cardId) ?? [] : tutti) },
    recordReview: async (c: Card, r: Omit<Review, 'id'>) => {
      schede.set(c.id, c);
      const x = { ...r, id: String(tutti.length) } as Review;
      tutti.push(x);
      const v = perScheda.get(x.cardId);
      if (v) v.push(x);
      else perScheda.set(x.cardId, [x]);
    },
  };
  return { storage: storage as unknown as Storage, schede, tutti };
}

const giornoDi = (t: number | Date): number => Date.parse(`${localDay(t, FUSO)}T00:00:00Z`) / 86_400_000;
const media = (a: number[]) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);

/** `abilita` = esponente sulla probabilità di ricordare prevista dal pianificatore (1 = come previsto). */
async function simula(
  ripassi: 'linea' | 'posizione', abilita: number, minutes: number,
  alberi: readonly RepertoireTree[], giorni: number, dopo?: (giorno: number, studiate: ReadonlySet<string>) => void,
) {
  const rnd = casuale(12345);
  let adesso = new Date('2026-03-10T18:00:00Z');
  const now = () => adesso;
  const { storage, schede, tutti } = memoria();
  const indice = indicizza(alberi);
  const linee = lineeDi(alberi, (id) => indice.get(id)?.uci);
  const minuti: number[] = [], coda: number[] = [], soloRipassi: boolean[] = [];
  /** Ripassi fatti: giorno e se entro 3 giorni dalla scadenza. */
  const fatti: { giorno: number; puntuale: boolean }[] = [];
  /** A ogni traguardo, le schede in ritardo di oltre 3 giorni e mai fatte. */
  const misure = new Map<number, ReturnType<typeof misura>>();
  /** Per albero, la linea aperta. */
  const aperta = new Map<string, string>();
  const studiate = new Set<string>();

  function misura(g: number) {
    const arretrate = [...schede.values()].filter((c) => giornoDi(adesso) - giornoDi(Date.parse(c.due)) > 3).length;
    const f = fatti.filter((x) => x.giorno < g);
    const mese = coda.slice(Math.max(0, g - 30), g), meta = mese.length >> 1;
    return {
      minutiMedi: +media(minuti.slice(0, g)).toFixed(1), minutiMax: +Math.max(...minuti.slice(0, g)).toFixed(1),
      /** Coda media (scadute a inizio giornata): prima e seconda metà dell'ultimo mese. */
      codaPrima: +media(mese.slice(0, meta)).toFixed(1), codaDopo: +media(mese.slice(meta)).toFixed(1), codaMax: Math.max(...coda.slice(0, g)),
      entro3: +(100 * f.filter((x) => x.puntuale).length / Math.max(1, f.length + arretrate)).toFixed(1),
      posizioni: schede.size, soloRipassi: soloRipassi.slice(0, g).filter(Boolean).length,
    };
  }

  for (let giorno = 0; giorno < giorni; giorno++) {
    adesso = new Date(Date.parse('2026-03-10T18:00:00Z') + giorno * 86_400_000);
    const oggi = await preparaPiano({ storage, alberi, now: adesso, timeZone: FUSO, minutes });
    coda.push(oggi.piano.reviews.length + oggi.piano.overflowReviews.length);
    soloRipassi.push(oggi.piano.soloRipassi === true);
    const s = creaSessione({ storage, alberi, oggi, modo: 'piano', ripassi, dati: { posizione: async () => null, confutazioni: async () => null }, motore: null, timeZone: FUSO, now, seme: giorno + 1 });
    let secondi = 0, passi = 0;
    const visti = new Set<string>();
    for (let st = s.stato(); st.fase !== 'fine'; st = s.stato()) {
      expect(++passi, `giorno ${giorno}: giro infinito`).toBeLessThan(2000);
      if (st.fase !== 'domanda') {
        secondi += st.fase === 'presentazione' ? TEMPI.presentazione : st.fase === 'giusta' ? 0 : TEMPI.errore;
        s.avanti();
        continue;
      }
      const { passo } = st;
      secondi += TEMPI[passo.momento];
      const card = schede.get(passo.cardId);
      let p: number;
      if (passo.momento === 'prova') p = 0.95;
      else if (!card) p = passo.momento === 'finale' ? 0.85 : 0.7;
      else {
        const t = Math.max(0, adesso.getTime() - Date.parse(card.last_review!)) / 86_400_000;
        p = Math.pow(1 + (19 / 81) * (t / Math.max(PAVIMENTO, card.stability)), -0.5 * abilita);
        if (t < 0.02) p = 0.9;
      }
      if (passo.momento === 'ripasso' && card && !visti.has(card.id)) {
        visti.add(card.id);
        fatti.push({ giorno, puntuale: giornoDi(adesso) - giornoDi(Date.parse(card.due)) <= 3 });
      }
      if (passo.momento === 'finale') {
        const linea = passo.lineaId!;
        const albero = passo.alberoId;
        const prima = aperta.get(albero);
        if (prima && prima !== linea) {
          expect(linee.find((l) => l.id === prima)!.posizioni.every((x) => studiate.has(x.cardId)), `giorno ${giorno}: ${prima} lasciata a metà`).toBe(true);
        }
        aperta.set(albero, linea);
        studiate.add(passo.cardId);
      }
      const giusta = rnd() < p;
      adesso = new Date(adesso.getTime() + TEMPI[passo.momento] * 1000);
      const sbagliata = SBAGLIATE.find((u) => u !== indice.get(passo.cardId)!.uci && legale(passo.fen, u)) ?? indice.get(passo.cardId)!.uci;
      await s.rispondi(giusta ? indice.get(passo.cardId)!.uci : sbagliata);
    }
    minuti.push(secondi / 60);
    dopo?.(giorno + 1, studiate);
    if ([30, 90, 180, giorni].includes(giorno + 1)) misure.set(giorno + 1, misura(giorno + 1));
  }
  const ultime = new Map(tutti.map((r) => [r.cardId, r.rating]));
  const inErrore = new Set([...ultime].filter(([, r]) => r === 1).map(([id]) => id));
  const conScheda = new Set(schede.keys());
  return {
    ...misure.get(giorni)!, misure,
    totale: indice.size,
    lineeImparate: `${linee.filter((l) => lineaImparata(l, conScheda, inErrore)).length}/${linee.length}`,
    complete: linee.filter((l) => l.posizioni.every((p) => conScheda.has(p.cardId))).length / linee.length,
  };
}

describe('30 giorni di un utente simulato sul livello 2', () => {
  it.each([
    // Ultimo valore: la parte minima del repertorio studiata in 30 giorni. Con poco tempo o molto oblio si va più piano: il tetto vale.
    ['linea', 1, 10, 0.9], ['posizione', 1, 10, 0.9], ['linea', 2.5, 10, 0.65], ['linea', 1, 5, 0.5], ['linea', 1, 20, 0.9],
  ] as const)('ripassi «%s», oblio %s, tetto %s minuti', { timeout: 60_000 }, async (ripassi, abilita, tetto, coperte) => {
    const r = await simula(ripassi, abilita, tetto, scelti, 30);
    if (LUNGA) process.stdout.write(`livello2 ${ripassi} oblio=${abilita} tetto=${tetto} ${JSON.stringify({ ...r, misure: undefined })}\n`);
    expect(r.minutiMax).toBeLessThanOrEqual(tetto * 1.75);
    expect(r.entro3).toBeGreaterThanOrEqual(80);
    expect(r.posizioni / r.totale).toBeGreaterThanOrEqual(coperte);
  });
});

describe('albero unico: Italiana, 1...e5 e 1...d5', () => {
  const linee = lineeDi(UNICI);
  /** Per posizione, il primo giro in cui la si studia. */
  const giroDi = new Map<string, number>();
  for (const l of linee) for (const p of l.posizioni) giroDi.set(p.cardId, Math.min(l.giro, giroDi.get(p.cardId) ?? 5));

  it('le posizioni per giro sono quelle di SPEC_UNICA 1.6', () => {
    expect([1, 2, 3, 4, 5].map((g) => [...giroDi.values()].filter((x) => x <= g).length)).toEqual([34, 63, 145, 326, 640]);
  });

  const unGiroDopoLAltro = (giorno: number, studiate: ReadonlySet<string>) => {
    const massimo = Math.max(0, ...[...studiate].map((id) => giroDi.get(id)!));
    // Nessuna posizione di un giro finché ne manca una dei giri precedenti.
    for (const [id, g] of giroDi) if (g < massimo) expect(studiate.has(id), `giorno ${giorno}: giro ${massimo} aperto, manca ${id} del giro ${g}`).toBe(true);
  };

  it('tetto di 10 minuti per 30 giorni: tempo, coda e puntualità nei limiti', { timeout: 60_000 }, async () => {
    const r = await simula('linea', 1, 10, UNICI, 30, unGiroDopoLAltro);
    expect(r.minutiMedi).toBeLessThanOrEqual(11);
    expect(r.minutiMax).toBeLessThanOrEqual(16);
    expect(r.entro3).toBeGreaterThanOrEqual(80);
    expect(r.posizioni).toBeGreaterThanOrEqual(63); // i primi due giri
  });

  it.runIf(LUNGA).each([[5, 1], [10, 1], [20, 1], [5, 2.5], [10, 2.5], [20, 2.5]] as const)('griglia lunga: tetto %s, oblio %s', { timeout: 600_000 }, async (tetto, abilita) => {
    const r = await simula('linea', abilita, tetto, UNICI, 180, unGiroDopoLAltro);
    for (const [g, m] of r.misure) process.stdout.write(`GRIGLIA tetto=${tetto} oblio=${abilita} giorni=${g} ${JSON.stringify(m)}\n`);
    // Obiettivi di SPEC_MEMORIA 10 (tetto 10), con l'oblio normale e forte. Negli altri tetti la tabella è solo informativa.
    if (tetto !== 10) return;
    for (const [g, m] of r.misure) {
      expect(m.minutiMedi).toBeLessThanOrEqual(11);
      expect(m.minutiMax).toBeLessThanOrEqual(16);
      expect(m.entro3).toBeGreaterThanOrEqual(80);
      // Nel primo mese la coda sale per forza: si parte da zero schede. Poi è piatta, a meno di una o due schede di oscillazione.
      if (g >= 90) expect(m.codaDopo).toBeLessThanOrEqual(m.codaPrima + (abilita === 1 ? 0 : 1.5));
    }
  });
});
