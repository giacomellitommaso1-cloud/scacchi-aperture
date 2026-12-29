// «La so già» (SPEC_UNICA 1.5): una linea si gioca dalla mossa 1 senza spiegazioni né aiuti. Le posizioni nuove giuste
// prendono la scheda senza consumare le nuove di oggi; al primo errore la linea si ferma e si torna a «Impara» da lì.
// Poi si propone la linea seguente, finché si vuole. Logica senza interfaccia.
import { applicaUci, arroccoUciStandard } from '../core/chess';
import { datiLinee, lineeDi, scegliLinea } from '../core/srs/linee';
import type { AlberoLinee, Linea, PosizioneLinea } from '../core/srs/linee';
import type { Storage } from '../storage';
import { fenDopo, indicizza, percorso } from './indice';
import type { TappaPiano } from './piano';
import { postoLibero, registraSaputa } from './saputa';
import type { EsitoProva } from './partenza';

export interface DomandaLaSo {
  cardId: string;
  lineaId: string;
  alberoId: string;
  fen: string;
  /** Le mosse dall'inizio della partita fino a questa posizione. */
  mosse: string[];
  uci: string;
}

export interface LaSoGia {
  /** `null` = la linea in corso è finita (tutta saputa, o ferma a un errore), o non ce ne sono altre. */
  domanda(): DomandaLaSo | null;
  /** `null` = la risposta è ignorata: nessuna domanda, o la precedente non è ancora salvata. */
  rispondi(uci: string, o?: { ms?: number }): Promise<EsitoProva | null>;
  /** Dopo un errore: ciò che resta della linea, da quella posizione, per «Impara» (`pianoImpara`). Altrimenti `null`. */
  daImparare(): TappaPiano | null;
  /** Passa alla linea seguente; falso se non ce ne sono altre. */
  prossima(): boolean;
  /** Mosse sapute in questa sessione. */
  sapute(): number;
}

export async function creaLaSoGia(o: {
  storage: Storage; alberi: readonly AlberoLinee[]; timeZone: string; now?: () => Date;
}): Promise<LaSoGia> {
  const now = o.now ?? (() => new Date());
  const indice = indicizza(o.alberi);
  const linee = lineeDi(o.alberi, (id) => indice.get(id)?.uci);
  const [schede, ripassi] = await Promise.all([o.storage.cards.list(), o.storage.reviews.list()]);
  // Anche una scheda con un'altra mossa conta: non si chiede e non si sovrascrive.
  const studiate = new Set(schede.filter((c) => indice.has(c.id)).map((c) => c.id));
  const ultima = new Map(ripassi.map((r) => [r.cardId, Date.parse(r.ts)]));
  /** Posizioni sbagliate in questa sessione: le linee che ci passano non si ripropongono. */
  const sbagliate = new Set<string>();
  let posto = await postoLibero(o.storage, now(), o.timeZone);
  let sapute = 0;
  let occupata = false;
  let linea: Linea<AlberoLinee> | undefined;
  let daChiedere: PosizioneLinea[] = [];
  let errore: PosizioneLinea | undefined;

  const scegli = (): boolean => {
    const possibili = linee.filter((l) => !l.posizioni.some((p) => sbagliate.has(p.cardId)));
    linea = scegliLinea(possibili, studiate, (id) => ultima.get(id) ?? 0, datiLinee(possibili));
    daChiedere = linea?.posizioni.filter((p) => !studiate.has(p.cardId)) ?? [];
    errore = undefined;
    return linea !== undefined;
  };
  scegli();

  const domanda = (): DomandaLaSo | null => {
    const p = daChiedere[0];
    if (!linea || !p || errore) return null;
    const mosse = percorso(linea.albero, p.nodo);
    return { cardId: p.cardId, lineaId: linea.id, alberoId: linea.albero.id, fen: fenDopo(mosse), mosse, uci: p.uci };
  };

  return {
    domanda,
    async rispondi(mossa, opz = {}) {
      const d = domanda();
      if (!d || occupata) return null;
      occupata = true;
      try {
        let uci: string;
        try {
          uci = arroccoUciStandard(d.fen, mossa);
          applicaUci(d.fen, uci);
        } catch {
          return 'illegale';
        }
        if (uci !== arroccoUciStandard(d.fen, d.uci)) {
          errore = daChiedere[0];
          sbagliate.add(d.cardId);
          return 'sbagliata';
        }
        const t = now();
        await registraSaputa(o.storage, { cardId: d.cardId, attesa: d.uci, risposta: uci, t, posto, timeZone: o.timeZone, ms: opz.ms });
        studiate.add(d.cardId);
        ultima.set(d.cardId, t.getTime());
        daChiedere.shift();
        sapute++;
        return 'giusta';
      } finally {
        occupata = false;
      }
    },
    daImparare() {
      if (!linea || !errore) return null;
      return {
        lineaId: linea.id, alberoId: linea.albero.id, cardIds: daChiedere.map((p) => p.cardId),
        da: errore.mossa, a: daChiedere[daChiedere.length - 1]!.mossa,
      };
    },
    prossima() {
      // Saltare una linea non finita: non si ripropone in questa sessione.
      if (daChiedere[0]) sbagliate.add(daChiedere[0].cardId);
      posto++;
      return scegli();
    },
    sapute: () => sapute,
  };
}
