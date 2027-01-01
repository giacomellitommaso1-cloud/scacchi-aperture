// Aperture (DESIGN_V3 4.6, SPEC_UNICA 2): le mie, «Aggiungi apertura» con le proposte e le altre, e il dettaglio.
// Indirizzi: `#/repertorio`, `#/repertorio/aggiungi`, `#/repertorio/<id albero>` e `…/albero`. Nessun testo scacchistico qui:
// nomi, numeri, pro, contro e piani vengono da `rep/`, `piani` e `openings`; qui c'è solo la spiegazione dei numeri.
import { useEffect, useRef, useState } from 'preact/hooks';
import { testo } from '../testi';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { isStorageError } from '../storage/errors';
import { apriStorage } from '../app/motore-completo';
import { tornaA } from '../app/router';
import type { AlberoUnito, Color, IndiceRepertori, Opening, PlanRecord, PropostaUnita, VoceIndiceRepertorio } from '../core/model/types';
import { positionKey } from '../core/chess';
import { dati } from '../data';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Pulsante, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { Icona } from '../ui/Icona';
import { Miniatura } from '../ui/Miniatura';
import { MossaSan } from '../ui/MossaSan';
import type { Notazione } from '../ui/notazione';
import { PannelloSpiegazioni } from '../ui/PannelloSpiegazioni';
import { Scacchiera } from '../ui/Scacchiera';
import { Dialogo } from '../ui/Sovrapposti';
import { fenDaChiave } from '../ui/spiegazioni';
import { StatoVuoto } from '../ui/StatoVuoto';
import { Barra } from '../ui/Titoli';
import { annuncioLettori, mostraToast, svuotaToast } from '../ui/toast';
import { hashAllenamento } from './allenamento-dati';
import { clicSemplice, fraseErrore, mosseDi, MosseCompatte, tornaSu, useTitolo } from './esplora-comune';
import { FEN_INIZIALE, giocaMosse } from './esplora-ricerca';
import { AVVISI, haMosseCambiate, leggiScelti, lineaDiPartenza, notaConsigliate, nomeAlbero, risolvi, scegli, sostituiti, studio, togli, traguardo, type Scelto } from './repertorio-dati';
import { Albero } from './Albero';
import { Testa } from './intro';
import { pedoni, testiProposta, testoDaStudiare, testoPopolarita, testoSolidita } from './repertorio-testi';
import { FattiPiano, type Evidenza } from './fatti-piano';
import './repertorio.css';

interface Contenuto {
  indice: IndiceRepertori | null;
  aperture: readonly Opening[];
  dataVersion: string;
  /** `null` = non si è riusciti a leggerli: il perché è in `guasto`. */
  scelti: Scelto[] | null;
  /** Archivio del dispositivo, oppure i file `rep/` delle aperture scelte. */
  guasto: { di: 'archivio'; frase?: string } | { di: 'dati'; errore: Error } | null;
  /** Mosse imparate fino al prossimo traguardo, per id di albero, con l'avviso se qualche posizione non si allena (`studio`). */
  imparate: Map<string, { fatte: number; totale: number; avviso?: string }>;
}

/** «Altre aperture» resta aperto tornando indietro. */
let altreAperte = false;
/** Vero se il dettaglio è stato aperto dall'elenco (così «Repertorio» può tornare indietro). */
let dallElenco = false;

/** `#/repertorio`, `#/repertorio/aggiungi`, `#/repertorio/<id>` (dettaglio) o `#/repertorio/<id>/albero`. */
const dallIndirizzo = (): { id: string | null; albero: boolean } => {
  const [, id, vista] = window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/');
  return { id: id || null, albero: vista === 'albero' };
};

async function progressi(scelti: Scelto[]): Promise<Contenuto['imparate']> {
  const storage = await apriStorage();
  const [schede, ripassi] = await Promise.all([storage.cards.list(), storage.reviews.list()]);
  return new Map(scelti.filter((s) => s.albero).map((s) => {
    const { alberi, avviso } = studio(scelti, [s]);
    return [s.albero!.id, { ...traguardo(alberi[0]!, schede, ripassi), ...(avviso ? { avviso } : {}) }] as const;
  }));
}

async function carica(): Promise<Contenuto> {
  const d = dati();
  const [indice, aperture, manifest] = await Promise.all([d.indiceRepertori(), d.aperture(), d.manifest()]);
  // Le proposte si vedono anche se il mio repertorio non si legge.
  let scelti: Scelto[] | null = null;
  let guasto: Contenuto['guasto'] = null;
  // Spazio finito o un'altra scheda aperta: l'utente può fare qualcosa, quindi si dice che cosa.
  let frase: string | undefined;
  const storage = await apriStorage().catch((e: unknown) => {
    if (isStorageError(e) && (e.code === 'piena' || e.code === 'bloccata')) frase = e.message;
    return null;
  });
  const record = await storage?.repertoires.list().catch(() => null);
  if (!record) guasto = { di: 'archivio', ...(frase ? { frase } : {}) };
  else {
    try { scelti = await risolvi(record, d, storage!); } catch (e) { guasto = { di: 'dati', errore: e as Error }; }
  }
  const imparate = await progressi(scelti ?? []).catch(() => new Map() as Contenuto['imparate']);
  return { indice, aperture, dataVersion: manifest.dataVersion, scelti, guasto, imparate };
}

/** Segmento della pagina «Aggiungi apertura» (nessun albero si chiama così: gli id cominciano per colore). */
const AGGIUNGI = 'aggiungi';

export function Repertorio() {
  const [{ id, albero: vistaAlbero }, setIndirizzo] = useState(dallIndirizzo);
  const [riprovo, setRiprovo] = useState<'no' | 'in-corso' | 'fatto'>('no');
  const [contenuto, setContenuto] = useState<Contenuto | null>(null);
  const [errore, setErrore] = useState<Error | null>(null);
  const [tentativo, setTentativo] = useState(0);
  const { maxMosse, tolleranzaCp } = impostazioni.value;
  const pronte = impostazioniPronte.value;

  useEffect(() => {
    const aggiorna = () => { if (window.location.hash.startsWith('#/repertorio')) setIndirizzo(dallIndirizzo()); };
    window.addEventListener('hashchange', aggiorna);
    return () => window.removeEventListener('hashchange', aggiorna);
  }, []);

  // Un avviso non segue da una vista all'altra del repertorio.
  const vistaPrima = useRef(`${id} ${vistaAlbero}`);
  useEffect(() => {
    if (vistaPrima.current === `${id} ${vistaAlbero}`) return;
    vistaPrima.current = `${id} ${vistaAlbero}`;
    svuotaToast();
  }, [id, vistaAlbero]);

  useEffect(() => {
    if (!pronte) return;
    let vivo = true;
    setErrore(null);
    const finito = () => setRiprovo((r) => (r === 'in-corso' ? 'fatto' : r));
    carica().then(
      (c) => { if (vivo) { setContenuto(c); finito(); } },
      (e: Error) => { if (vivo) { setErrore(e); finito(); } },
    );
    return () => { vivo = false; };
  }, [maxMosse, tolleranzaCp, pronte, tentativo]);

  const riprova = () => { setRiprovo('in-corso'); setTentativo(tentativo + 1); };

  if (!contenuto) {
    return (
      <>
        {id === null ? <Testa pagina="repertorio" /> : <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.aperture')}</h1>}
        {errore
          ? <StatoErrore frase={riprovo === 'fatto' ? testo('aperture.riprovato', { frase: fraseErrore(errore) }) : fraseErrore(errore)} onRiprova={riprova} />
          : <StatoCaricamento etichetta={testo('aperture.carico')} />}
      </>
    );
  }
  const cambiati = async (scelti: Scelto[]) => {
    const imparate = await progressi(scelti).catch(() => new Map() as Contenuto['imparate']);
    setContenuto({ ...contenuto, scelti, guasto: null, imparate });
  };
  const vista = { c: contenuto, onCambia: cambiati, onRiprova: riprova, riprovo };
  if (id === null) return <Elenco {...vista} />;
  if (id === AGGIUNGI) return <Aggiungi {...vista} />;
  if (vistaAlbero) return <VistaAlbero key={id} id={id} {...vista} />;
  return <Dettaglio key={id} id={id} {...vista} />;
}

/** L'albero delle linee: quello che studio, oppure quello pubblicato (che si legge ora). */
function VistaAlbero({ id, ...vista }: PropsVista & { id: string }) {
  const { c, onCambia } = vista;
  const scelto = c.scelti?.find((s) => s.albero?.id === id);
  const [letto, setLetto] = useState<AlberoUnito | null | 'carico' | Error>('carico');
  const [tentativo, setTentativo] = useState(0);
  useEffect(() => {
    if (scelto) return;
    let vivo = true;
    setLetto('carico');
    dati().albero(id).then((a) => { if (vivo) setLetto(a); }, (e: Error) => { if (vivo) setLetto(e); });
    return () => { vivo = false; };
  }, [id, tentativo, !!scelto]);
  const albero = scelto?.albero ?? letto;
  if (albero === 'carico') return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.aperture')}</h1><StatoCaricamento /></>;
  if (albero instanceof Error) return <><h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.aperture')}</h1><StatoErrore frase={fraseErrore(albero)} onRiprova={() => setTentativo(tentativo + 1)} /></>;
  if (!albero) return <Dettaglio id={id} {...vista} />;
  return <Albero key={id} albero={albero} scelto={scelto} aperture={c.aperture} onCambia={onCambia} />;
}

// ---- Azioni ---------------------------------------------------------------------------------------

/** Scegli e togli, con conferma quando qualcosa cambia o sparisce. */
function useAzioni(c: Contenuto, onCambia: (s: Scelto[]) => Promise<void>) {
  const [chiedi, setChiedi] = useState<{ titolo: string; frase: string; conferma: string; fai: () => void } | null>(null);
  const occupato = useRef(false);
  // Il pulsante premuto sparisce con l'azione: quando la schermata è aggiornata il fuoco va su `fuoco`.
  const fuoco = useRef<string | null>(null);
  useEffect(() => {
    if (!fuoco.current) return;
    document.querySelector<HTMLElement>(fuoco.current)?.focus({ preventScroll: true });
    fuoco.current = null;
  }, [c.scelti]);
  const nome = (a: Pick<AlberoUnito, 'key' | 'label'> | null) => (a ? nomeAlbero(a, c.aperture).nome : testo('aperture.quelloPrima'));
  const esegui = async (lavoro: () => Promise<Scelto[]>, fatto: string, dopo: string) => {
    setChiedi(null);
    if (occupato.current) return;
    occupato.current = true;
    try {
      const scelti = await lavoro();
      fuoco.current = dopo;
      await onCambia(scelti);
      // Si vede già («Scelta», le mie in cima): un avviso coprirebbe i comandi. Lo sente chi usa il lettore di schermo.
      annuncioLettori.value = fatto;
    } catch {
      // Qualcosa può essere stato salvato lo stesso: si mostra quello che c'è davvero.
      const salvati = await apriStorage().then((s) => leggiScelti(s, dati())).catch(() => null);
      if (salvati) await onCambia(salvati);
      mostraToast(testo('aperture.nonSalva'));
    }
    occupato.current = false;
  };
  const azzera = (s: Scelto) => (haMosseCambiate(s) ? ` ${testo('aperture.azzera')}` : '');
  const salva = async (albero: VoceIndiceRepertorio) => {
    const letto = await dati().albero(albero.id);
    if (!letto) throw new Error('albero assente');
    return scegli(await apriStorage(), dati(), { albero: letto, dataVersion: c.dataVersion, aperture: c.aperture });
  };
  const scegliAlbero = (albero: VoceIndiceRepertorio, dopo: string) => {
    const fai = () => void esegui(
      () => salva(albero),
      testo('aperture.salvata', { colore: testo(albero.color === 'w' ? 'colore.bianco' : 'colore.nero') }),
      dopo,
    );
    const vecchio = sostituiti(c.scelti ?? [], albero)[0];
    if (!vecchio) return fai();
    setChiedi({ titolo: testo('aperture.cambiare'), frase: `${testo('aperture.cambiaFrase', { nuovo: nome(albero), vecchio: nome(vecchio.albero) })}${azzera(vecchio)}`, conferma: testo('aperture.cambia'), fai });
  };
  /** Le tre «Per cominciare» con un tocco: si offre solo quando non ne ho ancora nessuna, quindi non sostituisce niente. */
  const scegliTutte = (alberi: readonly VoceIndiceRepertorio[], dopo: string) => void esegui(
    async () => {
      let scelti: Scelto[] = [];
      for (const a of alberi) scelti = await salva(a);
      window.scrollTo(0, 0); // le mie compaiono in cima
      return scelti;
    },
    testo('aperture.aggiunte'),
    dopo,
  );
  const togliScelto = (s: Scelto, dopo: string) => setChiedi({
    titolo: testo('aperture.togliere'),
    frase: `${testo('aperture.togliFrase', { nome: s.albero ? `«${nome(s.albero)}»` : nomePerduto(s, c) })}${azzera(s)}`,
    conferma: testo('aperture.togli'),
    fai: () => void esegui(async () => togli(await apriStorage(), dati(), s.record.id), testo('aperture.tolta'), dopo),
  });
  const dialogo = (
    <Dialogo
      aperto={chiedi !== null}
      titolo={chiedi?.titolo ?? ''}
      frase={chiedi?.frase ?? ''}
      etichettaConferma={chiedi?.conferma ?? ''}
      onConferma={() => chiedi?.fai()}
      onAnnulla={() => setChiedi(null)}
    />
  );
  return { scegliAlbero, scegliTutte, togliScelto, dialogo };
}

type Azioni = ReturnType<typeof useAzioni>;

/** Di un repertorio il cui albero non c'è più: il nome si ritrova, se si può, dall'elenco. */
function nomePerduto(s: Scelto, c: Contenuto): string {
  const voce = c.indice?.trees.find((t) => t.id === s.record.treeId);
  return voce ? `«${nomeAlbero(voce, c.aperture).nome}»` : testo('aperture.quelloColore', { colore: testo(s.record.color === 'w' ? 'colore.bianco' : 'colore.nero') });
}

// ---- Parti ----------------------------------------------------------------------------------------

function contro(mossa: string | undefined, notazione: Notazione, chiave: 'aperture.contro' | 'aperture.conContro' = 'aperture.contro') {
  if (!mossa) return null;
  const san = giocaMosse([mossa])[0]?.san;
  return san ? <>{testo(chiave)} 1.<MossaSan san={san} notazione={notazione} /></> : null;
}

function Nome({ albero, c }: { albero: Pick<AlberoUnito, 'key' | 'label'>; c: Contenuto }) {
  const n = nomeAlbero(albero, c.aperture);
  return (
    <>
      <span>{n.nome}</span>
      {n.originale && <span class="rep-originale" lang="en">{n.originale}</span>}
    </>
  );
}

function Indicatore({ nome, valore }: { nome: string; valore: string }) {
  return (
    <div class="rep-indicatore">
      <dt>{nome}</dt>
      <dd>{valore}</dd>
    </div>
  );
}

/** Righe «nome, valore». */
function Indicatori({ albero }: { albero: Pick<AlberoUnito, 'metrics'> }) {
  const m = albero.metrics;
  return (
    <dl class="rep-indicatori">
      <Indicatore nome={testo('numeri.daStudiare')} valore={testoDaStudiare(m.positions)} />
      <Indicatore nome={testo('numeri.laScelgono')} valore={testoPopolarita(m.popularity)} />
      <Indicatore nome={testo('numeri.solidita')} valore={`${testoSolidita(m.solidityCp)} (${testo('numeri.pedoni', { n: pedoni(m.solidityCp) })})`} />
    </dl>
  );
}

function ComeLeggere() {
  return (
    <details class="rep-aiuto">
      <summary>{testo('numeri.come')}</summary>
      <ul>
        <li><strong>{testo('numeri.daStudiare')}</strong>: {testo('numeri.comeStudiare')}</li>
        <li><strong>{testo('numeri.laScelgono')}</strong>: {testo('numeri.comeScelta')}</li>
        <li><strong>{testo('numeri.solidita')}</strong>: {testo('numeri.comeSolidita')}</li>
      </ul>
    </details>
  );
}

type Base = Pick<AlberoUnito, 'id' | 'color' | 'key' | 'label' | 'firstMove' | 'metrics'>;

/** La posizione dopo le mosse di partenza, dal mio lato; niente se i dati non le hanno. Il nome dell'apertura sta accanto. */
function Figura({ albero, c }: { albero: Base; c: Contenuto }) {
  const linea = lineaDiPartenza(albero, c.aperture);
  if (!linea) return null;
  const lato = albero.color === 'b' ? 'nero' : 'bianco';
  return (
    <Miniatura
      fen={mosseDi(linea).at(-1)!.fen}
      orientamento={lato}
      etichetta={testo('aperture.posizionePartenza', { lato: testo(albero.color === 'b' ? 'colore.nero' : 'colore.bianco').toLowerCase() })}
    />
  );
}

/** «Sceglila se…», poi al massimo due pro e due contro: tutto ricavato dai numeri pubblicati (`repertorio-testi`). */
function ProContro({ proposta, c }: { proposta: PropostaUnita; c: Contenuto }) {
  const t = testiProposta(proposta, (id) => {
    const voce = c.indice?.trees.find((x) => x.id === id);
    return voce ? nomeAlbero(voce, c.aperture).nome : id;
  });
  // Senza pro, i contro non stanno da soli sotto «Contro».
  const contrari = testo(t.pro.length > 0 ? 'numeri.contro' : 'numeri.daSapere');
  return (
    <>
      <p class="rep-sceglila" data-testid="rep-sceglila">{t.sceglila}</p>
      {t.pro.length + t.contro.length > 0 && (
        <ul class="rep-procontro">
          {t.pro.map((x) => <li key={x}><strong>{testo('numeri.pro')}</strong> {x}</li>)}
          {t.contro.map((x) => <li key={x}><strong>{contrari}</strong> {x}</li>)}
        </ul>
      )}
    </>
  );
}

interface PropsScegli { albero: VoceIndiceRepertorio; c: Contenuto; azioni: Azioni; dopo: string; breve?: boolean }

function Scegli({ albero, c, azioni, dopo, breve }: PropsScegli) {
  if (c.scelti === null) return null;
  if (c.scelti.some((s) => s.albero?.id === albero.id)) {
    return <p class="rep-scelto" data-testid="rep-scelto" tabIndex={-1}><Icona nome="spunta" dimensione={20} />{testo(breve ? 'aperture.scelta' : 'aperture.nelTuo')}</p>;
  }
  // Con un repertorio già scelto per quel colore l'azione principale è allenarsi.
  const giaScelto = c.scelti.some((s) => s.record.color === albero.color);
  return (
    <Pulsante
      variante={breve || giaScelto ? 'secondario' : 'primario'}
      onClick={() => azioni.scegliAlbero(albero, dopo)}
      aria-label={testo(breve ? 'aperture.scegliNome' : 'aperture.scegliQuesto', { nome: nomeAlbero(albero, c.aperture).nome })}
      data-testid="rep-scegli"
    >
      {testo('aperture.scegli')}
    </Pulsante>
  );
}

const indirizzo = (a: Pick<AlberoUnito, 'id'>) => `#/repertorio/${a.id}`;
const vaiAlDettaglio = (e: MouseEvent) => { if (clicSemplice(e)) dallElenco = true; };

/** Voce di «Aggiungi»: miniatura e nome portano al dettaglio, accanto «Scegli» o «Scelta». */
function Voce({ albero, c, azioni, classe, perCominciare }: { albero: VoceIndiceRepertorio; c: Contenuto; azioni: Azioni; classe: string; perCominciare?: boolean }) {
  return (
    <li class={`rep-carta ${classe}`} data-albero={albero.id}>
      <a class="rep-voce" href={indirizzo(albero)} onClick={vaiAlDettaglio} data-testid="rep-dettagli">
        <Figura albero={albero} c={c} />
        <span class="rep-voce-testo">
          <span class="rep-nome"><Nome albero={albero} c={c} /></span>
          {perCominciare && <span class="rep-inizio">{testo('aperture.perCominciare')}</span>}
        </span>
      </a>
      <Scegli albero={albero} c={c} azioni={azioni} breve dopo={`.rep-carta[data-albero="${albero.id}"] .rep-scelto`} />
    </li>
  );
}

/** Una mia apertura: miniatura, nome e barra «imparata»; tutto il riquadro porta al dettaglio, dove si toglie o si guardano le linee. */
function Mio({ s, c, azioni }: { s: Scelto; c: Contenuto; azioni: Azioni }) {
  const a = s.albero;
  if (!a) {
    return (
      <li class="rep-tessera rep-carta">
        <p>{testo('aperture.perduta')}</p>
        <Pulsante onClick={() => azioni.togliScelto(s, '#titolo-pagina')} aria-label={testo('aperture.togliNome', { nome: nomePerduto(s, c) })}>{testo('aperture.togli')}</Pulsante>
      </li>
    );
  }
  const p = c.imparate.get(a.id);
  const { nome, originale } = nomeAlbero(a, c.aperture);
  // Poche parole qui: il perché per intero sta nel dettaglio.
  const segno = p?.avviso || s.motivo ? testo('aperture.nonSiAllena')
    : notaConsigliate(s) ? testo(haMosseCambiate(s) ? 'aperture.mosseCambiate' : 'aperture.lineeCorte') : null;
  const imparata = p && p.totale > 0 ? p : null;
  const etichetta = [
    originale ? `${nome} (${originale})` : nome,
    imparata && testo('aperture.mosseImparate', { fatte: imparata.fatte, totale: imparata.totale }),
    segno,
  ].filter(Boolean).join('. ');
  return (
    <li class="rep-carta rep-mio" data-albero={a.id} data-testid="rep-mio">
      <a class="rep-tessera" href={indirizzo(a)} onClick={vaiAlDettaglio} aria-label={etichetta}>
        <span class="rep-figura" aria-hidden="true"><Figura albero={a} c={c} /></span>
        <span class="rep-nome"><Nome albero={a} c={c} /></span>
        {imparata && (
          <span class="rep-avanzamento">
            <span class="rep-barra"><span style={{ width: `${(imparata.fatte / imparata.totale) * 100}%` }} /></span>
            <span class="rep-conto">{imparata.fatte}/{imparata.totale}</span>
          </span>
        )}
        {segno && <span class="rep-segno" data-testid="rep-segno"><Icona nome="avviso" dimensione={16} />{segno}</span>}
      </a>
    </li>
  );
}

/** Il mio repertorio non si legge: si dice di chi è il guasto e si può riprovare. */
function Guasto({ c, onRiprova, riprovo }: { c: Contenuto; onRiprova: () => void; riprovo: Riprovo }) {
  const blocco = useRef<HTMLDivElement>(null);
  // «Riprova» sparisce mentre si carica: dopo un altro fallimento il fuoco torna lì.
  useEffect(() => {
    if (riprovo === 'fatto') blocco.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
  }, [riprovo]);
  if (!c.guasto) return null;
  if (riprovo === 'in-corso') return <StatoCaricamento etichetta={testo('aperture.riprovo')} />;
  const frase = c.guasto.di === 'dati' ? fraseErrore(c.guasto.errore) : c.guasto.frase ?? testo('aperture.nonLegge');
  return (
    <div ref={blocco}>
      <StatoErrore frase={riprovo === 'fatto' ? testo('aperture.riprovato', { frase }) : frase} tornaA={null} onRiprova={onRiprova} />
    </div>
  );
}

// ---- Elenco e «Aggiungi apertura» -----------------------------------------------------------------

type Riprovo = 'no' | 'in-corso' | 'fatto';
interface PropsVista { c: Contenuto; onCambia: (s: Scelto[]) => Promise<void>; onRiprova: () => void; riprovo: Riprovo }

/** Con il Bianco un gruppo, con il Nero uno per ogni prima mossa: le proposte nell'ordine dei dati, le altre dalla più popolare. */
function gruppi(c: Contenuto) {
  const alberi = c.indice?.trees ?? [];
  const scelti = new Set((c.scelti ?? []).map((x) => x.record.treeId));
  const neri = ['e2e4', 'd2d4', ...alberi.flatMap((t) => (t.color === 'b' && t.firstMove ? [t.firstMove] : []))];
  const tutti = [undefined, ...new Set(neri)].map((mossa) => {
    const suoi = alberi.filter((t) => (mossa === undefined ? t.color === 'w' : t.color === 'b' && t.firstMove === mossa));
    const proposte = suoi.flatMap((albero) => {
      const proposta = c.indice!.proposals.find((p) => p.treeId === albero.id);
      return proposta ? [{ albero, ordine: proposta.order }] : [];
    }).sort((a, b) => a.ordine - b.ordine).map((p) => p.albero);
    // Le aperture generiche (`listed` falso) si vedono solo a chi le ha già scelte.
    const altre = suoi.filter((t) => !proposte.includes(t) && (t.listed || scelti.has(t.id)))
      .sort((a, b) => b.metrics.popularity - a.metrics.popularity);
    return { mossa, proposte, altre };
  }).filter((g) => g.proposte.length + g.altre.length > 0);
  // Chi studia il Nero (scelto al primo avvio o nelle Impostazioni) lo trova per primo.
  return impostazioni.value.colore === 'b' ? [...tutti.filter((g) => g.mossa !== undefined), ...tutti.filter((g) => g.mossa === undefined)] : tutti;
}

const TitoloGruppo = ({ mossa }: { mossa: string | undefined }) => (mossa === undefined ? <>{testo('scheda.comeBianco')}</> : <>{contro(mossa, impostazioni.value.notazione)}</>);

/** «Scegli tutte e tre»: la prima proposta di ogni gruppo, solo quando non ne ho nessuna. */
function TutteETre({ c, azioni }: { c: Contenuto; azioni: Azioni }) {
  const prime = gruppi(c).flatMap((g) => g.proposte.slice(0, 1));
  if (c.scelti?.length !== 0 || prime.length !== 3) return null;
  return <Pulsante onClick={() => azioni.scegliTutte(prime, '#titolo-pagina')} data-testid="rep-tutte">{testo('aperture.tutteETre')}</Pulsante>;
}

/**
 * In «Aggiungi apertura» è il passo dopo la scelta: ancorato in basso, intero sopra la barra a qualunque altezza si sia
 * scelto. Tra le mie (`minore`) è un collegamento in coda, che non copre le tessere: la cosa da fare oggi sta in Oggi.
 */
function Allenati({ c, minore }: { c: Contenuto; minore?: boolean }) {
  if (!c.scelti?.some((s) => s.albero)) return null;
  const bottone = (
    <Pulsante class={minore ? 'rep-largo' : undefined} variante={minore ? 'testuale' : 'primario'} href={hashAllenamento({ modo: 'piano' })} data-testid="rep-allenati">
      {testo('aperture.allenati')}
    </Pulsante>
  );
  return minore ? bottone : <div class="rep-avvio">{bottone}</div>;
}

function Elenco({ c, onCambia, onRiprova, riprovo }: PropsVista) {
  const azioni = useAzioni(c, onCambia);
  useEffect(() => { document.title = `${testo('nav.aperture')} · Scacchi Aperture`; }, []);
  useEffect(() => {
    if (!dallElenco) return;
    dallElenco = false;
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, []);
  // Prima il Bianco, poi il Nero nell'ordine delle prime mosse.
  const posto = (s: Scelto) => (s.record.color === 'w' ? 0 : s.albero?.firstMove === 'e2e4' ? 1 : s.albero?.firstMove === 'd2d4' ? 2 : 3);
  const miei = [...(c.scelti ?? [])].sort((a, b) => posto(a) - posto(b));
  const vuoto = c.scelti !== null && miei.length === 0;
  const prime = gruppi(c).flatMap((g) => g.proposte.slice(0, 1));

  return (
    <>
      <Testa pagina="repertorio" />
      <div class="rep rep-elenco" data-testid="repertorio">
        <Guasto c={c} onRiprova={onRiprova} riprovo={riprovo} />
        {miei.length > 0 && <ul class="rep-mie" aria-label={testo('nav.aperture')}>{miei.map((s) => <Mio key={s.record.id} s={s} c={c} azioni={azioni} />)}</ul>}
        {vuoto && (
          <div data-testid="rep-vuoto">
            <StatoVuoto
              maestro={impostazioni.value.maestro}
              frase={testo('aperture.vuoto')}
              azione={<Pulsante variante="primario" href={`#/repertorio/${AGGIUNGI}`} data-testid="rep-aggiungi-apertura">{testo('aperture.aggiungi')}</Pulsante>}
            />
          </div>
        )}
        {!vuoto && <Pulsante class="rep-largo" href={`#/repertorio/${AGGIUNGI}`} data-testid="rep-aggiungi-apertura">{testo('aperture.aggiungi')}</Pulsante>}
        {vuoto && prime.length > 0 && (
          <section aria-labelledby="rep-inizio-t" class="rep-sezione">
            <h2 id="rep-inizio-t">{testo('aperture.perCominciare')}</h2>
            <ul class="rep-lista">{prime.map((t) => <Voce key={t.id} albero={t} c={c} azioni={azioni} classe="rep-proposta" />)}</ul>
            <TutteETre c={c} azioni={azioni} />
          </section>
        )}
        <Pulsante class="rep-largo rep-esplora" href="#/esplora">{testo('aperture.esplora')}</Pulsante>
        <Allenati c={c} minore />
        {azioni.dialogo}
      </div>
    </>
  );
}

function Aggiungi({ c, onCambia, onRiprova, riprovo }: PropsVista) {
  const azioni = useAzioni(c, onCambia);
  const [aperte, setAperte] = useState(altreAperte);
  useTitolo(testo('aperture.aggiungi'), !dallElenco);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!dallElenco) return;
    dallElenco = false;
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, []);
  const tutti = gruppi(c);
  const conProposte = tutti.filter((g) => g.proposte.length > 0);
  const conAltre = tutti.filter((g) => g.altre.length > 0);
  return (
    <div class="rep rep-aggiungi" data-testid="rep-pagina-aggiungi">
      <Barra titolo={testo('aperture.aggiungi')} href="#/repertorio" onIndietro={(e) => tornaA(e, 'repertorio')} />
      <Guasto c={c} onRiprova={onRiprova} riprovo={riprovo} />
      {conProposte.length === 0 && <StatoNonDisponibile testo={testo('aperture.nessunaProposta')} />}
      <TutteETre c={c} azioni={azioni} />
      {conProposte.map((g) => (
        <section key={g.mossa ?? ''} class="rep-sezione">
          <h2><TitoloGruppo mossa={g.mossa} /></h2>
          <ul class="rep-lista">{g.proposte.map((t, i) => <Voce key={t.id} albero={t} c={c} azioni={azioni} classe="rep-proposta" perCominciare={i === 0} />)}</ul>
        </section>
      ))}
      {conAltre.length > 0 && (
        <details class="rep-altre" open={aperte} onToggle={(e) => { altreAperte = (e.currentTarget as HTMLDetailsElement).open; setAperte(altreAperte); }}>
          <summary>{testo('aperture.altre')}</summary>
          {aperte && conAltre.map((g) => (
            <section key={g.mossa ?? ''} class="rep-sezione">
              <h2><TitoloGruppo mossa={g.mossa} /></h2>
              <ul class="rep-lista">{g.altre.map((t) => <Voce key={t.id} albero={t} c={c} azioni={azioni} classe="rep-altro" />)}</ul>
            </section>
          ))}
        </details>
      )}
      <Allenati c={c} />
      {azioni.dialogo}
    </div>
  );
}

// ---- Dettaglio ------------------------------------------------------------------------------------

type Piano = { stato: 'carico' } | { stato: 'pronto'; piano: PlanRecord | null } | { stato: 'errore'; errore: Error };

function Dettaglio({ id, c, onCambia, onRiprova, riprovo }: PropsVista & { id: string }) {
  const albero = c.indice?.trees.find((t) => t.id === id) ?? null;
  const azioni = useAzioni(c, onCambia);
  const torna = (
    <a class="pulsante pulsante-testuale rep-indietro" href="#/repertorio" onClick={(e) => tornaSu(e, 'daElenco', '#/repertorio')}>
      <Icona nome="freccia" dimensione={20} />
      {testo('nav.aperture')}
    </a>
  );
  useTitolo(albero ? nomeAlbero(albero, c.aperture).nome : testo('nav.aperture'));
  // Segna la voce di cronologia dell'albero, così il suo «indietro» torna qui senza aggiungere voci.
  const segnaDettaglio = (e: MouseEvent) => {
    if (clicSemplice(e)) window.addEventListener('hashchange', () => window.history.replaceState({ daDettaglio: true }, ''), { once: true });
  };
  useEffect(() => {
    window.scrollTo(0, 0);
    // Si segna nella cronologia che sotto c'è l'elenco (vedi `tornaSu`).
    if (dallElenco) window.history.replaceState({ daElenco: true }, '');
  }, []);
  if (!albero) {
    return (
      <div class="rep">
        {torna}
        <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.aperture')}</h1>
        <StatoNonDisponibile testo={testo('aperture.nonDisponibile')} />
      </div>
    );
  }
  const proposta = c.indice?.proposals.find((p) => p.treeId === albero.id);
  const mio = c.scelti?.find((s) => s.albero?.id === albero.id);
  const p = c.imparate.get(albero.id);
  const nota = mio && notaConsigliate(mio);
  const avviso = p?.avviso ?? (mio?.motivo ? AVVISI[mio.motivo] : null);
  const linea = lineaDiPartenza(albero, c.aperture);
  return (
    <div class="rep rep-dettaglio" data-testid="rep-dettaglio">
      <header>
        {torna}
        <h1 id="titolo-pagina" tabIndex={-1} class="rep-nome"><Nome albero={albero} c={c} /></h1>
        <p class="rep-categoria">
          {albero.color === 'w' ? testo('scheda.comeBianco') : contro(albero.firstMove, impostazioni.value.notazione, 'aperture.conContro')}
        </p>
        {linea && <p class="rep-linea" data-testid="rep-linea"><MosseCompatte uci={linea} notazione={impostazioni.value.notazione} /></p>}
      </header>
      {proposta && <ProContro proposta={proposta} c={c} />}
      <Indicatori albero={albero} />
      {mio && p && p.totale > 0 && <p class="rep-nota" data-testid="rep-imparate">{testo('aperture.mosseImparate', { fatte: p.fatte, totale: p.totale })}</p>}
      {avviso && <p class="rep-nota" data-testid="rep-avviso">{avviso}</p>}
      {nota && <p class="rep-nota" data-testid="rep-nota-consigliate">{nota}</p>}
      <ComeLeggere />
      <Guasto c={c} onRiprova={onRiprova} riprovo={riprovo} />
      <Pulsante class="rep-vai-albero" href={`${indirizzo(albero)}/albero`} onClick={segnaDettaglio} data-testid="rep-albero">{testo('aperture.albero')}</Pulsante>
      <Obiettivo albero={albero} aperture={c.aperture} />
      <div class="rep-azioni rep-azione-fissa">
        <Scegli albero={albero} c={c} azioni={azioni} dopo=".rep-azione-fissa .rep-scelto" />
        {c.scelti?.filter((s) => s.albero?.id === albero.id).map((s) => (
          <Pulsante key={s.record.id} onClick={() => azioni.togliScelto(s, '.rep-azione-fissa [data-testid="rep-scegli"]')} aria-label={testo('aperture.togliNome', { nome: nomeAlbero(albero, c.aperture).nome })} data-testid="rep-togli">{testo('aperture.togli')}</Pulsante>
        ))}
      </div>
      {azioni.dialogo}
    </div>
  );
}

function Obiettivo({ albero, aperture }: { albero: Base; aperture: readonly Opening[] }) {
  const linea = lineaDiPartenza(albero, aperture);
  const fenLinea = linea ? mosseDi(linea).at(-1)!.fen : null;
  const [piano, setPiano] = useState<Piano>({ stato: 'carico' });
  const [tentativo, setTentativo] = useState(0);
  const imp = impostazioni.value;
  const base = piano.stato === 'pronto' && piano.piano ? fenDaChiave(piano.piano.key) : fenLinea ?? FEN_INIZIALE;
  const anteprima = useAnteprimaLinea(base);
  const tavola = useRef<HTMLDivElement>(null);
  const [evidenza, setEvidenza] = useState<Evidenza | null>(null);

  useEffect(() => {
    let vivo = true;
    setPiano({ stato: 'carico' });
    (async () => (fenLinea ? await dati().pianoDellaPosizione(positionKey(fenLinea)) : null))().then(
      (p) => { if (vivo) setPiano({ stato: 'pronto', piano: p }); },
      (errore: Error) => { if (vivo) setPiano({ stato: 'errore', errore }); },
    );
    return () => { vivo = false; };
  }, [tentativo]);

  return (
    <section class="rep-piano" aria-label={testo('aperture.piani')} data-testid="rep-piano">
      {(fenLinea || (piano.stato === 'pronto' && piano.piano)) && (
        <div class="rep-tavola" ref={tavola}>
          <Scacchiera
            {...anteprima.proprieta}
            cerchi={evidenza?.cerchi}
            frecce={evidenza?.frecce}
            orientamento={albero.color === 'b' ? 'nero' : 'bianco'}
            bloccata
            tastiera={false}
            latoMassimo={400}
            etichetta={testo('aperture.posizioneRep', { lato: testo(albero.color === 'b' ? 'colore.nero' : 'colore.bianco').toLowerCase() })}
          />
          {anteprima.attiva && (
            <div class="anteprima-barra">
              <span class="anteprima-segno" role="status">{testo('aperture.anteprima')}</span>
              <Pulsante onClick={anteprima.ripristina} data-testid="rep-ripristina">{testo('all.ripristina')}</Pulsante>
            </div>
          )}
        </div>
      )}
      {piano.stato === 'pronto' && piano.piano ? (
        <div>
          <PannelloSpiegazioni
            titolo={testo('aperture.piani')}
            spiegazione={piano.piano.explanation}
            contestoColore={albero.color}
            notazione={imp.notazione}
            modoIniziale={imp.spiegazione}
            forma="colonna"
            onLinea={(l) => { setEvidenza(null); tavola.current?.scrollIntoView?.({ block: 'nearest' }); anteprima.mostra(l); }}
            lineaAttiva={anteprima.attiva}
            onRipristina={anteprima.ripristina}
          />
          <FattiPiano
            piano={piano.piano}
            notazione={imp.notazione}
            evidenza={evidenza}
            onEvidenzia={(e) => {
              anteprima.ripristina();
              setEvidenza(e);
              if (e) tavola.current?.scrollIntoView?.({ block: 'nearest' });
            }}
          />
        </div>
      ) : (
        <div>
          <h2>{testo('aperture.piani')}</h2>
          {piano.stato === 'carico' && <StatoCaricamento />}
          {piano.stato === 'pronto' && <StatoNonDisponibile testo={testo('aperture.pianiAssenti')} />}
          {piano.stato === 'errore' && <StatoErrore frase={fraseErrore(piano.errore)} tornaA={null} onRiprova={() => setTentativo(tentativo + 1)} />}
        </div>
      )}
    </section>
  );
}
