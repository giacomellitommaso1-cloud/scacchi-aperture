// Allenamento (V1-043): indirizzo, caricamento del repertorio e del piano, date e frasi di servizio.
// Nessun testo scacchistico: mosse, nomi e valutazioni arrivano dai dati e da `trainer`.
import { ANALISI_NON_DISPONIBILE } from '../core/explain';
import type { AlberoUnito } from '../core/model/types';
import { lineeDi, localDay, scadenza, startOfLocalDay } from '../core/srs';
import { riservaPuzzle, secondiPuzzle } from '../core/srs/programma-oggi';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { linguaAttiva, testo, type ChiaveTesto } from '../testi';
import { descriviSan, etichettaMosse, type Notazione } from '../ui/notazione';
import { indicizza, nomiLinee, preparaPiano, type NomeLinea, type Indice, type Modo, type OggiPreparato, type PrincipioCalcolato } from '../trainer';
import { AVVISI, leggiScelti, nomeAlbero, studio, type Scelto } from './repertorio-dati';

export interface Parametri {
  /** Id del repertorio salvato; assente = tutti quelli scelti. */
  repertorio?: string;
  /** Assente = prima si sceglie nel riquadro iniziale. */
  modo?: Modo;
  /** Una sola posizione (id della scheda): «Allena questa» delle Statistiche. */
  scheda?: string;
  /** A piano finito si continua con altri 5 minuti (da Oggi). */
  ancora?: boolean;
}

const MODI: readonly string[] = ['impara', 'ripassa', 'piano'];

export function leggiParametri(hash: string): Parametri & { seme?: number; fuori?: boolean } {
  const q = new URLSearchParams(hash.split('?')[1] ?? '');
  const repertorio = q.get('repertorio') ?? undefined;
  const modo = q.get('modo');
  const seme = Number(q.get('seme') ?? NaN);
  const scheda = q.get('scheda');
  return {
    ...(scheda ? { scheda } : {}),
    ...(q.get('ancora') === '1' ? { ancora: true } : {}),
    ...(repertorio ? { repertorio } : {}),
    ...(modo && MODI.includes(modo) ? { modo: modo as Modo } : {}),
    // Solo per le prove: seme delle mosse dell'avversario e uscita forzata dal repertorio.
    ...(import.meta.env.VITE_DEV_PAGES === '1' && Number.isFinite(seme) ? { seme } : {}),
    ...(import.meta.env.VITE_DEV_PAGES === '1' && q.get('fuori') === 'sempre' ? { fuori: true } : {}),
  };
}

export const hashAllenamento = (p: Parametri): string => {
  const q = new URLSearchParams();
  if (p.repertorio) q.set('repertorio', p.repertorio);
  if (p.modo) q.set('modo', p.modo);
  if (p.scheda) q.set('scheda', p.scheda);
  if (p.ancora) q.set('ancora', '1');
  const s = q.toString();
  return s ? `#/allenamento?${s}` : '#/allenamento';
};

export interface Pronto {
  stato: 'pronto';
  storage: Storage;
  /** Quando si è fatto il piano: i voti dati dopo da un'altra scheda del browser non si ripetono. */
  dal?: Date;
  alberi: AlberoUnito[];
  indice: Indice;
  oggi: OggiPreparato;
  /** Nome di ogni albero (italiano, con l'originale se diverso). */
  nomi: Map<string, { nome: string; originale?: string }>;
  /** Nome di ogni linea (SPEC_MEMORIA 7): il più specifico lungo il percorso, dai dati. */
  linee?: Map<string, NomeLinea>;
  /** Nome italiano delle famiglie che i dati ne hanno uno: per la barra. */
  famiglie: Map<string, string>;
  /** Posizioni già fatte oggi (prima di questa sessione) e non da rifare: chi riprende viene avvisato. */
  giaOggi: number;
  /** Posizioni che non si allenano per le mosse cambiate: lo si dice. */
  avviso?: string;
}
export type Caricato = Pronto | { stato: 'senza-repertorio' | 'repertorio-assente' | 'senza-linee' | 'posizione-assente' };

/** Le impostazioni che decidono il piano del giorno: i minuti sono il tetto, le nuove un massimo (SPEC_MEMORIA 10). */
export interface Limiti { nuoveAlGiorno: number; ripassiAlGiorno: number; minuti: number }

export const fusoOrario = (): string => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

export async function carica(
  p: Parametri, storage: Storage, dati: Dati, limiti: Limiti,
): Promise<Caricato> {
  const dal = new Date();
  const scelti: Scelto[] = await leggiScelti(storage, dati);
  if (scelti.length === 0) return { stato: 'senza-repertorio' };
  const miei = p.repertorio ? scelti.filter((s) => s.record.id === p.repertorio) : scelti;
  if (miei.length === 0) return { stato: 'repertorio-assente' };
  // File delle linee illeggibili: rispondere con le mosse consigliate al posto di quelle scelte farebbe ripartire le schede.
  if (miei.some((s) => s.motivo === 'dati')) throw new Error(AVVISI.dati);
  const { alberi, avviso } = studio(scelti, miei);
  if (alberi.length === 0) return { stato: 'senza-linee' };
  const aperture = await dati.aperture().catch(() => []);
  const indice = indicizza(alberi);
  if (p.scheda && !indice.has(p.scheda)) return { stato: 'posizione-assente' };
  // Stessa riserva per i puzzle che fa Oggi, così i minuti coincidono (SPEC_HUB 2.3); non per «Ancora» e per la posizione sola.
  const riservaSecondi = p.scheda || p.ancora ? 0 : riservaPuzzle(limiti.minuti, secondiPuzzle(await storage.puzzleAttempts.list()));
  const preparato = await preparaPiano({
    storage, alberi, now: new Date(), timeZone: fusoOrario(), dailyNew: limiti.nuoveAlGiorno, dailyReviews: limiti.ripassiAlGiorno, minutes: limiti.minuti, riservaSecondi,
  });
  // Una posizione sola: stessa sessione, con la coda fatta solo di lei.
  const oggi: OggiPreparato = p.scheda
    ? { ...preparato, piano: { reviews: [p.scheda], news: [], overflowReviews: [], overflowNews: [] }, daRiproporre: { ripassi: [], nuove: [] } }
    : preparato;
  const adesso = new Date();
  const daRifare = new Set([...preparato.daRiproporre.ripassi, ...preparato.daRiproporre.nuove]);
  const fatte = p.scheda ? [] : await storage.reviews.list({ since: startOfLocalDay(adesso, fusoOrario()).toISOString() });
  const giaOggi = new Set(fatte.map((r) => r.cardId).filter((id) => indice.has(id) && !daRifare.has(id))).size;
  return {
    stato: 'pronto', storage, alberi, indice, oggi, giaOggi, dal,
    nomi: new Map(alberi.map((a) => [a.id, nomeAlbero(a, aperture)])),
    linee: nomiLinee(lineeDi(alberi, (id) => indice.get(id)?.uci), aperture),
    famiglie: new Map(aperture.flatMap((a) => (a.nameIt && a.name === a.family ? [[a.family, a.nameIt] as const] : []))),
    ...(avviso ? { avviso } : {}),
  };
}

export interface NomeInBarra {
  titolo: string;
  /** Il titolo è il nome originale inglese. */
  inglese: boolean;
  /** Sotto il titolo, su una riga: la variante, in inglese com'è nei dati. */
  variante?: string;
  /** Il nome per intero (con l'originale se diverso): nel foglio della spiegazione. */
  intero: string;
}

/**
 * La regola della barra: se i dati hanno il nome italiano della linea, è il titolo. Altrimenti il nome originale si divide al
 * primo «: »: sopra la famiglia (in italiano se i dati lo hanno), sotto la variante com'è. Nulla si traduce né si riscrive.
 */
export function nomeInBarra(n: Pick<NomeLinea, 'nome' | 'originale'>, famiglie: ReadonlyMap<string, string>): NomeInBarra {
  const it = linguaAttiva.value !== 'en';
  const originale = n.originale ?? n.nome;
  if (it && n.originale) return { titolo: n.nome, inglese: false, intero: `${n.nome} (${n.originale})` };
  const taglio = originale.indexOf(': ');
  const famiglia = taglio < 0 ? originale : originale.slice(0, taglio);
  const italiana = it ? famiglie.get(famiglia) : undefined;
  const titolo = italiana ?? famiglia;
  return {
    titolo,
    inglese: it && (!italiana || italiana === famiglia),
    ...(taglio < 0 ? {} : { variante: originale.slice(taglio + 2) }),
    intero: italiana && italiana !== famiglia ? `${italiana} (${originale})` : originale,
  };
}

/** Quante posizioni ha in coda una sessione di quel modo (le sbagliate di oggi comprese). */
export function quante(o: OggiPreparato): { ripassi: number; nuove: number } {
  return { ripassi: o.piano.reviews.length + o.daRiproporre.ripassi.length, nuove: o.piano.news.length + o.daRiproporre.nuove.length };
}

/** «oggi», «domani» o la data del primo ripasso in calendario; `null` = nessuna scheda studiata. */
export async function prossimoRipasso(storage: Storage, indice: Indice, adesso = new Date()): Promise<string | null> {
  // Una scheda con la mossa attesa cambiata riparte da nuova (come in `preparaPiano`): la sua data non vale più.
  const schede = (await storage.cards.list()).filter((c) => !c.suspended && indice.get(c.id)?.uci === c.uci);
  const quando = Math.min(...schede.map((c) => scadenza(c, adesso)).filter(Number.isFinite));
  if (!Number.isFinite(quando)) return null;
  const fuso = fusoOrario();
  if (localDay(quando, fuso) <= localDay(adesso, fuso)) return testo('all.quandoOggi');
  if (localDay(quando, fuso) === localDay(adesso.getTime() + 86_400_000, fuso)) return testo('all.quandoDomani');
  return new Date(quando).toLocaleDateString(linguaAttiva.value === 'en' ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'long' });
}

/** Una mossa detta in una frase dell'interfaccia: in inglese la notazione dei dati, mai parole italiane a metà frase. */
export const dettaMossa = (san: string): string => (linguaAttiva.value === 'en' ? san : descriviSan(san));
export const dettaLinea = (sans: readonly string[], notazione: Notazione): string =>
  (linguaAttiva.value === 'en' ? sans.join(' ') : etichettaMosse(sans, notazione));

/** I messaggi di dati mancanti arrivano in italiano da `core` e `data`: in inglese si dice «analisi non disponibile». */
export const fraseDati = (t: string): string =>
  (linguaAttiva.value === 'en' || t === ANALISI_NON_DISPONIBILE ? testo('stato.analisiMancante') : t);

const elencoCase = (c: readonly string[]): string => (c.length ? c.join(', ') : testo('all.pr.nessuno'));

/** Il risultato del controllo di un principio, come semplice conteggio: nessun giudizio. */
export function valorePrincipio(p: PrincipioCalcolato): string {
  switch (p.check) {
    case 'sviluppo': return testo('all.pr.sviluppo', { fatti: p.sviluppati });
    case 'centro': return testo('all.pr.centro', { case: elencoCase(p.pedoni), attacchi: p.attacchi });
    case 'sicurezzaRe': {
      if (p.haArroccato) return testo('all.pr.arroccato');
      const diritti = testo(p.dirittoCorto && p.dirittoLungo ? 'all.pr.entrambi'
        : p.dirittoCorto ? 'all.pr.corto' : p.dirittoLungo ? 'all.pr.lungo' : 'all.pr.nessuno');
      return testo(p.suCasaIniziale ? 'all.pr.reIniziale' : 'all.pr.reSpostato', { diritti });
    }
    case 'stessoPezzo': return p.occorrenze.length
      ? testo('all.pr.ripetuti', { elenco: p.occorrenze.map((o) => `${o.da}-${o.a}`).join(', ') })
      : testo('all.pr.nessunRipetuto');
    case 'donnaPresto': return testo(p.presto ? 'all.pr.donnaPresto' : 'all.pr.donnaNo');
    case 'pezziIndifesi': return p.case === null ? testo('all.pr.indifesiIgnoti') : testo('all.pr.indifesi', { case: elencoCase(p.case) });
    case 'torriCollegate': return testo(p.collegate ? 'all.pr.torriSi' : 'all.pr.torriNo');
  }
}

const VALUTAZIONI = {
  equilibrio: 'all.val.equilibrio',
  'leggero-vantaggio': 'all.val.leggero',
  'vantaggio-chiaro': 'all.val.chiaro',
  'vantaggio-decisivo': 'all.val.decisivo',
} as const satisfies Record<string, ChiaveTesto>;
export const paroleValutazione = (scala: keyof typeof VALUTAZIONI): string => testo(VALUTAZIONI[scala]);
