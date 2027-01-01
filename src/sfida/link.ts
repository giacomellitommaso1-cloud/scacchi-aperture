// Il duello con un link (SPEC_HUB 6.4): `#/duello/1.<seq>.<minuti>.<aperture>.<seme>.<punti>.<controllo>`. Nel link non c'è
// nessun dato personale. Chi legge non lancia mai eccezioni: un testo sbagliato dà un esito. Il controllo serve contro i tagli,
// non contro i bari (il codice è pubblico): i punti di chi invita non sono certificati.
import '../testi/rimandati';
import { fnv1a32 } from '../core/model/bucket';
import type { Run } from '../core/model/types';
import { CHALLENGE, DUELLO, GARE } from '../core/params';
import type { Dati } from '../data';
import type { Storage } from '../storage';
import { testo } from '../testi';
import type { ChiaveTesto } from '../testi';
import { avviaGara, categoria, preparaGara, recuperaGara, stessoDuello } from './gara';
import type { GaraPronta, OpzioniGara } from './gara';
import { codiceApertura } from './sequenza';
import type { BozzaGara, Sfida } from './sfida';

export interface Duello {
  /** Versione dei dati di chi ha scritto il link. */
  seq: string;
  /** 0 = fino all'errore, altrimenti a tempo. */
  minuti: number;
  /** Id delle aperture. */
  aperture: string[];
  seme: string;
  /** Punti di chi ha invitato. */
  punti: number;
}
export type LetturaDuello =
  /** `confronto: false` = le due app hanno dati diversi: si gioca senza confronto. */
  | { esito: 'ok'; duello: Duello; confronto: boolean }
  | { esito: 'incompleto' }
  | { esito: 'app-nuova' };

/** Le frasi degli esiti (in `src/testi`). */
export const TESTI_DUELLO = {
  incompleto: 'duello.linkIncompleto', 'app-nuova': 'duello.appNuova', 'dati-diversi': 'duello.datiDiversi', 'gia-giocato': 'duello.giaGiocato',
} as const satisfies Record<string, ChiaveTesto>;

const PERCORSO = '#/duello/';
const BUSTA = /^(([1-9]\d{0,2})\..*)\.([0-9a-f]{4})$/;
const CORPO = new RegExp(
  `^${DUELLO.formato}\\.([0-9a-f]{${GARE.cifreSeq}})\\.(0|[1-9])\\.` +
  `([0-9a-z]{${DUELLO.caratteriApertura}}(?:-[0-9a-z]{${DUELLO.caratteriApertura}})*)\\.([0-9a-z]{1,16})\\.(0|[1-9]\\d{0,3})$`,
);
const controllo = (corpo: string): string => (fnv1a32(corpo) & 0xffff).toString(16).padStart(4, '0');
const minutiValidi = (m: number): boolean => (CHALLENGE.minutes as readonly number[]).includes(m);

/** Il codice del link, o `null` se con questi valori un link leggibile non si può fare (per esempio troppe aperture). */
export function scriviDuello(d: Duello): string | null {
  const codici = [...new Set(d.aperture.map(codiceApertura))].sort();
  const corpo = [DUELLO.formato, d.seq, d.minuti, codici.join('-'), d.seme, d.punti].join('.');
  const codice = `${corpo}.${controllo(corpo)}`;
  const buono = codice.length <= DUELLO.lunghezzaMax && CORPO.test(corpo) && minutiValidi(d.minuti) && d.punti <= DUELLO.puntiMax;
  return buono ? codice : null;
}

/** Il link intero. `indirizzoApp` è l'indirizzo dell'app: ciò che segue `?` o `#` si toglie. */
export const linkDuello = (codice: string, indirizzoApp: string): string => `${indirizzoApp.split(/[?#]/)[0]!}${PERCORSO}${codice}`;

/** Che cosa passare a `navigator.share` (o copiare: `testo` e poi `url`). La lingua deve essere già caricata. */
export const condivisioneDuello = (codice: string, punti: number, indirizzoApp: string): { text: string; url: string } =>
  ({ text: testo('duello.testo', { n: punti }), url: linkDuello(codice, indirizzoApp) });

/**
 * Legge un link intero, un percorso `#/duello/…` o il solo codice. `aperture` = gli id che questa app conosce (indice dei
 * repertori), `seq` = la versione dei suoi dati.
 */
export function leggiDuello(link: unknown, app: { aperture: readonly string[]; seq?: string | undefined }): LetturaDuello {
  const incompleto = { esito: 'incompleto' } as const;
  if (typeof link !== 'string') return incompleto;
  let codice = link.trim();
  const i = codice.lastIndexOf(PERCORSO);
  if (i >= 0) codice = codice.slice(i + PERCORSO.length);
  if (codice.length > DUELLO.lunghezzaMax) return incompleto;
  const busta = BUSTA.exec(codice);
  if (!busta || controllo(busta[1]!) !== busta[3]) return incompleto;
  if (Number(busta[2]) !== DUELLO.formato) return { esito: 'app-nuova' };
  const parti = CORPO.exec(busta[1]!);
  if (!parti) return incompleto;
  const [, seq, minuti, codici, seme, punti] = parti as unknown as [string, string, string, string, string, string];
  if (!minutiValidi(Number(minuti)) || Number(punti) > DUELLO.puntiMax) return incompleto;
  const lista = codici.split('-');
  if (new Set(lista).size !== lista.length) return incompleto;
  const note = new Map(app.aperture.map((id) => [codiceApertura(id), id]));
  const aperture: string[] = [];
  for (const c of lista) {
    const id = note.get(c);
    if (id === undefined) return { esito: 'app-nuova' };
    aperture.push(id);
  }
  return { esito: 'ok', duello: { seq, minuti: Number(minuti), aperture, seme, punti: Number(punti) }, confronto: seq === app.seq };
}

export const regolaDuello = (d: Pick<Duello, 'minuti'>): 'errore' | 'tempo' => (d.minuti === 0 ? 'errore' : 'tempo');

export type InvitoDuello =
  | { esito: 'incompleto' }
  | { esito: 'app-nuova' }
  /** I dati delle aperture non ci sono o non si leggono: non si gioca. */
  | { esito: 'non-disponibile' }
  | {
    esito: 'ok'; duello: Duello; confronto: boolean; pronta: GaraPronta;
    /**
     * Il mio risultato su questo invito, se l'ho già giocato: si mostra, e rigiocare non lo cambia. I suoi punti si
     * confrontano con `duello.punti` solo se `giocato.seq === duello.seq` (con `confronto` vero è sempre così).
     */
    giocato: Run | null;
  };

/** Apre un invito: non avvia la gara e non lancia eccezioni. Con `bozza` salva prima le gare rimaste a metà. */
export async function apriDuello(o: {
  link: unknown;
  dati: Pick<Dati, 'indiceRepertori' | 'albero'>;
  storage: { runs: Pick<Storage['runs'], 'add' | 'list'> };
  bozza?: BozzaGara;
}): Promise<InvitoDuello> {
  const nonDisponibile = { esito: 'non-disponibile' } as const;
  try {
    const indice = await o.dati.indiceRepertori();
    if (!indice) return nonDisponibile;
    const letto = leggiDuello(o.link, { aperture: indice.trees.map((t) => t.id), seq: indice.seq });
    if (letto.esito !== 'ok') return letto;
    const { duello, confronto } = letto;
    const pronta = await preparaGara(o.dati, duello.aperture);
    // Con un'apertura in meno la sequenza sarebbe un'altra.
    if (!pronta || pronta.domande === 0 || pronta.alberi.length !== duello.aperture.length) return nonDisponibile;
    // Più punti delle domande che esistono: link modificato.
    if (confronto && duello.punti > pronta.domande) return { esito: 'incompleto' };
    if (o.bozza) await recuperaGara(o.storage, o.bozza);
    const mio = { game: 'duello' as const, cat: categoria(regolaDuello(duello), duello.minuti, duello.aperture), seed: duello.seme };
    // Archivio illeggibile: si può giocare; il salvataggio ricontrolla e avvisa.
    const fatti = await o.storage.runs.list().catch((): Run[] => []);
    // Prima il risultato sui dati di chi invita, poi quello sui miei (giocato senza confronto). Uno fatto su altri dati ancora
    // (per esempio il mio invito di prima dell'aggiornamento) è un'altra gara.
    const trova = (seq: string | undefined): Run | undefined => fatti.find((r) => stessoDuello(r, { ...mio, seq }));
    return { esito: 'ok', duello, confronto, pronta, giocato: trova(duello.seq) ?? trova(pronta.seq) ?? null };
  } catch {
    return nonDisponibile;
  }
}

/** La gara di un invito aperto con `apriDuello`. */
export function avviaDuello(
  invito: Extract<InvitoDuello, { esito: 'ok' }>,
  o: Omit<OpzioniGara, 'regola' | 'minuti' | 'pronta' | 'seme' | 'duello'>,
): Sfida {
  const d = invito.duello;
  return avviaGara({
    ...o, regola: regolaDuello(d), minuti: d.minuti, pronta: invito.pronta, seme: d.seme,
    duello: { ...(invito.confronto ? { rival: d.punti } : {}), ...(invito.giocato ? { giaGiocato: true } : {}) },
  });
}
