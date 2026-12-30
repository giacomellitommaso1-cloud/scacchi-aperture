// Schermata Repertorio (DESIGN 3.6, SPEC_UNICA 2): il mio repertorio, le proposte, le altre aperture e il dettaglio.
// Indirizzi: `#/repertorio` e `#/repertorio/<id albero>`. Nessun testo scacchistico qui: nomi, numeri, pro, contro e piani
// vengono da `rep/`, `piani` e `openings`; qui c'è solo la spiegazione di che cosa vuol dire ogni numero.
import { computed } from '@preact/signals';
import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { testo } from '../testi';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import type { AlberoUnito, Color, IndiceRepertori, Opening, PlanRecord, PropostaUnita, VoceIndiceRepertorio } from '../core/model/types';
import { positionKey } from '../core/chess';
import { dati } from '../data';
import { calcolaStatistiche } from '../trainer/statistiche';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Pulsante, Segmentato, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { Icona } from '../ui/Icona';
import { Miniatura } from '../ui/Miniatura';
import { MossaSan } from '../ui/MossaSan';
import { etichettaMosse, type Notazione } from '../ui/notazione';
import { PannelloSpiegazioni } from '../ui/PannelloSpiegazioni';
import { Scacchiera } from '../ui/Scacchiera';
import { Dialogo } from '../ui/Sovrapposti';
import { fenDaChiave } from '../ui/spiegazioni';
import { mostraToast, svuotaToast } from '../ui/toast';
import { hashAllenamento } from './allenamento-dati';
import { clicSemplice, fraseErrore, mosseDi, MosseCompatte, tornaSu, useTitolo } from './esplora-comune';
import { FEN_INIZIALE, giocaMosse } from './esplora-ricerca';
import { AVVISI, haMosseCambiate, leggiScelti, lineaDiPartenza, notaConsigliate, nomeAlbero, risolvi, scegli, sostituiti, studio, togli, type Scelto } from './repertorio-dati';
import { Albero } from './Albero';
import { INTRO, TestaInAttesa } from './intro';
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
  guasto: { di: 'archivio' } | { di: 'dati'; errore: Error } | null;
  /** Linee imparate e totali, per id di albero, con l'avviso se qualche posizione non si allena (`studio`). */
  imparate: Map<string, { fatte: number; totali: number; avviso?: string }>;
}

/** Colore guardato: vive fuori dai componenti, così si ritrova tornando indietro. */
let coloreScelto: Color | null = null;
// Cambiato il colore da studiare (Impostazioni, primo avvio, backup importato), vale quello.
computed(() => impostazioni.value.colore).subscribe(() => { coloreScelto = null; });
/** Gruppi di «Altri repertori» aperti per intero (colore e prima mossa): anche questo si ritrova tornando indietro. */
const aperti = new Set<string>();
/** Quanti «altri repertori» si vedono prima di «Mostra altri»; se ne resterebbe fuori uno solo, si mostrano tutti. */
const ALTRI_IN_VISTA = 3;
/** Vero se il dettaglio è stato aperto dall'elenco (così «Repertorio» può tornare indietro). */
let dallElenco = false;

/** `#/repertorio`, `#/repertorio/<id>` (dettaglio) o `#/repertorio/<id>/albero`. */
const dallIndirizzo = (): { id: string | null; albero: boolean } => {
  const [, id, vista] = window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/');
  return { id: id || null, albero: vista === 'albero' };
};

async function progressi(scelti: Scelto[]): Promise<Contenuto['imparate']> {
  const storage = await apriStorage();
  const fuso = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return new Map(await Promise.all(scelti.filter((s) => s.albero).map(async (s) => {
    const { alberi, avviso } = studio(scelti, [s]);
    const st = await calcolaStatistiche({ storage, alberi, now: new Date(), timeZone: fuso });
    return [s.albero!.id, { fatte: st.lineeImparate, totali: st.lineeTotali, ...(avviso ? { avviso } : {}) }] as const;
  })));
}

async function carica(): Promise<Contenuto> {
  const d = dati();
  const [indice, aperture, manifest] = await Promise.all([d.indiceRepertori(), d.aperture(), d.manifest()]);
  // Le proposte si vedono anche se il mio repertorio non si legge.
  let scelti: Scelto[] | null = null;
  let guasto: Contenuto['guasto'] = null;
  const storage = await apriStorage().catch(() => null);
  const record = await storage?.repertoires.list().catch(() => null);
  if (!record) guasto = { di: 'archivio' };
  else {
    try { scelti = await risolvi(record, d, storage!); } catch (e) { guasto = { di: 'dati', errore: e as Error }; }
  }
  const imparate = await progressi(scelti ?? []).catch(() => new Map() as Contenuto['imparate']);
  return { indice, aperture, dataVersion: manifest.dataVersion, scelti, guasto, imparate };
}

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
        {id === null ? <TestaInAttesa pagina="repertorio" titolo={testo('nav.aperture')} /> : <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.aperture')}</h1>}
        {errore
          ? <StatoErrore frase={`${riprovo === 'fatto' ? 'Ho riprovato, ma non ci riesco ancora. ' : ''}${fraseErrore(errore)}`} onRiprova={riprova} />
          : <StatoCaricamento etichetta="Carico il repertorio" />}
      </>
    );
  }
  const cambiati = async (scelti: Scelto[]) => {
    const imparate = await progressi(scelti).catch(() => new Map() as Contenuto['imparate']);
    setContenuto({ ...contenuto, scelti, guasto: null, imparate });
  };
  const vista = { c: contenuto, onCambia: cambiati, onRiprova: riprova, riprovo };
  if (id === null) return <Elenco {...vista} />;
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
  const nome = (a: Pick<AlberoUnito, 'key' | 'label'> | null) => (a ? nomeAlbero(a, c.aperture).nome : 'quello di prima');
  const esegui = async (lavoro: () => Promise<Scelto[]>, fatto: string, dopo: string) => {
    setChiedi(null);
    if (occupato.current) return;
    occupato.current = true;
    try {
      const scelti = await lavoro();
      fuoco.current = dopo;
      await onCambia(scelti);
      mostraToast(fatto);
    } catch {
      // Qualcosa può essere stato salvato lo stesso: si mostra quello che c'è davvero.
      const salvati = await apriStorage().then((s) => leggiScelti(s, dati())).catch(() => null);
      if (salvati) await onCambia(salvati);
      mostraToast('Non riesco a salvare il repertorio. Riprova.');
    }
    occupato.current = false;
  };
  const azzera = (s: Scelto) => (haMosseCambiate(s) ? ' Le mosse che hai cambiato vengono azzerate.' : '');
  const scegliAlbero = (albero: VoceIndiceRepertorio, dopo: string) => {
    const fai = () => void esegui(
      async () => {
        const letto = await dati().albero(albero.id);
        if (!letto) throw new Error('albero assente');
        return scegli(await apriStorage(), dati(), { albero: letto, dataVersion: c.dataVersion, aperture: c.aperture });
      },
      `Repertorio con il ${albero.color === 'w' ? 'Bianco' : 'Nero'} salvato`,
      dopo,
    );
    const vecchio = sostituiti(c.scelti ?? [], albero)[0];
    if (!vecchio) return fai();
    setChiedi({ titolo: 'Cambiare repertorio?', frase: `«${nome(albero)}» prende il posto di «${nome(vecchio.albero)}». I tuoi progressi restano salvati.${azzera(vecchio)}`, conferma: 'Cambia', fai });
  };
  const togliScelto = (s: Scelto, dopo: string) => setChiedi({
    titolo: 'Togliere dal repertorio?',
    frase: `Togli ${s.albero ? `«${nome(s.albero)}»` : nomePerduto(s, c)}. I tuoi progressi restano salvati.${azzera(s)}`,
    conferma: 'Togli',
    fai: () => void esegui(async () => togli(await apriStorage(), dati(), s.record.id), 'Tolto dal repertorio', dopo),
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
  return { scegliAlbero, togliScelto, dialogo };
}

type Azioni = ReturnType<typeof useAzioni>;

/** Di un repertorio il cui albero non c'è più: il nome si ritrova, se si può, dall'elenco. */
function nomePerduto(s: Scelto, c: Contenuto): string {
  const voce = c.indice?.trees.find((t) => t.id === s.record.treeId);
  return voce ? `«${nomeAlbero(voce, c.aperture).nome}»` : `il repertorio con il ${s.record.color === 'w' ? 'Bianco' : 'Nero'}`;
}

// ---- Parti ----------------------------------------------------------------------------------------

function contro(mossa: string | undefined, notazione: Notazione) {
  if (!mossa) return null;
  const san = giocaMosse([mossa])[0]?.san;
  return san ? <>Contro 1.<MossaSan san={san} notazione={notazione} /></> : null;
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

function Indicatore({ nome, testo }: { nome: string; testo: string }) {
  return (
    <div class="rep-indicatore">
      <dt>{nome}</dt>
      <dd>{testo}</dd>
    </div>
  );
}

/** Righe «nome, valore». `conPedoni`: solo nel dettaglio. */
function Indicatori({ albero, conPedoni = false }: { albero: Pick<AlberoUnito, 'metrics'>; conPedoni?: boolean }) {
  const m = albero.metrics;
  return (
    <dl class="rep-indicatori">
      <Indicatore nome="Da studiare" testo={testoDaStudiare(m.positions)} />
      <Indicatore nome="La scelgono" testo={testoPopolarita(m.popularity)} />
      <Indicatore nome="Solidità" testo={`${testoSolidita(m.solidityCp)}${conPedoni ? ` (${pedoni(m.solidityCp)} pedoni)` : ''}`} />
    </dl>
  );
}

/** Sotto i numeri pubblicati: se le linee che studio sono diverse, lo dice. */
function NotaConsigliate({ albero, c }: { albero: Pick<AlberoUnito, 'id'>; c: Contenuto }) {
  const s = c.scelti?.find((x) => x.albero?.id === albero.id);
  const nota = s && notaConsigliate(s);
  return nota ? <p class="rep-nota">{nota}</p> : null;
}

function ComeLeggere() {
  return (
    <details class="rep-aiuto">
      <summary>Come leggere i numeri</summary>
      <ul>
        <li><strong>Da studiare</strong>: quante mosse tue ci sono da imparare. Quelle per cominciare sono le linee più comuni; il resto viene dopo, con calma.</li>
        <li><strong>La scelgono</strong>: quanto spesso i giocatori fanno queste mosse (solo quelle del tuo colore). Non dice quante volte vedrai la posizione: dipende anche dall’avversario.</li>
        <li><strong>Solidità</strong>: di quanto cambia per te la valutazione del computer tra l’inizio della partita e la posizione dopo le mosse di partenza. Non dice chi sta meglio. «Quasi invariata» vuol dire che cambia poco. Il valore in pedoni è nei dettagli.</li>
      </ul>
    </details>
  );
}

/** Le mosse di partenza e la posizione a cui portano; niente se i dati non le hanno. */
type Base = Pick<AlberoUnito, 'id' | 'color' | 'key' | 'label' | 'firstMove' | 'metrics'>;

function Partenza({ albero, c }: { albero: Base; c: Contenuto }) {
  const linea = lineaDiPartenza(albero, c.aperture);
  if (!linea) return null;
  return <p class="rep-linea" data-testid="rep-linea"><MosseCompatte uci={linea} notazione={impostazioni.value.notazione} /></p>;
}

function Cima({ albero, c, children }: { albero: Base; c: Contenuto; children?: ComponentChildren }) {
  const linea = lineaDiPartenza(albero, c.aperture);
  const lato = albero.color === 'b' ? 'nero' : 'bianco';
  return (
    <div class="rep-cima">
      {linea && (
        <Miniatura
          fen={mosseDi(linea).at(-1)!.fen}
          orientamento={lato}
          etichetta={`Posizione dopo le mosse di partenza, ${lato} in basso`}
        />
      )}
      <div class="rep-cima-testo">
        <h3 class="scheda-titolo rep-nome" tabIndex={-1}><Nome albero={albero} c={c} /></h3>
        {children}
        <Partenza albero={albero} c={c} />
      </div>
    </div>
  );
}

/** «Sceglila se…», poi al massimo due pro e due contro: tutto ricavato dai numeri pubblicati (`repertorio-testi`). */
function ProContro({ proposta, c }: { proposta: PropostaUnita; c: Contenuto }) {
  const t = testiProposta(proposta, (id) => {
    const voce = c.indice?.trees.find((x) => x.id === id);
    return voce ? nomeAlbero(voce, c.aperture).nome : id;
  });
  // Senza pro, i contro non stanno da soli sotto «Contro».
  const contro = t.pro.length > 0 ? 'Contro' : 'Da sapere';
  return (
    <>
      <p class="rep-sceglila" data-testid="rep-sceglila">{t.sceglila}</p>
      {t.pro.length + t.contro.length > 0 && (
        <ul class="rep-procontro">
          {t.pro.map((x) => <li key={x}><strong>Pro</strong> {x}</li>)}
          {t.contro.map((x) => <li key={x}><strong>{contro}</strong> {x}</li>)}
        </ul>
      )}
    </>
  );
}

interface PropsScegli { albero: VoceIndiceRepertorio; c: Contenuto; azioni: Azioni; dopo: string; breve?: boolean }

function Scegli({ albero, c, azioni, dopo, breve }: PropsScegli) {
  if (c.scelti === null) return null;
  if (c.scelti.some((s) => s.albero?.id === albero.id)) {
    return <p class="rep-scelto" data-testid="rep-scelto" tabIndex={-1}><Icona nome="spunta" dimensione={20} />Nel tuo repertorio</p>;
  }
  // Con un repertorio già scelto per quel colore l'azione principale è allenarsi.
  const giaScelto = c.scelti.some((s) => s.record.color === albero.color);
  return (
    <Pulsante
      variante={breve || giaScelto ? 'secondario' : 'primario'}
      onClick={() => azioni.scegliAlbero(albero, dopo)}
      aria-label={`${breve ? 'Scegli' : 'Scegli questo repertorio'}: ${nomeAlbero(albero, c.aperture).nome}`}
      data-testid="rep-scegli"
    >
      Scegli
    </Pulsante>
  );
}

const indirizzo = (a: Pick<AlberoUnito, 'id'>) => `#/repertorio/${a.id}`;
const vaiAlDettaglio = (e: MouseEvent) => { if (clicSemplice(e)) dallElenco = true; };

function Carta({ albero, proposta, c, azioni }: { albero: VoceIndiceRepertorio; proposta?: PropostaUnita; c: Contenuto; azioni: Azioni }) {
  const nome = nomeAlbero(albero, c.aperture).nome;
  return (
    <li class={`scheda rep-carta ${proposta ? 'rep-proposta' : 'rep-altro'}`} data-albero={albero.id}>
      <Cima albero={albero} c={c} />
      {proposta && <ProContro proposta={proposta} c={c} />}
      <Indicatori albero={albero} />
      <NotaConsigliate albero={albero} c={c} />
      <div class="rep-azioni">
        <Scegli albero={albero} c={c} azioni={azioni} breve={!proposta} dopo={`.rep-carta:not(.rep-mio)[data-albero="${albero.id}"] .rep-scelto`} />
        <Pulsante variante="testuale" href={indirizzo(albero)} onClick={vaiAlDettaglio} aria-label={`Vedi dettagli: ${nome}`} data-testid="rep-dettagli">Dettagli</Pulsante>
      </div>
    </li>
  );
}

function Anello({ quota }: { quota: number }) {
  return (
    <svg class="rep-anello" viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
      <circle cx="18" cy="18" r="15.9" class="rep-anello-fondo" />
      {quota > 0 && <circle cx="18" cy="18" r="15.9" class="rep-anello-pieno" stroke-dasharray={`${quota * 100} 100`} transform="rotate(-90 18 18)" />}
    </svg>
  );
}

/** Dopo aver tolto un repertorio il fuoco va qui: con nessuno scelto la sezione «Il mio repertorio» non c'è. */
const TITOLO_MIO = '.rep .intro';

function Mio({ s, c, azioni }: { s: Scelto; c: Contenuto; azioni: Azioni }) {
  const notazione = impostazioni.value.notazione;
  const a = s.albero;
  if (!a) {
    return (
      <li class="scheda rep-carta">
        <p>Questo repertorio non c’è più nei dati dell’app. I tuoi progressi restano salvati.</p>
        <div class="rep-azioni"><Pulsante onClick={() => azioni.togliScelto(s, TITOLO_MIO)} aria-label={`Togli: ${nomePerduto(s, c)}`}>Togli</Pulsante></div>
      </li>
    );
  }
  const p = c.imparate.get(a.id);
  const quota = p && p.totali > 0 ? p.fatte / p.totali : 0;
  const nome = nomeAlbero(a, c.aperture).nome;
  return (
    <li class="scheda rep-carta rep-mio" data-albero={a.id} data-testid="rep-mio">
      <Cima albero={a} c={c}>
        {a.color === 'b' && <p class="rep-nota">{contro(a.firstMove, notazione)}</p>}
      </Cima>
      {p && (
        <div class="rep-mio-testa">
          <Anello quota={quota} />
          <p class="rep-nota">{Math.round(quota * 100)}% imparato ({p.fatte} di {p.totali} linee)</p>
        </div>
      )}
      {(p?.avviso || s.motivo) && <p class="rep-nota">{p?.avviso ?? AVVISI[s.motivo!]}</p>}
      {notaConsigliate(s) && <p class="rep-nota" data-testid="rep-nota-consigliate">{notaConsigliate(s)}</p>}
      <div class="rep-azioni">
        <Pulsante variante="testuale" href={`${indirizzo(a)}/albero`} aria-label={`Albero delle linee: ${nome}`} data-testid="rep-albero">Albero delle linee</Pulsante>
        <Pulsante variante="testuale" href={indirizzo(a)} onClick={vaiAlDettaglio} aria-label={`Vedi dettagli: ${nome}`}>Vedi dettagli</Pulsante>
        <Pulsante variante="testuale" onClick={() => azioni.togliScelto(s, TITOLO_MIO)} aria-label={`Togli: ${nome}`} data-testid="rep-togli">Togli</Pulsante>
      </div>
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
  if (riprovo === 'in-corso') return <StatoCaricamento etichetta="Riprovo a leggere il repertorio" />;
  const frase = c.guasto.di === 'dati' ? fraseErrore(c.guasto.errore) : 'Non riesco a leggere il tuo repertorio su questo dispositivo. Riprova.';
  return (
    <div ref={blocco}>
      <StatoErrore frase={riprovo === 'fatto' ? `Ho riprovato, ma non ci riesco ancora. ${frase}` : frase} tornaA={null} onRiprova={onRiprova} />
    </div>
  );
}

function Altri({ chiave, contro: prima, alberi, c, azioni }: { chiave: string; contro: string | undefined; alberi: VoceIndiceRepertorio[]; c: Contenuto; azioni: Azioni }) {
  // Con il Nero c'è un «Mostra altri» per ogni prima mossa: il nome accessibile dice quale.
  const san = prima ? giocaMosse([prima])[0]?.san : undefined;
  const testo = `Mostra altri ${alberi.length - ALTRI_IN_VISTA} repertori`;
  const [, setGiro] = useState(0);
  const lista = useRef<HTMLUListElement>(null);
  const fuoco = useRef(false);
  const tutti = aperti.has(chiave) || alberi.length <= ALTRI_IN_VISTA + 1;
  // Il pulsante sparisce: il fuoco passa al primo dei repertori appena mostrati.
  useEffect(() => {
    if (!fuoco.current) return;
    fuoco.current = false;
    lista.current?.children[ALTRI_IN_VISTA]?.querySelector<HTMLElement>('.rep-nome')?.focus({ preventScroll: true });
  });
  return (
    <>
      <ul class="rep-lista rep-griglia" ref={lista}>
        {(tutti ? alberi : alberi.slice(0, ALTRI_IN_VISTA)).map((t) => <Carta key={t.id} albero={t} c={c} azioni={azioni} />)}
      </ul>
      {!tutti && (
        <Pulsante
          onClick={() => { aperti.add(chiave); fuoco.current = true; setGiro((n) => n + 1); }}
          aria-label={san ? `${testo} contro 1. ${etichettaMosse([san], impostazioni.value.notazione)}` : undefined}
          data-testid="rep-mostra-altri"
        >
          {testo}
        </Pulsante>
      )}
    </>
  );
}

// ---- Elenco ---------------------------------------------------------------------------------------

type Riprovo = 'no' | 'in-corso' | 'fatto';
interface PropsVista { c: Contenuto; onCambia: (s: Scelto[]) => Promise<void>; onRiprova: () => void; riprovo: Riprovo }

function Elenco({ c, onCambia, onRiprova, riprovo }: PropsVista) {
  const [colore, setColore] = useState<Color>(() => coloreScelto ?? (impostazioni.value.colore === 'b' ? 'b' : 'w'));
  const azioni = useAzioni(c, onCambia);
  const notazione = impostazioni.value.notazione;
  const lato = colore === 'w' ? 'Bianco' : 'Nero';
  useEffect(() => { document.title = `${testo('nav.aperture')} · Scacchi Aperture`; }, []);
  useEffect(() => {
    if (!dallElenco) return;
    dallElenco = false;
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, []);

  const miei = (c.scelti ?? []).filter((s) => s.record.color === colore);
  const alberi = (c.indice?.trees ?? []).filter((t) => t.color === colore);
  const scelti = new Set((c.scelti ?? []).map((x) => x.record.treeId));
  const proposte = alberi.flatMap((albero) => {
    const proposta = c.indice!.proposals.find((p) => p.treeId === albero.id);
    return proposta ? [{ albero, proposta }] : [];
  }).sort((a, b) => a.proposta.order - b.proposta.order);
  // Con il Nero un gruppo per ogni prima mossa del Bianco.
  const mosse = colore === 'w' ? [undefined] : ['e2e4', 'd2d4', ...new Set(alberi.map((t) => t.firstMove).filter((m) => m !== 'e2e4' && m !== 'd2d4'))];
  const gruppi = mosse.map((mossa) => {
    const delGruppo = (t: VoceIndiceRepertorio) => colore === 'w' || t.firstMove === mossa;
    const sue = proposte.filter((p) => delGruppo(p.albero));
    // Le aperture generiche (`listed` falso) si vedono solo a chi le ha già scelte.
    const altri = alberi.filter((t) => delGruppo(t) && !sue.some((p) => p.albero === t) && (t.listed || scelti.has(t.id)))
      .sort((a, b) => b.metrics.popularity - a.metrics.popularity);
    return { mossa, proposte: sue, altri };
  }).filter((g) => g.proposte.length + g.altri.length > 0);

  return (
    <div class="rep" data-testid="repertorio">
      <div class="rep-testa">
        <h1 id="titolo-pagina" tabIndex={-1}>{testo('nav.aperture')}</h1>
        <a class="pulsante pulsante-testuale rep-esplora" href="#/esplora">{testo('aperture.esplora')}</a>
      </div>
      <p class="intro" tabIndex={-1}>
        {INTRO.repertorio}
        {c.scelti !== null && miei.length === 0 && <span data-testid="rep-vuoto"> Con il {lato} non ne hai ancora nessuno.</span>}
      </p>
      <Segmentato
        opzioni={[{ valore: 'w', etichetta: 'Bianco' }, { valore: 'b', etichetta: 'Nero' }]}
        valore={colore}
        onCambia={(v) => { coloreScelto = v as Color; setColore(v as Color); }}
        etichetta="Colore del repertorio"
      />

      {(c.scelti === null || miei.length > 0) && (
        <section aria-labelledby="rep-mio-t" class="rep-sezione">
          <h2 id="rep-mio-t" tabIndex={-1}>Il mio repertorio</h2>
          {c.scelti === null
            ? <Guasto c={c} onRiprova={onRiprova} riprovo={riprovo} />
            : <ul class="rep-lista">{miei.map((s) => <Mio key={s.record.id} s={s} c={c} azioni={azioni} />)}</ul>}
        </section>
      )}

      <section aria-labelledby="rep-proposte-t" class="rep-sezione">
        <h2 id="rep-proposte-t" tabIndex={-1}>Proposte</h2>
        {alberi.length === 0 ? (
          <StatoNonDisponibile testo={`Le proposte con il ${lato} non sono ancora disponibili.`} />
        ) : (
          <>
            {gruppi.filter((g) => g.proposte.length > 0).map((g) => (
              <div key={g.mossa ?? ''} class="rep-gruppo">
                {g.mossa && <h3 class="rep-contro">{contro(g.mossa, notazione)}</h3>}
                <ul class="rep-lista rep-griglia">{g.proposte.map((p) => <Carta key={p.albero.id} albero={p.albero} proposta={p.proposta} c={c} azioni={azioni} />)}</ul>
              </div>
            ))}
            <ComeLeggere />
          </>
        )}
      </section>

      {gruppi.some((g) => g.altri.length > 0) && (
        <section aria-labelledby="rep-altri-t" class="rep-sezione">
          <h2 id="rep-altri-t">Altre aperture</h2>
          <p class="rep-nota">Dalla più popolare.</p>
          {gruppi.filter((g) => g.altri.length > 0).map((g) => (
            <div key={g.mossa ?? ''} class="rep-gruppo">
              {g.mossa && <h3 class="rep-contro">{contro(g.mossa, notazione)}</h3>}
              <Altri chiave={`${colore}:${g.mossa ?? ''}`} contro={g.mossa} alberi={g.altri} c={c} azioni={azioni} />
            </div>
          ))}
        </section>
      )}
      {/* Ultimo della pagina e ancorato in basso: intero sopra la barra a qualunque altezza si sia scelto. */}
      {miei.some((s) => s.albero) && (
        <div class="rep-avvio">
          <Pulsante variante="primario" href={hashAllenamento({ modo: 'piano' })} data-testid="rep-allenati">Inizia ad allenarti</Pulsante>
        </div>
      )}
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
        <StatoNonDisponibile testo="Questo repertorio non è disponibile." />
      </div>
    );
  }
  const proposta = c.indice?.proposals.find((p) => p.treeId === albero.id);
  return (
    <div class="rep rep-dettaglio" data-testid="rep-dettaglio">
      <header>
        {torna}
        <h1 id="titolo-pagina" tabIndex={-1} class="rep-nome"><Nome albero={albero} c={c} /></h1>
        <p class="rep-categoria">
          {albero.color === 'w' ? 'Con il Bianco' : <>Con il Nero. {contro(albero.firstMove, impostazioni.value.notazione)}</>}
        </p>
        <Partenza albero={albero} c={c} />
      </header>
      {proposta && <ProContro proposta={proposta} c={c} />}
      <Indicatori albero={albero} conPedoni />
      <NotaConsigliate albero={albero} c={c} />
      <ComeLeggere />
      <Guasto c={c} onRiprova={onRiprova} riprovo={riprovo} />
      <Pulsante class="rep-vai-albero" href={`${indirizzo(albero)}/albero`} onClick={segnaDettaglio} data-testid="rep-albero">Albero delle linee</Pulsante>
      <Obiettivo albero={albero} aperture={c.aperture} />
      <div class="rep-azioni rep-azione-fissa">
        <Scegli albero={albero} c={c} azioni={azioni} dopo=".rep-azione-fissa .rep-scelto" />
        {c.scelti?.filter((s) => s.albero?.id === albero.id).map((s) => (
          <Pulsante key={s.record.id} onClick={() => azioni.togliScelto(s, '.rep-azione-fissa [data-testid="rep-scegli"]')} aria-label={`Togli: ${nomeAlbero(albero, c.aperture).nome}`} data-testid="rep-togli">Togli</Pulsante>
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
    <section class="rep-piano" aria-label="Obiettivo e piani" data-testid="rep-piano">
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
            etichetta={`Posizione del repertorio, ${albero.color === 'b' ? 'nero' : 'bianco'} in basso`}
          />
          {anteprima.attiva && (
            <div class="anteprima-barra">
              <span class="anteprima-segno" role="status">Anteprima</span>
              <Pulsante onClick={anteprima.ripristina} data-testid="rep-ripristina">Ripristina</Pulsante>
            </div>
          )}
        </div>
      )}
      {piano.stato === 'pronto' && piano.piano ? (
        <div>
          <PannelloSpiegazioni
            titolo="Obiettivo e piani"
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
          <h2>Obiettivo e piani</h2>
          {piano.stato === 'carico' && <StatoCaricamento />}
          {piano.stato === 'pronto' && <StatoNonDisponibile testo="Scheda non ancora disponibile per questa apertura" />}
          {piano.stato === 'errore' && <StatoErrore frase={fraseErrore(piano.errore)} tornaA={null} onRiprova={() => setTentativo(tentativo + 1)} />}
        </div>
      )}
    </section>
  );
}
