// Albero delle linee (DESIGN 3.6; V1-042), `#/repertorio/<id albero>/albero`: rami che si aprono, stato delle schede,
// posizione con la spiegazione e «Cambia mossa». Mosse, frequenze, valutazioni, nomi e spiegazioni vengono dai dati.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { applicaUci, uciToSan } from '../core/chess';
import type { Level, Opening, PositionRecord, AlberoUnito } from '../core/model/types';
import { INITIAL_FEN, partiteMossa, type LeafReason } from '../core/repertoire';
import { statisticheDi } from '../core/statistiche-fasce';
import { partiteContate } from '../app/filtro-partite';
import { dati } from '../data';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Approfondimento } from '../ui/Approfondimento';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Icona } from '../ui/Icona';
import { Miniatura } from '../ui/Miniatura';
import { MossaSan } from '../ui/MossaSan';
import { descriviSan, testoVisibileSan, type Notazione } from '../ui/notazione';
import { PannelloSpiegazioni } from '../ui/PannelloSpiegazioni';
import { Scacchiera } from '../ui/Scacchiera';
import { FoglioInferiore } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';
import { etichettaValutazione, testoValutazione } from '../ui/valutazione';
import { alternativeAlla, chiaviApertura, consigliata, diverse, rami, statiSchede, type Alternative, type StatoNodo, type Voce } from './albero-dati';
import { clicSemplice, fraseErrore, nomeDi, useTitolo } from './esplora-comune';
import { alternative, datoValutazione, lineeConcrete } from './posizione-dati';
import { AVVISI, cambiaMossa, leggiScelti, nomeAlbero, notaConsigliate, ripristinaConsigliate, type Scelto } from './repertorio-dati';
import { erroreLieve } from '../ui/spiegazioni';
import './albero.css';

const FOGLIE: Record<LeafReason, string> = {
  copertura: 'nessun’altra mossa dell’avversario da preparare',
  profondita: 'raggiunto il numero massimo di mosse',
  'dati-insufficienti': 'dati insufficienti, troppo poche partite',
  'analisi-non-disponibile': 'analisi non disponibile',
};
const STATI: Record<StatoNodo, string> = { nuova: 'nuova', studio: 'in studio', imparata: 'imparata' };

/** Rami aperti e riga scelta di ogni albero: si ritrovano tornando indietro. */
const memoria = new Map<string, { aperti: Set<string>; scelta: string }>();

/** Largo = albero a sinistra, scacchiera e spiegazione a destra. */
const LARGO = '(min-width: 900px) and (min-height: 501px)';
function useLargo(): boolean {
  const [si, setSi] = useState(() => window.matchMedia(LARGO).matches);
  useEffect(() => {
    const mq = window.matchMedia(LARGO);
    const aggiorna = () => setSi(mq.matches);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  return si;
}

interface Riga {
  i: number;
  id: string;
  livello: number;
  padre: string | null;
  posto: number;
  quanti: number;
  figli: Voce[];
}

interface Info {
  uci: string;
  san: string;
  fen: string;
  fenPrima: string;
  /** «3.» per il Bianco, «3…» per il Nero. */
  numero: string;
  mia: boolean;
  /** Solo per le risposte dell'avversario; si riempie quando le partite della posizione sono lette. */
  freq?: number;
  /** Le fasce contate nella percentuale. */
  fasce?: Level[];
  errore: boolean;
  /** Mai nomi misti: il nome intero italiano, oppure la famiglia in italiano con l'intero originale accanto. */
  variante?: { nome: string; inglese: boolean; originale?: string };
}

/** Ciò che serve di ogni nodo (tranne la radice): posizione, mossa, frequenza e nome della variante. */
function informazioni(albero: AlberoUnito, aperture: readonly Opening[], nomeRadice: string): Info[] {
  const nomi = new Map<string, Opening>();
  for (const o of aperture) if (!nomi.has(o.key) || (o.nameIt && !nomi.get(o.key)!.nameIt)) nomi.set(o.key, o);
  const famiglie = new Map(aperture.filter((o) => o.nameIt && o.name === o.family).map((o) => [o.family, o.nameIt!]));
  const variante = (o: Opening): NonNullable<Info['variante']> => {
    if (o.nameIt) return { nome: o.nameIt, inglese: false };
    const famiglia = famiglie.get(o.family);
    return famiglia ? { nome: famiglia, inglese: false, originale: o.name } : { nome: o.name, inglese: true };
  };
  const fen: string[] = [INITIAL_FEN];
  const ultimoNome: string[] = [nomeRadice];
  const out: Info[] = [];
  albero.nodes.forEach((n, i) => {
    if (n.parent === undefined) return;
    const p = albero.nodes[n.parent]!;
    fen[i] = applicaUci(fen[n.parent]!, n.via!);
    const mia = (albero.color === 'w') === (n.ply % 2 === 1);
    const opp = mia ? undefined : p.opp?.find((m) => m.uci === n.via);
    const apertura = nomi.get(n.key);
    const nome = apertura ? nomeDi(apertura) : undefined;
    const nuovo = nome !== undefined && nome !== ultimoNome[n.parent];
    ultimoNome[i] = nome ?? ultimoNome[n.parent]!;
    out[i] = {
      uci: n.via!, san: uciToSan(fen[n.parent]!, n.via!), fen: fen[i]!, fenPrima: fen[n.parent]!,
      numero: n.ply % 2 === 1 ? `${(n.ply + 1) / 2}.` : `${n.ply / 2}…`,
      mia, errore: opp?.cls === 'errore-utile',
      ...(nuovo ? { variante: variante(apertura!) } : {}),
    };
  });
  return out;
}

/**
 * La percentuale di una risposta: su tutte le partite delle fasce che hanno la posizione, mai quella dell'albero, che viene
 * dalla fascia più bassa di ogni mossa (risposte vicine verrebbero da giocatori diversi). `null` = dato non disponibile.
 */
export function quotaRisposta(record: PositionRecord | null | undefined, uci: string): { freq: number; fasce: Level[] } | null {
  const somma = statisticheDi(record, 'tutti');
  if (!somma || somma.games <= 0) return null;
  const games = partiteMossa({ ...somma, src: somma.src.join(' ') }, uci, false);
  return games === undefined ? null : { freq: games / somma.games, fasce: somma.fasce };
}

const percento = (q: number): string => (q < 0.01 ? 'meno dell’1%' : `${Math.round(q * 100)}%`);

interface Schede { stato: ReturnType<typeof statiSchede> }

export interface PropsAlbero {
  albero: AlberoUnito;
  /** Il repertorio scelto con questo albero: solo con lui si possono cambiare mosse e allenare. */
  scelto: Scelto | undefined;
  aperture: readonly Opening[];
  onCambia: (s: Scelto[]) => Promise<void>;
}

export function Albero({ albero, scelto, aperture, onCambia }: PropsAlbero) {
  const largo = useLargo();
  const imp = impostazioni.value;
  const nome = nomeAlbero(albero, aperture).nome;
  useTitolo(`Linee: ${nome}`);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const senzaQuote = useMemo(() => informazioni(albero, aperture, nome), [albero, aperture]);
  const voci = useMemo(() => rami(albero.nodes), [albero]);
  const tutte = useMemo(() => {
    const out: Voce[] = [];
    const giro = (v: Voce[]) => v.forEach((x) => { out.push(x); giro(x.figli); });
    giro(voci);
    return out;
  }, [voci]);

  // Predefinito: aperta la linea principale.
  const [vista, setVista] = useState(() => memoria.get(albero.id) ?? {
    aperti: new Set(tutte.filter((v) => v.figli.length > 0 && albero.nodes[v.i]!.main).map((v) => v.id)),
    scelta: tutte[0]?.id ?? '',
  });
  useEffect(() => { memoria.set(albero.id, vista); }, [vista]);

  const perId = useMemo(() => new Map(tutte.map((v) => [v.id, v])), [tutte]);
  const scelta = perId.get(vista.scelta) ?? tutte[0];

  const visibili: Riga[] = [];
  const raccogli = (v: Voce[], livello: number, padre: string | null) => v.forEach((x, k) => {
    visibili.push({ i: x.i, id: x.id, livello, padre, posto: k + 1, quanti: v.length, figli: x.figli });
    if (vista.aperti.has(x.id)) raccogli(x.figli, livello + 1, x.id);
  });
  raccogli(voci, 1, null);

  // Le percentuali si leggono dalle posizioni, solo per le righe che si vedono.
  const [lette, setLette] = useState<ReadonlyMap<string, PositionRecord | null>>(new Map());
  const servono = [...new Set([...visibili.map((r) => r.i), ...(scelta ? [scelta.i] : [])]
    .filter((i) => !senzaQuote[i]!.mia).map((i) => albero.nodes[albero.nodes[i]!.parent!]!.key))].filter((k) => !lette.has(k));
  useEffect(() => {
    if (servono.length === 0) return;
    let vivo = true;
    // Ciò che non si legge resta senza percentuale: nessun numero di ripiego.
    void Promise.all(servono.map(async (k) => [k, await dati().posizione(k).catch(() => null)] as const)).then((nuove) => {
      if (vivo) setLette((prima) => new Map([...prima, ...nuove]));
    });
    return () => { vivo = false; };
  }, [servono.join('|')]);
  const info = senzaQuote.map((m, i) => (m.mia ? m : { ...m, ...quotaRisposta(lette.get(albero.nodes[albero.nodes[i]!.parent!]!.key), m.uci) }));

  const radice = useRef<HTMLUListElement>(null);
  const daFocalizzare = useRef<string | null>(null);
  useEffect(() => {
    if (daFocalizzare.current === null) return;
    // Dopo «Cambia mossa» la voce compare solo con l'albero ricalcolato: si aspetta che ci sia.
    const el = radice.current?.querySelector<HTMLElement>(`[data-id="${daFocalizzare.current}"]`);
    if (!el) return;
    daFocalizzare.current = null;
    el.focus({ preventScroll: true });
    // Lo spazio per la posizione ancorata in alto lo dà `scroll-margin` della riga.
    el?.querySelector('.alb-riga')?.scrollIntoView?.({ block: 'nearest' });
  });

  const scegli = (id: string, fuoco = false) => {
    if (fuoco) daFocalizzare.current = id;
    setVista((v) => ({ ...v, scelta: id }));
  };
  const apri = (id: string, aperto: boolean) => setVista((v) => {
    const aperti = new Set(v.aperti);
    if (aperto) aperti.add(id); else aperti.delete(id);
    // Chiudendo un ramo che contiene la riga scelta, la scelta sale sulla sua testa.
    const dentro = !aperto && v.scelta !== id && discendente(perId.get(id), v.scelta);
    return { aperti, scelta: dentro ? id : v.scelta };
  });
  const tutti = (aperto: boolean) => setVista((v) => ({
    aperti: new Set(aperto ? tutte.filter((x) => x.figli.length > 0).map((x) => x.id) : []),
    scelta: aperto || voci.some((x) => x.id === v.scelta) ? v.scelta : voci[0]?.id ?? '',
  }));

  // Tastiera dell'albero (schema WAI-ARIA): frecce, Home, Fine, Invio e spazio.
  const tasti = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const id = (e.target as HTMLElement).dataset['id'];
    const k = visibili.findIndex((r) => r.id === id);
    if (k < 0) return;
    const r = visibili[k]!;
    const aperto = vista.aperti.has(r.id);
    const vai = (riga: Riga | undefined) => { if (riga) scegli(riga.id, true); };
    if (e.key === 'ArrowDown') vai(visibili[k + 1]);
    else if (e.key === 'ArrowUp') vai(visibili[k - 1]);
    else if (e.key === 'Home') vai(visibili[0]);
    else if (e.key === 'End') vai(visibili.at(-1));
    else if (e.key === 'ArrowRight') { if (r.figli.length && !aperto) apri(r.id, true); else if (r.figli.length) vai(visibili[k + 1]); }
    else if (e.key === 'ArrowLeft') { if (r.figli.length && aperto) apri(r.id, false); else vai(visibili.find((x) => x.id === r.padre)); }
    else if (e.key === 'Enter' || e.key === ' ') { if (r.figli.length) apri(r.id, !aperto); scegli(r.id); }
    else return;
    e.preventDefault();
    e.stopPropagation();
  };

  // Stato delle schede: se l'archivio non si legge non si inventa «nuova», non si mostra.
  const [schede, setSchede] = useState<Schede | 'errore' | null>(null);
  useEffect(() => {
    let vivo = true;
    apriStorage().then((s) => Promise.all([s.cards.list(), s.reviews.list()])).then(
      ([c, r]) => { if (vivo) setSchede({ stato: statiSchede(c, r) }); },
      () => { if (vivo) setSchede('errore'); },
    );
    return () => { vivo = false; };
  }, [albero]);
  const statoDi = (i: number): StatoNodo | null => {
    const n = albero.nodes[i]!;
    if (!info[i]!.mia || n.parent === undefined || !schede || schede === 'errore') return null;
    return schede.stato(albero.color, albero.nodes[n.parent]!.key, n.via!);
  };

  const base = scelto?.consigliato ?? albero;
  const cambiate = scelto ? diverse(base, scelto.record.choices) : [];
  const mieCambiate = new Set(cambiate.map((c) => c.key));
  const cambiataIn = (i: number) => {
    const n = albero.nodes[i]!;
    return info[i]!.mia && n.my?.rule !== 'punizione' && n.parent !== undefined && albero.nodes[n.parent]!.my?.rule !== 'punizione' && mieCambiate.has(albero.nodes[n.parent!]!.key) && consigliata(base, albero.nodes[n.parent!]!.key) !== n.via;
  };

  const apertura = useMemo(() => chiaviApertura(base, aperture), [base, aperture]);
  const [cambio, setCambio] = useState<number | null>(null);
  const occupato = useRef(false);
  const [salvando, setSalvando] = useState(false);
  /** Salva, ricalcola e resta sulla stessa posizione con la nuova mossa. */
  const salva = async (lavoro: () => Promise<Scelto[]>, fatto: string, idPadre: string | null) => {
    setCambio(null);
    if (occupato.current) return;
    occupato.current = true;
    setSalvando(true);
    try {
      const nuovi = await lavoro();
      const nuovo = nuovi.find((s) => s.record.id === scelto!.record.id)?.albero;
      if (nuovo && idPadre !== null) {
        const id = figlioMio(nuovo, idPadre);
        if (id !== null) {
          const aperti = new Set(vista.aperti);
          const giro = (v: Voce[]): boolean => v.some((x) => x.id === id || (giro(x.figli) && !!aperti.add(x.id)));
          giro(rami(nuovo.nodes));
          memoria.set(albero.id, { aperti, scelta: id });
          daFocalizzare.current = id;
          setVista({ aperti, scelta: id });
        }
      }
      await onCambia(nuovi);
      mostraToast(fatto);
      // Il pulsante premuto sparisce con l'azione.
      if (idPadre === null) document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
    } catch {
      // Qualcosa può essere stato salvato lo stesso: si mostra quello che c'è davvero.
      const salvati = await apriStorage().then((s) => leggiScelti(s, dati())).catch(() => null);
      if (salvati) await onCambia(salvati);
      mostraToast('Non riesco a salvare la mossa. Riprova.');
    }
    occupato.current = false;
    setSalvando(false);
  };
  const scegliMossa = (i: number, uci: string | null) => {
    const p = albero.nodes[i]!.parent!;
    void salva(
      async () => cambiaMossa(await apriStorage(), dati(), scelto!.record, albero.nodes[p]!.key, uci),
      uci === null ? 'Sei tornato alla mossa consigliata' : 'Mossa cambiata. I progressi delle posizioni comuni restano.',
      cammino(albero, p),
    );
  };

  const lato = albero.color === 'b' ? 'nero' : 'bianco';
  const dettaglio = scelta && (
    <Scelta
      key={scelta.id}
      albero={albero}
      info={info}
      i={scelta.i}
      largo={largo}
      stato={statoDi(scelta.i)}
      azioni={scelto && info[scelta.i]!.mia && !scelto.motivo ? (
        apertura.has(albero.nodes[albero.nodes[scelta.i]!.parent!]!.key)
          ? (
            <p class="alb-nota" data-testid="alb-apertura">
              Questa mossa fa parte dell’apertura. Per giocare altro, <a href="#/repertorio">scegli un altro repertorio</a>.
            </p>
          )
          : albero.nodes[albero.nodes[scelta.i]!.parent!]!.my!.rule === 'punizione'
          ? <p class="alb-nota">L’avversario ha appena sbagliato: qui si gioca sempre la mossa più forte.</p>
          : (
            <>
              <Pulsante onClick={() => setCambio(scelta.i)} data-testid="alb-cambia">Cambia mossa</Pulsante>
              {cambiataIn(scelta.i) && <Pulsante variante="testuale" onClick={() => scegliMossa(scelta.i, null)} data-testid="alb-consigliata">Torna alla mossa consigliata</Pulsante>}
            </>
          )
      ) : null}
    />
  );

  const disegna = (v: Voce[], livello: number, padre: string | null) => v.map((x, k) => {
    const m = info[x.i]!;
    const n = albero.nodes[x.i]!;
    const aperto = vista.aperti.has(x.id);
    const st = statoDi(x.i);
    const testa = x.figli.length > 0;
    const etichetta = [
      `${m.numero} ${descriviSan(m.san)}`,
      m.mia ? 'tua mossa' : m.freq === undefined ? 'avversario' : `avversario, ${percento(m.freq)}`,
      m.errore && 'errore dell’avversario',
      cambiataIn(x.i) && 'scelta da te',
      st && STATI[st],
      m.variante?.nome,
      m.variante?.originale,
      n.leaf && `Linea terminata: ${FOGLIE[n.leaf]}`,
    ].filter(Boolean).join(', ');
    return (
      <li
        key={x.id}
        role="treeitem"
        class="alb-voce"
        data-id={x.id}
        aria-label={etichetta}
        aria-level={livello}
        aria-posinset={k + 1}
        aria-setsize={v.length}
        aria-selected={scelta?.id === x.id}
        aria-expanded={testa ? aperto : undefined}
        tabIndex={scelta?.id === x.id ? 0 : -1}
      >
        <div
          class={`alb-riga${m.mia ? ' alb-mia' : ''}`}
          onClick={(e) => {
            (e.currentTarget.parentElement as HTMLElement).focus({ preventScroll: true });
            scegli(x.id);
          }}
        >
          {testa ? (
            // Per tastiera e lettore di schermo il ramo si apre dalla voce (aria-expanded): questo è per dito e mouse.
            <span class="alb-apri" aria-hidden="true" data-testid="alb-apri" onClick={(e) => { e.stopPropagation(); apri(x.id, !aperto); }}>
              <Icona nome="freccia" dimensione={20} />
            </span>
          ) : <span class="alb-vuoto" />}
          <span class="alb-testo" aria-hidden="true">
            <span class="alb-mossa">
              <span class="alb-numero">{m.numero}</span> <MossaSan san={m.san} notazione={imp.notazione} />
            </span>
            {m.freq !== undefined && <span class="alb-freq">{percento(m.freq)}</span>}
            {m.errore && <span class="alb-segno">errore dell’avversario</span>}
            {cambiataIn(x.i) && <span class="alb-segno">scelta da te</span>}
            {st && <span class={`alb-stato alb-${st}`}><span class="alb-pallino" />{st === 'imparata' && <Icona nome="spunta" dimensione={16} />}{STATI[st]}</span>}
            {m.variante && (
              <span class="alb-variante" lang={m.variante.inglese ? 'en' : undefined}>
                {m.variante.nome}
                {m.variante.originale && <> <span class="alb-originale" lang="en">{m.variante.originale}</span></>}
              </span>
            )}
            {n.leaf && <span class="alb-foglia">Linea terminata: {FOGLIE[n.leaf]}</span>}
          </span>
        </div>
        {testa && aperto && <ul role="group">{disegna(x.figli, livello + 1, x.id)}</ul>}
      </li>
    );
  });

  return (
    <div class="alb" data-testid="albero">
      <header class="alb-cima">
        <a class="pulsante pulsante-testuale rep-indietro" href={`#/repertorio/${albero.id}`} onClick={(e) => indietro(e, albero.id)}>
          <Icona nome="freccia" dimensione={20} />
          {nome}
        </a>
        <h1 id="titolo-pagina" tabIndex={-1}>Albero delle linee</h1>
        <p class="alb-nota">
          {albero.color === 'w' ? 'Con il Bianco' : 'Con il Nero'}. Le tue mosse sono evidenziate; la percentuale dice quanto spesso è giocata la risposta.
        </p>
        {scelto ? (
          <div class="alb-azioni">
            <Pulsante variante="primario" href={`#/allenamento?repertorio=${scelto.record.id}`} data-testid="alb-allena">Allena questo repertorio</Pulsante>
            {cambiate.length > 0 && (
              <Pulsante onClick={() => void salva(async () => ripristinaConsigliate(await apriStorage(), dati(), scelto), 'Tornate le mosse consigliate', null)} data-testid="alb-ripristina-tutte">
                Torna alle mosse consigliate
              </Pulsante>
            )}
          </div>
        ) : <p class="alb-nota">Per cambiare le mosse e allenarti, prima scegli questo repertorio.</p>}
        {salvando && <StatoCaricamento etichetta="Aggiorno le linee" />}
        {scelto?.motivo && <p class="alb-avviso" role="status">{AVVISI[scelto.motivo]}</p>}
        {scelto && notaConsigliate(scelto) && <p class="alb-nota" data-testid="alb-nota-consigliate">{notaConsigliate(scelto)}</p>}
        {schede === 'errore' && <p class="alb-nota" role="status">Non riesco a leggere i tuoi progressi su questo dispositivo.</p>}
      </header>

      <div class="alb-lato">{dettaglio}</div>

      <div class="alb-elenco">
        <div class="alb-azioni">
          <Pulsante variante="testuale" onClick={() => tutti(true)}>Apri tutti i rami</Pulsante>
          <Pulsante variante="testuale" onClick={() => tutti(false)}>Chiudi i rami</Pulsante>
        </div>
        <ul role="tree" aria-label={`Linee di ${nome}, con il ${lato === 'nero' ? 'Nero' : 'Bianco'}`} class="alb-albero" ref={radice} onKeyDown={tasti}>
          {disegna(voci, 1, null)}
        </ul>
      </div>

      {cambio !== null && scelto && (
        <Cambia
          base={base}
          albero={albero}
          scelto={scelto}
          nodo={albero.nodes[cambio]!.parent!}
          info={info[cambio]!}
          onChiudi={() => setCambio(null)}
          onScegli={(uci) => scegliMossa(cambio, uci)}
        />
      )}
    </div>
  );
}

const discendente = (v: Voce | undefined, id: string): boolean => !!v?.figli.some((x) => x.id === id || discendente(x, id));

/** Cammino di mosse dalla radice al nodo, come `Voce.id`. */
function cammino(albero: AlberoUnito, i: number): string {
  const mosse: string[] = [];
  for (let n = albero.nodes[i]!; n.parent !== undefined; n = albero.nodes[n.parent]!) mosse.unshift(n.via!);
  return mosse.join(' ');
}

/** L'id della voce della mia mossa nella posizione raggiunta da `id`, nell'albero ricalcolato. */
function figlioMio(albero: AlberoUnito, id: string): string | null {
  let n = 0;
  for (const uci of id ? id.split(' ') : []) {
    n = albero.nodes.findIndex((x) => x.parent === n && x.via === uci);
    if (n < 0) return null;
  }
  const my = albero.nodes[n]!.my;
  return my ? `${id} ${my.uci}`.trim() : null;
}

/** Torna al dettaglio senza aggiungere voci alla cronologia. */
function indietro(e: MouseEvent, id: string): void {
  if (!clicSemplice(e)) return;
  e.preventDefault();
  if ((window.history.state as { daDettaglio?: boolean } | null)?.daDettaglio) window.history.back();
  else window.location.replace(`#/repertorio/${id}`);
}

// ---- La riga scelta: posizione e spiegazione ----------------------------------------------------

type Letti = { qui: PositionRecord | null; prima: PositionRecord | null } | 'carico' | Error;

interface PropsScelta {
  albero: AlberoUnito;
  info: Info[];
  i: number;
  largo: boolean;
  stato: StatoNodo | null;
  azioni: preact.ComponentChildren;
}

function Scelta({ albero, info, i, largo, stato, azioni }: PropsScelta) {
  const m = info[i]!;
  const n = albero.nodes[i]!;
  const imp = impostazioni.value;
  const lato = albero.color === 'b' ? 'nero' : 'bianco';
  const [foglio, setFoglio] = useState(false);
  const testo = `${m.numero} ${testoVisibileSan(m.san, imp.notazione)}`;
  const etichetta = `Posizione dopo ${m.numero} ${descriviSan(m.san)}, ${lato} in basso`;
  const riga = (
    <div class="alb-scelta-testo">
      <h2 class="alb-scelta-mossa"><span class="solo-lettori">Mossa scelta: </span>{m.numero} <MossaSan san={m.san} notazione={imp.notazione} /></h2>
      <p class="alb-nota">
        {m.mia ? 'Tua mossa' : m.freq === undefined ? 'Avversario' : `Avversario, ${percento(m.freq)}`}
        {stato && ` · ${STATI[stato]}`}
      </p>
      {n.leaf && <p class="alb-nota">Linea terminata: {FOGLIE[n.leaf]}</p>}
      {m.fasce && partiteContate(m.fasce) && <p class="alb-nota">{partiteContate(m.fasce)}</p>}
    </div>
  );
  if (largo) {
    return (
      <div class="alb-scelta">
        {riga}
        <div class="alb-azioni">{azioni}</div>
        <Spiegata albero={albero} m={m} chiave={n.key} chiavePrima={albero.nodes[n.parent!]!.key} latoMassimo={360} />
      </div>
    );
  }
  return (
    <div class="alb-scelta alb-compatta">
      <Miniatura fen={m.fen} orientamento={lato} stile={imp.stile} etichetta={etichetta} />
      <div class="alb-scelta-fianco">
        {riga}
        <div class="alb-azioni">
          <Pulsante onClick={() => setFoglio(true)} data-testid="alb-spiega">Spiegazione</Pulsante>
          {azioni}
        </div>
      </div>
      <FoglioInferiore aperto={foglio} titolo={testo} onChiudi={() => setFoglio(false)}>
        <Spiegata albero={albero} m={m} chiave={n.key} chiavePrima={albero.nodes[n.parent!]!.key} latoMassimo={280} />
      </FoglioInferiore>
    </div>
  );
}

/** Scacchiera (con le linee animate) e pannello della spiegazione della mossa. */
function Spiegata({ albero, m, chiave, chiavePrima, latoMassimo }: { albero: AlberoUnito; m: Info; chiave: string; chiavePrima: string; latoMassimo: number }) {
  const imp = impostazioni.value;
  const [letti, setLetti] = useState<Letti>('carico');
  const [tentativo, setTentativo] = useState(0);
  const anteprima = useAnteprimaLinea(m.fen);
  const tavola = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let vivo = true;
    setLetti('carico');
    Promise.all([dati().posizione(chiave), dati().posizione(chiavePrima)]).then(
      ([qui, prima]) => { if (vivo) setLetti({ qui, prima }); },
      (e: Error) => { if (vivo) setLetti(e); },
    );
    return () => { vivo = false; };
  }, [chiave, chiavePrima, tentativo]);

  const lato = albero.color === 'b' ? 'nero' : 'bianco';
  const ok = typeof letti === 'object' && !(letti instanceof Error) ? letti : null;
  const spiegazione = ok?.prima?.explanations?.[m.uci] ?? null;
  const valutazione = datoValutazione(ok?.qui?.eval?.pvs[0]);
  const altre = ok ? alternative(m.fenPrima, ok.prima?.eval, m.uci) : [];
  const linee = ok ? lineeConcrete(m.fen, ok.qui?.eval) : [];
  const mostra = (l: Parameters<typeof anteprima.mostra>[0]) => { tavola.current?.scrollIntoView?.({ block: 'nearest' }); anteprima.mostra(l); };
  return (
    <div class="alb-spiegata">
      <div class="alb-tavola" ref={tavola}>
        <Scacchiera
          {...anteprima.proprieta}
          orientamento={lato}
          ultimaMossa={anteprima.attiva ? undefined : m.uci}
          bloccata
          tastiera={false}
          stile={imp.stile}
          latoMassimo={latoMassimo}
          etichetta={`Scacchiera, ${lato} in basso`}
        />
        {anteprima.attiva && (
          <div class="anteprima-barra">
            <span class="anteprima-segno" role="status">Anteprima</span>
            <Pulsante onClick={anteprima.ripristina}>Ripristina</Pulsante>
          </div>
        )}
      </div>
      {letti === 'carico' && <StatoCaricamento />}
      {letti instanceof Error && <StatoErrore frase={fraseErrore(letti)} tornaA={null} onRiprova={() => setTentativo(tentativo + 1)} />}
      {ok && (
        <>
          <p class="alb-nota" data-testid="alb-valutazione">{etichettaValutazione(valutazione)}</p>
          <PannelloSpiegazioni
            titolo={spiegazione?.type === 'errore-avversario' ? (erroreLieve(spiegazione) ? 'Spiegazione' : 'Perché non funziona') : 'Perché questa mossa'}
            spiegazione={spiegazione}
            contestoColore={albero.color}
            conValutazione={valutazione !== null}
            notazione={imp.notazione}
            modoIniziale={imp.spiegazione}
            forma="colonna"
            onLinea={mostra}
            lineaAttiva={anteprima.attiva}
            onRipristina={anteprima.ripristina}
            approfondimento={altre.length + linee.length > 0
              ? <Approfondimento alternative={altre} linee={linee} notazione={imp.notazione} onLinea={mostra} />
              : undefined}
          />
        </>
      )}
    </div>
  );
}

// ---- Cambia mossa -------------------------------------------------------------------------------

interface PropsCambia {
  base: AlberoUnito;
  albero: AlberoUnito;
  scelto: Scelto;
  /** Nodo della posizione in cui si cambia. */
  nodo: number;
  /** La mia mossa di ora. */
  info: Info;
  onChiudi: () => void;
  onScegli: (uci: string) => void;
}

function Cambia({ base, albero, scelto, nodo, info, onChiudi, onScegli }: PropsCambia) {
  const imp = impostazioni.value;
  const [stato, setStato] = useState<Alternative | 'carico' | Error>('carico');
  const [tentativo, setTentativo] = useState(0);
  useEffect(() => {
    let vivo = true;
    setStato('carico');
    alternativeAlla(base, albero, nodo, info.fenPrima, scelto.record.choices, { tolleranzaCp: imp.tolleranzaCp, maxMosse: imp.maxMosse }, dati()).then(
      (a) => { if (vivo) setStato(a); },
      (e: Error) => { if (vivo) setStato(e); },
    );
    return () => { vivo = false; };
  }, [tentativo]);
  const tolleranza = (imp.tolleranzaCp / 100).toLocaleString('it-IT');
  const senza = (k: number) => (k === 1 ? '1 altra mossa entro la tolleranza non si può offrire' : `${k} altre mosse entro la tolleranza non si possono offrire`);
  return (
    <FoglioInferiore aperto titolo="Cambia mossa" onChiudi={onChiudi}>
      <div class="alb-cambia" data-testid="alb-opzioni">
        <p>Al posto di <MossaSan san={info.san} notazione={imp.notazione} />. Le mosse proposte perdono al massimo {tolleranza} pedoni rispetto alla migliore del computer.</p>
        {stato === 'carico' && <StatoCaricamento etichetta="Cerco le altre mosse" />}
        {stato instanceof Error && <StatoErrore frase={fraseErrore(stato)} tornaA={null} onRiprova={() => setTentativo(tentativo + 1)} />}
        {typeof stato === 'object' && !(stato instanceof Error) && (
          <>
            {stato.offerte.length === 0 && <p role="status">In questa posizione non c’è un’altra mossa che si possa scegliere.</p>}
            <ul>
              {stato.offerte.map((o) => (
                <li key={o.uci}>
                  <button type="button" class="alb-opzione" data-uci={o.uci} onClick={() => onScegli(o.uci)}>
                    <span class="alb-mossa"><MossaSan san={o.san} notazione={imp.notazione} /></span>
                    <span>Giocata nel {percento(o.freq)} delle partite</span>
                    <span><span aria-hidden="true">Valutazione {testoValutazione(datoValutazione(o.valutazione))}</span><span class="solo-lettori">{etichettaValutazione(datoValutazione(o.valutazione))}</span></span>
                    {o.consigliata && <span class="alb-segno">consigliata</span>}
                  </button>
                </li>
              ))}
            </ul>
            {stato.offerte.length > 0 && partiteContate(stato.fasce) && <p class="alb-nota">{partiteContate(stato.fasce)}</p>}
            {stato.senzaDati > 0 && <p class="alb-nota" data-testid="alb-senza-dati">{senza(stato.senzaDati)}: mancano i dati per le linee che seguono.</p>}
          </>
        )}
      </div>
    </FoglioInferiore>
  );
}
