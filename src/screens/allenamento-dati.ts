// Allenamento (V1-043): indirizzo, caricamento del repertorio e del piano, date e frasi di servizio.
// Nessun testo scacchistico: mosse, nomi e valutazioni arrivano dai dati e da `trainer`.
import { ANALISI_NON_DISPONIBILE } from '../core/explain';
import type { AlberoUnito, Color, Opening } from '../core/model/types';
import { lineeDi, localDay, scadenza, startOfLocalDay, stradaChiave } from '../core/srs';
import { riservaPuzzle, secondiPuzzle } from '../core/srs/programma-oggi';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { linguaAttiva, testo, type ChiaveTesto } from '../testi';
import { descriviSan, etichettaMosse, type Notazione } from '../ui/notazione';
import { indicizza, nomiLinee, pianoImpara, pianoMirato, preparaPiano, type NomeLinea, type Indice, type Modo, type OggiPreparato, type PrincipioCalcolato } from '../trainer';
import { mosseDi } from './esplora-comune';
import { famiglieItaliane, nomeDiLinea, testoNome } from './nomi-aperture';
import { AVVISI, leggiScelti, nomeAlbero, studio, type Scelto } from './repertorio-dati';

export interface Parametri {
  /** Id del repertorio salvato; assente = tutti quelli scelti. */
  repertorio?: string;
  /** Assente = prima si sceglie nel riquadro iniziale. */
  modo?: Modo;
  /** Con `modo=impara`: la linea da imparare (id di `lineeDi`), scelta dalla scheda dell'apertura. */
  linea?: string;
  /** Una sola posizione (id della scheda): «Allena questa» delle Statistiche. */
  scheda?: string;
  /** A piano finito si continua con altri 5 minuti (da Oggi). */
  ancora?: boolean;
}

const MODI: readonly string[] = ['impara', 'ripassa', 'piano', 'gioca'];

export function leggiParametri(hash: string): Parametri & { seme?: number; fuori?: boolean } {
  const q = new URLSearchParams(hash.split('?')[1] ?? '');
  const repertorio = q.get('repertorio') ?? undefined;
  const modo = q.get('modo');
  const seme = Number(q.get('seme') ?? NaN);
  const scheda = q.get('scheda');
  const linea = q.get('linea');
  return {
    ...(linea ? { linea } : {}),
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
  if (p.linea) q.set('linea', p.linea);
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
  /** Per le linee che non passano dall'apertura scelta: la risposta dell'avversario che le porta altrove. */
  risposte?: ReadonlyMap<string, Risposta>;
  /** Nome italiano delle famiglie che i dati ne hanno uno, e le aperture per nome: per i nomi mostrati. */
  famiglie: ReadonlyMap<string, string>;
  perNome?: ReadonlyMap<string, Opening>;
  /** La linea chiesta non ha più mosse nuove: si ripassa. */
  modo?: Modo;
  /** Posizioni già fatte oggi (prima di questa sessione) e non da rifare: chi riprende viene avvisato. */
  giaOggi: number;
  /** Posizioni che non si allenano per le mosse cambiate: lo si dice. */
  avviso?: string;
}
export interface Risposta { numero: string; san: string }

/** La prima mossa dell'avversario con cui la linea lascia la strada dell'apertura scelta. */
export function rispostaDiversa(mosse: readonly string[], strada: readonly string[], colore: Color): Risposta | undefined {
  const i = mosse.findIndex((m, j) => strada[j] !== m);
  if (i < 0 || i % 2 !== (colore === 'w' ? 1 : 0)) return undefined;
  return { numero: `${Math.floor(i / 2) + 1}${i % 2 === 0 ? '.' : '…'}`, san: mosseDi(mosse)[i]!.san };
}

export type Caricato = Pronto | { stato: 'senza-repertorio' | 'repertorio-assente' | 'senza-linee' | 'posizione-assente' | 'linea-assente' };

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
  let oggi: OggiPreparato = p.scheda
    ? { ...preparato, piano: { reviews: [p.scheda], news: [], overflowReviews: [], overflowNews: [] }, daRiproporre: { ripassi: [], nuove: [] } }
    : preparato;
  const linee = lineeDi(alberi, (id) => indice.get(id)?.uci);
  let forzato: Modo | undefined;
  if (p.linea && p.modo === 'impara') {
    const l = linee.find((x) => x.id === p.linea);
    if (!l) return { stato: 'linea-assente' };
    const studiate = new Set(preparato.studiate);
    // Chiesta a mano: fino a una tappa intera, anche se le nuove di oggi sono finite.
    const nuove = l.posizioni.filter((x) => !studiate.has(x.cardId)).slice(0, Math.max(1, limiti.nuoveAlGiorno));
    if (nuove.length > 0) {
      oggi = pianoImpara(preparato, {
        lineaId: l.id, alberoId: l.albero.id, cardIds: nuove.map((x) => x.cardId), da: nuove[0]!.mossa, a: nuove.at(-1)!.mossa,
      });
    } else {
      const sbagliate = new Set(preparato.inErrore);
      const mie = l.posizioni.map((x) => x.cardId);
      const inErrore = mie.filter((id) => sbagliate.has(id));
      oggi = pianoMirato(preparato, inErrore.length > 0 ? inErrore : mie);
      forzato = 'ripassa';
    }
  }
  const adesso = new Date();
  const daRifare = new Set([...preparato.daRiproporre.ripassi, ...preparato.daRiproporre.nuove]);
  const fatte = p.scheda ? [] : await storage.reviews.list({ since: startOfLocalDay(adesso, fusoOrario()).toISOString() });
  const giaOggi = new Set(fatte.map((r) => r.cardId).filter((id) => indice.has(id) && !daRifare.has(id))).size;
  return {
    stato: 'pronto', storage, alberi, indice, oggi, giaOggi, dal,
    nomi: new Map(alberi.map((a) => [a.id, nomeAlbero(a, aperture)])),
    linee: nomiLinee(linee, aperture),
    risposte: new Map(linee.flatMap((l) => {
      const r = l.altra ? rispostaDiversa(l.mosse, stradaChiave(l.albero)!, l.albero.color) : undefined;
      return r ? [[l.id, r] as const] : [];
    })),
    famiglie: famiglieItaliane(aperture),
    perNome: new Map(aperture.map((a) => [a.name, a])),
    ...(forzato ? { modo: forzato } : {}),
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
 * Il nome nella barra: quello di tutte le schermate (`nomi-aperture`). In più, solo per farlo stare nella barra, un nome
 * tutto inglese «famiglia: variante» va su due righe.
 */
export function nomeInBarra(
  n: Pick<NomeLinea, 'nome' | 'originale'>, famiglie: ReadonlyMap<string, string>, perNome?: ReadonlyMap<string, Opening>,
): NomeInBarra {
  const m = nomeDiLinea(n, perNome, famiglie);
  const tutto = testoNome(m);
  const intero = m.originale ? `${tutto} (${m.originale})` : tutto;
  if (m.variante) return { titolo: m.nome, inglese: false, variante: m.variante, intero };
  const taglio = m.inglese || linguaAttiva.value === 'en' ? m.nome.indexOf(': ') : -1;
  return {
    titolo: taglio < 0 ? m.nome : m.nome.slice(0, taglio),
    inglese: m.inglese,
    ...(taglio < 0 ? {} : { variante: m.nome.slice(taglio + 2) }),
    intero,
  };
}

export interface TitoloAllenamento {
  /** L'apertura scelta. */
  titolo: string;
  inglese: boolean;
  /** Sotto il titolo: perché si studia questa linea (`risposta`), o il nome della linea se ce n'è uno italiano. */
  sotto?: { risposta?: Risposta; nome?: string; inglese: boolean };
  /** Il nome della linea per intero: nel foglio della spiegazione. */
  intero: string;
}

export function titoloAllenamento(
  apertura: Pick<NomeLinea, 'nome' | 'originale'>, linea: Pick<NomeLinea, 'nome' | 'originale'> | undefined, risposta: Risposta | undefined,
  famiglie: ReadonlyMap<string, string>, perNome?: ReadonlyMap<string, Opening>,
): TitoloAllenamento {
  const a = nomeInBarra(apertura, famiglie, perNome);
  const base = { titolo: a.titolo, inglese: a.inglese, intero: a.intero };
  if (!linea) return base;
  const { intero } = nomeInBarra(linea, famiglie, perNome);
  const m = nomeDiLinea(linea, perNome, famiglie);
  // Una variante rimasta in inglese (`m.variante`) sta solo nel foglio; senza nome italiano resta la famiglia.
  let nome = m.inglese ? m.nome.split(': ')[0]! : m.nome;
  if (nome.startsWith(`${a.titolo}: `)) nome = nome.slice(a.titolo.length + 2);
  const doppio = nome === a.titolo;
  if (risposta) return { ...base, intero, sotto: { risposta, inglese: m.inglese, ...(doppio ? {} : { nome }) } };
  // Senza una risposta diversa un nome tutto inglese non dice perché: resta nel foglio.
  return { ...base, intero, ...(doppio || m.inglese ? {} : { sotto: { nome, inglese: false } }) };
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
