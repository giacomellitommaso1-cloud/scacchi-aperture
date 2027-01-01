// Scacchiera: Chessground (aspetto e gesti) + chess.js (regole). Nessun framework: il modulo `board`
// può importare solo core/chess, chessground e chess.js (SPEC 2). Il componente Preact è in `ui/Scacchiera.tsx`
// e carica questo file con `import()` (pezzo pigro, vedi index.ts).
import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Key } from 'chessground/types';
import {
  PEZZI_PROMOZIONE,
  annuncioMossa,
  applicaMossaUci,
  caseDaUci,
  coloreChessground,
  descrizioneMossaFreccia,
  destinazioni,
  etichetteCaselle,
  fraseErrore,
  giocaMossa,
  inScacco,
  latoAlTratto,
  latoScacchiera,
  mossaDaTesto,
  richiedePromozione,
  sanDaUci,
  spostaCursore,
  tipoSuonoMossa,
} from './logica';
import type { MossaUtente, PezzoPromozione, TastoDirezione, TipoSuono } from './logica';
import { disegnaSegni } from './segni';
import { creaSuoni } from './suoni';
import { alternaSegno, casaDaPunto, coloreDaTasti, disegnaSegniUtente, gestoDestro, segnoDaGesto } from './segni-utente';
import type { ColoreUtente, SegnoUtente } from './segni-utente';
import type { EsitoLinea } from './tipi';
import type { ControlloScacchiera, ProprietaScacchiera, TestiScacchiera } from './tipi';
import './scacchiera.css';

const PROMOZIONE: Record<PezzoPromozione, { nome: 'Q' | 'R' | 'N' | 'B'; ruolo: string }> = {
  q: { nome: 'Q', ruolo: 'queen' },
  r: { nome: 'R', ruolo: 'rook' },
  n: { nome: 'N', ruolo: 'knight' },
  b: { nome: 'B', ruolo: 'bishop' },
};

function movimentoRidotto(): boolean {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.movimento === 'ridotto'
  );
}

let contatoreIstanze = 0;
/** Scacchiera attiva (ultima toccata o con il focus): a livello di modulo, condivisa dalle istanze. */
let attiva: HTMLElement | null = null;
/** Funzioni che chiudono i campi mosse aperti (uno per scacchiera): se ne apre uno, gli altri si chiudono. */
const campiAperti = new Set<() => void>();

function elemento<K extends keyof HTMLElementTagNameMap>(tag: K, classe: string, padre?: HTMLElement): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  el.className = classe;
  padre?.appendChild(el);
  return el;
}

/** Monta la scacchiera dentro `contenitore`, con le parole di `testi`. Restituisce il controllo per aggiornarla e smontarla. */
export function montaScacchiera(contenitore: HTMLElement, iniziali: ProprietaScacchiera, testi: TestiScacchiera): ControlloScacchiera {
  let p = iniziali;
  let t = testi;
  const esterno = elemento('div', 'scacchiera', contenitore);
  esterno.dataset.testid = 'scacchiera';
  esterno.setAttribute('data-testid', 'scacchiera');
  const tavola = elemento('div', 'scacchiera-tavola', esterno);
  tavola.setAttribute('role', 'group');
  const annuncio = elemento('div', 'scacchiera-annuncio', esterno);
  annuncio.setAttribute('role', 'status');
  annuncio.setAttribute('aria-live', 'polite');
  // Descrizione a parole delle frecce e dei cerchi (DESIGN 6): solo per i lettori di schermo.
  const descrizioni = elemento('ul', 'scacchiera-annuncio', esterno);
  descrizioni.setAttribute('data-testid', 'descrizioni-segni');
  descrizioni.hidden = true;
  // Livello sopra le caselle (non intercetta i gesti): frecce e griglia delle 64 caselle per la tastiera.
  const sopra = elemento('div', 'scacchiera-sopra');
  const segni = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  segni.setAttribute('class', 'scacchiera-segni');
  segni.setAttribute('viewBox', '0 0 8 8');
  segni.setAttribute('aria-hidden', 'true');
  segni.setAttribute('focusable', 'false');
  // Segni dell'utente (V2-025): un secondo livello, sopra quello dell'app. Le due cose non si toccano.
  const segniUtente = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  segniUtente.setAttribute('class', 'scacchiera-segni scacchiera-segni-utente');
  segniUtente.setAttribute('viewBox', '0 0 8 8');
  segniUtente.setAttribute('aria-hidden', 'true');
  segniUtente.setAttribute('focusable', 'false');
  segniUtente.setAttribute('data-testid', 'segni-utente');
  sopra.append(segni, segniUtente);
  const griglia = elemento('div', 'scacchiera-caselle', sopra);
  griglia.setAttribute('role', 'grid');
  const celle: HTMLElement[] = [];
  for (let r = 0; r < 8; r++) {
    const riga = elemento('div', 'scacchiera-riga', griglia);
    riga.setAttribute('role', 'row');
    for (let c = 0; c < 8; c++) {
      const cella = elemento('div', 'scacchiera-cella', riga);
      cella.setAttribute('role', 'gridcell');
      cella.tabIndex = -1;
      celle.push(cella);
    }
  }
  const suoni = creaSuoni();

  // Posizione realmente mostrata (può precedere `p.fen` finché chi usa il componente non risponde).
  let fenMostrata = p.fen;
  let evidenziata: [Key, Key] | undefined;
  let mossaFatta = false;
  let promozione: { da: Key; a: Key } | null = null;
  let pannello: HTMLElement | null = null;
  let focusPrima: HTMLElement | null = null;
  let timerRifiuto: ReturnType<typeof setTimeout> | undefined;

  const cg: Api = Chessground(tavola, {
    fen: p.fen,
    orientation: coloreChessground(p.orientamento ?? 'bianco'),
    coordinates: true,
    coordinatesOnSquares: false,
    animation: { enabled: !movimentoRidotto(), duration: 200 },
    highlight: { lastMove: true, check: true },
    movable: { free: false, showDests: true, events: { after: (da, a) => dopoMossa(da, a) } },
    premovable: { enabled: false },
    // Senza "ghost": Chessground ne tiene sempre uno nascosto nel DOM (un 33° elemento `piece`); il design non lo richiede.
    draggable: { enabled: true, showGhost: false, distance: 3 },
    selectable: { enabled: true },
    drawable: { enabled: false },
    events: { select: () => aggiornaSelezione() },
  });
  tavola.appendChild(sopra);
  // Coordinate sempre fresche (V1-041). Chessground memorizza la posizione della scacchiera sullo schermo e la rilegge solo
  // se cambia la sua misura o se la pagina scorre: non se qualcosa sopra si allunga e la sposta. La si scarta all'inizio di
  // ogni gesto e, durante un trascinamento, a ogni movimento e al rilascio. In cattura: prima dei gestori di Chessground.
  // Il costo è una `getBoundingClientRect` per evento, solo mentre il dito è sulla scacchiera.
  const rinfresca = () => cg.state.dom.bounds.clear();
  const rinfrescaSeTrascina = () => {
    if (cg.state.draggable.current) rinfresca();
  };
  const INIZIO_GESTO = ['pointerdown', 'touchstart', 'mousedown'] as const;
  const DURANTE_GESTO = ['pointermove', 'touchmove', 'mousemove', 'pointerup', 'touchend', 'mouseup'] as const;
  for (const tipo of INIZIO_GESTO) tavola.addEventListener(tipo, rinfresca, { capture: true, passive: true });
  for (const tipo of DURANTE_GESTO) document.addEventListener(tipo, rinfrescaSeTrascina, { capture: true, passive: true });
  const idIstanza = ++contatoreIstanze;

  // Movimento ridotto: segue i cambi dopo la creazione (impostazione del sistema e impostazione dell'app).
  const queryMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const aggiornaMovimento = () => cg.set({ animation: { enabled: !movimentoRidotto() } });
  queryMovimento.addEventListener('change', aggiornaMovimento);
  const osservatoreMovimento = new MutationObserver(aggiornaMovimento);
  osservatoreMovimento.observe(document.documentElement, { attributes: true, attributeFilter: ['data-movimento'] });

  // Le caselle dei pallini non sanno di che colore sono: la classe `scura` la ricavo dalla posizione (colonna + riga dispari).
  const OPZIONI_BOARD: MutationObserverInit = { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] };
  const osservatoreBoard = new MutationObserver(() => colora());
  const osservatoreCaselle = new MutationObserver(() => {
    ancora(); // Chessground può svuotare il contenitore (ridisegno completo): i miei livelli tornano al loro posto
    const b = tavola.querySelector('cg-board');
    if (b) osservatoreBoard.observe(b, OPZIONI_BOARD); // idempotente se è lo stesso elemento
    colora();
  });
  function colora() {
    const board = cgBoard();
    const lato = tavola.clientWidth / 8;
    if (!board || !lato) return;
    for (const q of Array.from(board.querySelectorAll<HTMLElement>('square.move-dest, square.check'))) {
      const m = /translate\(\s*([-\d.]+)px,\s*([-\d.]+)px/.exec(q.style.transform);
      if (!m) continue;
      q.classList.toggle('scura', (Math.round(Number(m[1]) / lato) + Math.round(Number(m[2]) / lato)) % 2 === 1);
    }
  }
  const cgBoard = () => tavola.querySelector<HTMLElement>('cg-board');
  osservatoreCaselle.observe(tavola, { childList: true }); // il contenitore: se Chessground lo svuota
  osservatoreBoard.observe(cgBoard()!, OPZIONI_BOARD); // solo le caselle di Chessground

  // Velo bianco sulla casella sotto il dito, solo durante il trascinamento.
  const veloDito = elemento('div', 'scacchiera-sotto-dito', tavola);
  // Chessground svuota il contenitore quando ridisegna tutto: i livelli miei si rimettono al loro posto.
  // Si guarda il genitore e non `isConnected`: con la scacchiera staccata dalla pagina (la schermata che la contiene sta sparendo)
  // `isConnected` sarebbe sempre falso, `appendChild` riceverebbe un nuovo evento per l'osservatore e il ciclo non finirebbe più (V1-052).
  function ancora() {
    if (sopra.parentNode !== tavola) tavola.appendChild(sopra);
    if (veloDito.parentNode !== tavola) tavola.appendChild(veloDito);
  }
  function aggiornaVelo(x: number, y: number) {
    const casa = cg.getKeyAtDomPos([x, y]);
    const lato = tavola.clientWidth / 8;
    if (!casa || !lato) {
      veloDito.classList.remove('attivo');
      return;
    }
    ancora();
    const col = casa.charCodeAt(0) - 97;
    const riga = Number(casa[1]) - 1;
    const bianco = (p.orientamento ?? 'bianco') === 'bianco';
    veloDito.style.width = veloDito.style.height = `${lato}px`;
    veloDito.style.transform = `translate(${(bianco ? col : 7 - col) * lato}px, ${(bianco ? 7 - riga : riga) * lato}px)`;
    veloDito.classList.toggle('scura', (col + riga) % 2 === 0); // a1 è scura
    veloDito.classList.add('attivo');
  }

  // Compressione all'arrivo (1,0 -> 0,96 -> 1,0): solo se il movimento non è ridotto.
  function cade(a: Key) {
    if (movimentoRidotto()) return;
    for (const el of Array.from(cgBoard()?.querySelectorAll<HTMLElement>('piece') ?? [])) {
      if ((el as unknown as { cgKey?: string }).cgKey !== a) continue;
      el.classList.remove('cade');
      void el.offsetWidth;
      el.classList.add('cade');
      el.addEventListener('animationend', () => el.classList.remove('cade'), { once: true });
    }
  }

  function mostra(nuovaFen: string, mossa: [Key, Key] | undefined) {
    // Mossa eseguita o posizione cambiata da fuori: i segni dell'utente non valgono più.
    if (nuovaFen !== fenMostrata) cancellaSegniUtente();
    fenMostrata = nuovaFen;
    evidenziata = mossa;
    esterno.dataset.fen = nuovaFen;
    const bloccata = (p.bloccata ?? false) || linea !== null; // durante la linea animata i gesti sono fermi
    const tratto = coloreChessground(latoAlTratto(nuovaFen));
    cg.set({
      fen: nuovaFen,
      turnColor: tratto,
      check: inScacco(nuovaFen) ? tratto : false,
      lastMove: mossa,
      movable: { color: bloccata || p.onCasa ? undefined : tratto, dests: destinazioni(nuovaFen) as Map<Key, Key[]> },
      selectable: { enabled: !p.onCasa },
    });
    aggiornaCelle();
    aggiornaSegni();
  }

  /** La mossa `uci` scritta in SAN, se giocata da `prima` porta a `dopo` (pezzi e tratto). */
  function sanSeArrivaA(prima: string, uci: string, dopo: string): string | null {
    const pezziETratto = (fen: string) => fen.split(' ').slice(0, 2).join(' ');
    try {
      return pezziETratto(applicaMossaUci(prima, uci).fen) === pezziETratto(dopo) ? sanDaUci(prima, uci) : null;
    } catch {
      return null;
    }
  }

  const daUci = (uci: string | undefined) => caseDaUci(uci) as [Key, Key] | undefined;

  function chiudiPannello() {
    if (!pannello) return;
    const aveva = pannello.contains(document.activeElement) || document.activeElement === document.body;
    pannello.remove();
    pannello = null;
    promozione = null;
    p.onPromozione?.(null);
    const prima = focusPrima;
    focusPrima = null;
    if (!aveva) return; // il focus è già altrove (l'utente ha toccato altro): non lo tolgo
    if (prima?.isConnected) prima.focus();
    else {
      esterno.tabIndex = -1;
      esterno.focus({ preventScroll: true });
    }
  }

  function concludi(m: MossaUtente) {
    chiudiPannello();
    mossaFatta = true;
    mostra(m.fenDopo, [m.da as Key, m.a as Key]);
    cade(m.a as Key);
    suona(tipoSuonoMossa(m.san));
    annuncio.textContent = annuncioMossa(m.san, t);
    if (p.onMossa?.(m) === false) {
      // Mossa non accettata da chi usa il componente: si torna alla posizione ricevuta.
      mostra(p.fen, daUci(p.ultimaMossa));
    }
  }

  function annulla() {
    chiudiPannello();
    mostra(fenMostrata, evidenziata);
  }

  function apriPannello(da: Key, a: Key) {
    promozione = { da, a };
    annullaDisegno();
    focusPrima =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
    const bianco = latoAlTratto(fenMostrata) === 'bianco';
    const velo = elemento('div', 'promozione', esterno);
    velo.setAttribute('data-testid', 'promozione');
    velo.addEventListener('contextmenu', (e) => {
      if (conSegni()) e.preventDefault();
    });
    velo.addEventListener('click', (e) => {
      if (e.target === velo) annulla();
    });
    velo.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        annulla();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        // Frecce: da un pezzo all'altro (con il giro).
        e.preventDefault();
        const bottoni = Array.from(velo.querySelectorAll<HTMLElement>('button'));
        const i = bottoni.indexOf(document.activeElement as HTMLElement);
        const passo = e.key === 'ArrowRight' ? 1 : -1;
        bottoni[(Math.max(i, 0) + passo + bottoni.length) % bottoni.length]!.focus();
      } else if (e.key === 'Tab') {
        // Il focus resta dentro il pannello.
        const bottoni = Array.from(velo.querySelectorAll<HTMLElement>('button'));
        const primo = bottoni[0]!;
        const ultimo = bottoni[bottoni.length - 1]!;
        const attivo = document.activeElement;
        if (!velo.contains(attivo)) {
          e.preventDefault();
          primo.focus();
        } else if (e.shiftKey && attivo === primo) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && attivo === ultimo) {
          e.preventDefault();
          primo.focus();
        }
      }
    });
    const gruppo = elemento('div', 'promozione-scelta', velo);
    gruppo.setAttribute('role', 'dialog');
    gruppo.setAttribute('aria-modal', 'true');
    gruppo.setAttribute('aria-label', t.sceltaPromozione);
    for (const pz of PEZZI_PROMOZIONE) {
      const b = elemento('button', '', gruppo);
      b.type = 'button';
      b.setAttribute('aria-label', t.pezzi[PROMOZIONE[pz].nome]);
      b.title = t.pezzi[PROMOZIONE[pz].nome];
      b.dataset.pezzo = pz;
      elemento('span', `pezzo-promozione ${PROMOZIONE[pz].ruolo} ${bianco ? 'white' : 'black'}`, b);
      b.addEventListener('click', () => {
        const m = giocaMossa(fenMostrata, da, a, pz);
        if (m) concludi(m);
        else annulla();
      });
    }
    pannello = velo;
    p.onPromozione?.(annulla);
    (gruppo.firstElementChild as HTMLElement).focus();
  }

  function dopoMossa(da: Key, a: Key) {
    if (richiedePromozione(fenMostrata, da, a)) {
      apriPannello(da, a);
      return;
    }
    const m = giocaMossa(fenMostrata, da, a);
    if (!m) mostra(fenMostrata, evidenziata);
    else concludi(m);
  }

  // ---- Suoni ---------------------------------------------------------------------------------
  function suona(tipo: TipoSuono) {
    if (!p.suoni) return;
    try {
      suoni.suona(tipo, p.volume);
    } catch {
      // Il suono non deve mai impedire una mossa.
    }
  }
  // Mossa mostrata (non dell'utente): appoggio del computer, salvo catture, scacchi e arrocchi.
  function suonaMostrata(fenPrima: string, uci: string) {
    const san = sanDaUci(fenPrima, uci);
    if (!san) return;
    const t = tipoSuonoMossa(san);
    suona(t === 'mossa' ? 'computer' : t);
  }

  // ---- Frecce e cerchi -----------------------------------------------------------------------
  let segniPrecedenti = new Set<string>();
  let firmaSegni = '';
  const casaValida = (c: string) => /^[a-h][1-8]$/.test(c);
  function aggiornaSegni() {
    const frecce = (p.frecce ?? []).filter((f) => casaValida(f.da) && casaValida(f.a) && f.da !== f.a);
    const cerchi = (p.cerchi ?? []).filter((c) => casaValida(c.casa));
    const bianco = (p.orientamento ?? 'bianco') === 'bianco';
    const firma = JSON.stringify([frecce, cerchi, bianco]);
    if (firma !== firmaSegni) {
      segniPrecedenti = disegnaSegni(segni, frecce, cerchi, bianco, segniPrecedenti, !movimentoRidotto());
      firmaSegni = firma;
    }
    descrizioni.replaceChildren();
    descrizioni.hidden = frecce.length + cerchi.length === 0;
    for (const f of frecce) {
      elemento('li', '', descrizioni).textContent = t.freccia(f.tipo, descrizioneMossaFreccia(fenMostrata, f.da, f.a, t));
    }
    for (const c of cerchi) elemento('li', '', descrizioni).textContent = t.cerchio(c.tipo, c.casa);
  }

  // ---- Segni dell'utente (tasto destro e modalità «disegna») -----------------------------------
  // Non escono dal componente: nessun richiamo, nessun salvataggio.
  const MAC = /Mac|iPhone|iPad/.test(navigator.platform);
  let mieiSegni: SegnoUtente[] = [];
  /** Gesto in corso: `puntatore` è il `pointerId` della modalità «disegna», `null` per il tasto destro. */
  let disegno: { da: string; a: string | null; colore: ColoreUtente; puntatore: number | null } | null = null;
  let senzaMenu = false;
  let timerMenu: ReturnType<typeof setTimeout> | undefined;
  const conSegni = () => (p.segniUtente ?? true) || !!p.modoDisegna;
  const inBasso = () => (p.orientamento ?? 'bianco') === 'bianco';
  const casaSotto = (e: MouseEvent) => casaDaPunto(e.clientX, e.clientY, tavola.getBoundingClientRect(), inBasso());

  function ridisegnaUtente() {
    const inCorso = disegno?.a ? segnoDaGesto(disegno.da, disegno.a, disegno.colore) : null;
    disegnaSegniUtente(segniUtente, mieiSegni, inBasso(), inCorso);
  }
  function annullaDisegno() {
    if (!disegno) return;
    disegno = null;
    ridisegnaUtente();
  }
  function cancellaSegniUtente() {
    if (!disegno && mieiSegni.length === 0) return;
    disegno = null;
    mieiSegni = [];
    ridisegnaUtente();
  }
  function iniziaDisegno(e: MouseEvent, puntatore: number | null) {
    if (promozione) return;
    const da = casaSotto(e);
    if (!da) return;
    disegno = { da, a: da, colore: coloreDaTasti(e, MAC && puntatore === null && e.button === 0), puntatore };
    ancora();
    ridisegnaUtente();
  }
  function seguiDisegno(e: MouseEvent) {
    if (!disegno) return;
    const a = casaSotto(e);
    if (a === disegno.a) return;
    disegno.a = a;
    ridisegnaUtente();
  }
  function fineDisegno(e: MouseEvent) {
    if (!disegno) return;
    const a = casaSotto(e);
    // Rilasciato fuori dalla scacchiera: nessun segno.
    if (a) mieiSegni = alternaSegno(mieiSegni, segnoDaGesto(disegno.da, a, disegno.colore));
    disegno = null;
    ridisegnaUtente();
  }

  /** Toglie selezione e pezzo a metà trascinamento, senza lasciare il velo né lo scuotimento al rilascio. */
  function interrompiTrascinamento() {
    cg.cancelMove();
    aggiornaSelezione();
    trascinato = false;
    veloDito.classList.remove('attivo');
  }

  // Mouse (tasto destro). Si usano gli eventi `mouse*`: un secondo tasto premuto non produce un `pointerdown`.
  // In cattura, prima di Chessground.
  const tastoGiu = (e: MouseEvent) => {
    const destro = gestoDestro(e, MAC);
    if (!destro) {
      annullaDisegno(); // altro tasto durante il disegno: lo annulla
      return;
    }
    if (!conSegni()) return;
    e.preventDefault(); // niente selezione di testo
    e.stopPropagation();
    senzaMenu = true;
    clearTimeout(timerMenu);
    // Destro mentre si trascina un pezzo: si annulla il trascinamento e non si disegna.
    if (cg.state.draggable.current) {
      interrompiTrascinamento();
      return;
    }
    disegno = null;
    iniziaDisegno(e, null);
  };
  const tastoMuovi = (e: MouseEvent) => {
    if (!disegno || disegno.puntatore !== null) return;
    // Il rilascio si è perso (per esempio si è aperto un menù, Firefox con Maiusc): il gesto è annullato.
    if (e.buttons === 0) annullaDisegno();
    else seguiDisegno(e);
  };
  const tastoSu = (e: MouseEvent) => {
    if (senzaMenu) {
      clearTimeout(timerMenu);
      // Su Windows il menù arriva subito dopo il rilascio, anche se il puntatore è uscito dalla scacchiera.
      timerMenu = setTimeout(() => (senzaMenu = false), 50);
    }
    if (disegno && disegno.puntatore === null && (e.button === 2 || (MAC && e.button === 0))) fineDisegno(e);
  };
  const menu = (e: Event) => {
    if (senzaMenu || (conSegni() && tavola.contains(e.target as Node))) e.preventDefault();
  };
  // Dito, penna o mouse: clic o tocco normale cancella i segni; in modalità «disegna» li traccia.
  const puntatoreGiu = (e: PointerEvent) => {
    senzaMenu = false;
    if (gestoDestro(e, MAC)) return;
    if (!p.modoDisegna) {
      if (e.button === 0) cancellaSegniUtente();
      return;
    }
    e.preventDefault(); // niente eventi del mouse simulati, niente scorrimento
    if (!e.isPrimary || e.button !== 0) return;
    try {
      tavola.setPointerCapture(e.pointerId);
    } catch {
      // Puntatore già sparito: il gesto si chiude con `pointercancel`.
    }
    iniziaDisegno(e, e.pointerId);
  };
  const puntatoreMuovi = (e: PointerEvent) => {
    if (disegno?.puntatore === e.pointerId) seguiDisegno(e);
  };
  const puntatoreSu = (e: PointerEvent) => {
    if (disegno?.puntatore === e.pointerId) fineDisegno(e);
  };
  const puntatoreAnnullato = (e: PointerEvent) => {
    // La cattura persa da un elemento interno (quella implicita del tocco) non riguarda il gesto.
    if (e.type === 'lostpointercapture' && e.target !== tavola) return;
    if (disegno?.puntatore === e.pointerId) annullaDisegno();
  };
  tavola.addEventListener('mousedown', tastoGiu, { capture: true });
  tavola.addEventListener('pointerdown', puntatoreGiu);
  tavola.addEventListener('pointermove', puntatoreMuovi);
  tavola.addEventListener('pointerup', puntatoreSu);
  tavola.addEventListener('pointercancel', puntatoreAnnullato);
  tavola.addEventListener('lostpointercapture', puntatoreAnnullato);
  document.addEventListener('mousemove', tastoMuovi);
  document.addEventListener('mouseup', tastoSu);
  document.addEventListener('contextmenu', menu);
  window.addEventListener('blur', annullaDisegno);

  // ---- Linea di mosse animata ----------------------------------------------------------------
  let linea: { mosse: string[]; i: number; passo: number; timer?: ReturnType<typeof setTimeout> } | null = null;
  let lineaAvviata: string | number | undefined;

  function fermaLinea(esito: EsitoLinea) {
    const l = linea;
    if (!l) return;
    clearTimeout(l.timer);
    linea = null;
    // `p.fen` è la fonte di verità: se la linea è interrotta si torna alla prop (chi vuole restare sulla
    // posizione intermedia segue `onPassoLinea` e aggiorna `fen`). Fine o mossa illegale: resta quel che si vede.
    if (esito === 'interrotta') mostra(p.fen, daUci(p.ultimaMossa));
    else mostra(fenMostrata, evidenziata); // rida' i gesti a chi tocca
    p.onLineaFinita?.(esito, l.i);
  }

  function passoLinea() {
    const l = linea;
    if (!l) return;
    const uci = l.mosse[l.i];
    if (uci === undefined) return fermaLinea('finita');
    let r: { fen: string; da: string; a: string };
    try {
      r = applicaMossaUci(fenMostrata, uci);
    } catch {
      return fermaLinea('illegale'); // mai inventare: una mossa non legale ferma la linea
    }
    suonaMostrata(fenMostrata, uci);
    mostra(r.fen, [r.da as Key, r.a as Key]);
    cade(r.a as Key);
    l.i++;
    p.onPassoLinea?.(l.i - 1, uci, r.fen);
    if (linea !== l) return; // il richiamo può aver fermato la linea
    if (l.i >= l.mosse.length) fermaLinea('finita');
    else l.timer = setTimeout(passoLinea, l.passo);
  }

  function avviaLinea(mosse: string[], passoMs: number | undefined) {
    if (promozione) annulla();
    cg.cancelMove();
    aggiornaSelezione();
    // Una linea parte sempre dalla prop `fen` (fonte di verità), anche dopo una linea già finita.
    linea = { mosse: [...mosse], i: 0, passo: Math.max(50, passoMs ?? 400) };
    mostra(p.fen, daUci(p.ultimaMossa)); // blocca i gesti
    // Il primo passo parte fuori da `applica`: il richiamo non arriva mentre il genitore sta ancora aggiornando.
    linea.timer = setTimeout(passoLinea, 0);
  }

  // ---- Tastiera: cursore sulle 64 caselle ----------------------------------------------------
  let cursore: string = (p.orientamento ?? 'bianco') === 'bianco' ? 'e2' : 'e7';
  const casaDaIndice = (i: number): string => {
    const bianco = (p.orientamento ?? 'bianco') === 'bianco';
    const r = Math.floor(i / 8);
    const c = i % 8;
    return `${'abcdefgh'[bianco ? c : 7 - c]}${bianco ? 8 - r : r + 1}`;
  };
  const cellaDi = (casa: string) => celle.find((c) => c.dataset.casa === casa);

  function aggiornaSelezione() {
    const sel = cg.state.selected;
    for (const c of celle) c.setAttribute('aria-selected', c.dataset.casa === sel ? 'true' : 'false');
  }
  function aggiornaCelle() {
    const etichette = etichetteCaselle(fenMostrata, t);
    celle.forEach((c, i) => {
      const casa = casaDaIndice(i);
      c.dataset.casa = casa;
      c.setAttribute('aria-label', etichette.get(casa) ?? casa);
      c.tabIndex = casa === cursore ? 0 : -1;
    });
    aggiornaSelezione();
  }
  function portaCursore(casa: string, conFocus: boolean) {
    cursore = casa;
    for (const c of celle) c.tabIndex = c.dataset.casa === casa ? 0 : -1;
    if (conFocus) cellaDi(casa)?.focus();
  }

  function annunciaSelezione(casa: string) {
    const mosse = destinazioni(fenMostrata).get(casa) ?? [];
    annuncio.textContent = mosse.length ? t.selezionato(casa, mosse) : t.nessunaMossa(casa);
  }

  /** Invio o Spazio su una casa: sceglie il pezzo, poi la casa di arrivo. */
  function attivaCasa(casa: string) {
    if ((p.bloccata ?? false) || linea || p.modoDisegna) return; // mentre si disegna i pezzi non si muovono
    if (p.onCasa) return p.onCasa(casa);
    const dest = destinazioni(fenMostrata);
    const sel = cg.state.selected;
    if (sel) {
      if (sel === casa) {
        cg.cancelMove();
        aggiornaSelezione();
        annuncio.textContent = t.selezioneAnnullata;
      } else if (dest.get(sel)?.includes(casa)) {
        cg.selectSquare(casa as Key); // chessground gioca la mossa e chiama dopoMossa
      } else if (dest.has(casa)) {
        cg.selectSquare(casa as Key, true);
        annunciaSelezione(casa);
      } else {
        cg.cancelMove();
        aggiornaSelezione();
        annuncio.textContent = t.nonPossibile;
      }
      return;
    }
    if (dest.has(casa)) {
      cg.selectSquare(casa as Key);
      annunciaSelezione(casa);
    } else annuncio.textContent = t.nessunaMossa(casa);
  }

  // Un lettore di schermo «tocca» la casella con un clic: i tocchi veri non arrivano qui (il livello è trasparente).
  griglia.addEventListener('click', (e) => {
    const casa = (e.target as HTMLElement).dataset?.casa;
    if (casa) attivaCasa(casa);
  });
  // Scacchiera che indica le case (`onCasa`): vale il tocco cominciato e finito sulla stessa casa.
  let casaPremuta: Key | undefined;
  tavola.addEventListener('pointerdown', (e) => {
    casaPremuta = p.onCasa && e.button === 0 ? cg.getKeyAtDomPos([e.clientX, e.clientY]) : undefined;
  });
  tavola.addEventListener('pointerup', (e) => {
    const casa = casaPremuta;
    casaPremuta = undefined;
    if (casa && !p.bloccata && casa === cg.getKeyAtDomPos([e.clientX, e.clientY])) p.onCasa?.(casa);
  });
  // Senza questo, dopo il tocco il browser simula il mouse e porta via il fuoco da ciò che `onCasa` ha appena scelto.
  tavola.addEventListener('touchend', (e) => { if (p.onCasa && e.cancelable) e.preventDefault(); }, { passive: false });
  const TASTI_DIREZIONE = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
  griglia.addEventListener('focusin', (e) => {
    const casa = (e.target as HTMLElement).dataset?.casa;
    if (casa) portaCursore(casa, false);
  });
  griglia.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (linea && e.key !== 'Tab' && e.key !== 'Shift') fermaLinea('interrotta');
    if (TASTI_DIREZIONE.includes(e.key)) {
      e.preventDefault();
      portaCursore(spostaCursore(cursore, e.key as TastoDirezione, p.orientamento ?? 'bianco'), true);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      attivaCasa(cursore);
    } else if (e.key === 'Escape' && cg.state.selected) {
      e.preventDefault();
      e.stopPropagation(); // Esc annulla la selezione e basta: non chiude anche la schermata
      cg.cancelMove();
      aggiornaSelezione();
      annuncio.textContent = t.selezioneAnnullata;
    }
  });

  // Un tasto ferma la linea della scacchiera attiva anche con il focus fuori (es. sul pulsante che l'ha avviata).
  const tastoFermaLinea = (e: KeyboardEvent) => {
    if (!linea || e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab' || e.key === 'Shift') return;
    if (esterno.contains(e.target as Node) || eAttiva()) fermaLinea('interrotta');
  };
  document.addEventListener('keydown', tastoFermaLinea);

  // ---- Tastiera: mosse digitate (es. e2e4), aperte con "/" ----------------------------------
  const campo = elemento('form', 'scacchiera-digita', esterno);
  campo.hidden = true;
  campo.noValidate = true;
  campo.setAttribute('data-testid', 'campo-mosse');
  const idCampo = `scacchiera-mossa-${idIstanza}`;
  const etichettaCampo = elemento('label', 'scacchiera-digita-etichetta', campo);
  etichettaCampo.htmlFor = idCampo;
  const rigaCampo = elemento('div', 'scacchiera-digita-riga', campo);
  const ingresso = elemento('input', '', rigaCampo);
  ingresso.id = idCampo;
  ingresso.type = 'text';
  ingresso.autocomplete = 'off';
  ingresso.autocapitalize = 'off';
  ingresso.spellcheck = false;
  ingresso.enterKeyHint = 'go';
  ingresso.setAttribute('autocorrect', 'off');
  const invia = elemento('button', 'scacchiera-digita-invia', rigaCampo);
  invia.type = 'submit';
  const esitoCampo = elemento('p', 'scacchiera-digita-esito', campo);
  esitoCampo.setAttribute('role', 'status');
  /** Le parole fisse: si riscrivono quando cambia la lingua. */
  function scriviTesti() {
    descrizioni.setAttribute('aria-label', t.elencoSegni);
    griglia.setAttribute('aria-label', t.caselle);
    etichettaCampo.textContent = t.campoMossa;
    ingresso.placeholder = t.campoEsempio;
    invia.textContent = t.gioca;
  }
  scriviTesti();
  let focusPrimaCampo: HTMLElement | null = null;

  function apriCampo() {
    if (p.bloccata || linea || p.onCasa) return;
    for (const altro of campiAperti) if (altro !== chiudiMioCampo) altro(); // un solo campo aperto alla volta
    if (campo.hidden) {
      focusPrimaCampo = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
      campo.hidden = false;
      campiAperti.add(chiudiMioCampo);
    }
    ingresso.focus();
  }
  const chiudiMioCampo = () => chiudiCampo(false);
  function chiudiCampo(ridaiFocus: boolean) {
    if (campo.hidden) return;
    const aveva = campo.contains(document.activeElement);
    if (aveva) ingresso.blur(); // un elemento nascosto resterebbe "in focus" per un attimo e "/" andrebbe perso
    campo.hidden = true;
    campiAperti.delete(chiudiMioCampo);
    ingresso.value = '';
    esitoCampo.textContent = '';
    const prima = focusPrimaCampo;
    focusPrimaCampo = null;
    if (ridaiFocus && aveva && prima?.isConnected) prima.focus();
  }
  campo.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      chiudiCampo(true);
    }
  });
  campo.addEventListener('submit', (e) => {
    e.preventDefault();
    if (p.bloccata) return;
    const r = mossaDaTesto(fenMostrata, ingresso.value);
    if (r.tipo === 'errore') {
      esitoCampo.textContent = fraseErrore(r.motivo, t);
      ingresso.setAttribute('aria-invalid', 'true');
      return;
    }
    ingresso.removeAttribute('aria-invalid');
    esitoCampo.textContent = '';
    ingresso.value = '';
    if (r.tipo === 'promozione') apriPannello(r.da as Key, r.a as Key);
    else concludi(r.mossa);
  });
  ingresso.addEventListener('input', () => {
    ingresso.removeAttribute('aria-invalid');
    esitoCampo.textContent = '';
  });
  // Una sola scacchiera risponde a "/": l'ultima toccata o con il focus; se nessuna è attiva, l'unica visibile.
  const eAttiva = () => {
    if (attiva && attiva.isConnected && attiva.getClientRects().length > 0) return attiva === esterno;
    const visibili = Array.from(document.querySelectorAll<HTMLElement>('.scacchiera')).filter((el) => el.getClientRects().length > 0);
    return visibili.length === 1 && visibili[0] === esterno;
  };
  const segnaAttiva = () => {
    attiva = esterno;
    for (const altro of campiAperti) if (altro !== chiudiMioCampo) altro(); // il campo aperto sull'altra scacchiera si chiude
  };
  esterno.addEventListener('pointerdown', segnaAttiva);
  esterno.addEventListener('focusin', segnaAttiva);
  const tastoGlobale = (e: KeyboardEvent) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (p.tastiera === false || p.bloccata || p.modoDisegna || p.onCasa || e.defaultPrevented) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (!esterno.isConnected || esterno.getClientRects().length === 0) return;
    if (!eAttiva()) return;
    e.preventDefault();
    apriCampo();
  };
  document.addEventListener('keydown', tastoGlobale);

  // Ridimensionamento: il lato è sempre un multiplo di 8 px (caselle nitide).
  const misura = () => {
    const stile = getComputedStyle(esterno);
    const riempimento = parseFloat(stile.paddingLeft) + parseFloat(stile.paddingRight);
    esterno.style.maxWidth = `${(p.latoMassimo ?? 640) + riempimento}px`;
    const lato = latoScacchiera(esterno.clientWidth - riempimento, p.latoMassimo ?? 640);
    // Basta cambiare la misura: Chessground osserva il suo contenitore e ripiazza pezzi e caselle. `redrawAll()` qui
    // ricreerebbe `cg-board` a ogni ridimensionamento (anche solo in altezza), sotto il dito dell'utente.
    tavola.style.width = `${lato}px`;
    tavola.style.height = `${lato}px`;
    ancora();
    colora();
  };

  // Trascinamento rifiutato (rilascio su una casa non legale): scuotimento breve, nessun messaggio.
  let origine: string | null = null;
  let trascinato = false;
  const giu = (e: PointerEvent) => {
    if (p.modoDisegna || gestoDestro(e, MAC)) return; // disegnare non ferma la linea
    if (linea) fermaLinea('interrotta'); // toccare la scacchiera ferma la linea
    mossaFatta = false;
    trascinato = false;
    origine = null;
  };
  const muovi = () => {
    const corrente = cg.state.draggable.current;
    if (corrente?.started) {
      trascinato = true;
      origine = corrente.orig;
      aggiornaVelo(corrente.pos[0], corrente.pos[1]);
    } else veloDito.classList.remove('attivo');
  };
  const su = (e: PointerEvent) => {
    veloDito.classList.remove('attivo');
    if (!trascinato || mossaFatta || promozione !== null) return;
    const casa = cg.getKeyAtDomPos([e.clientX, e.clientY]);
    if (casa && casa !== origine) {
      tavola.classList.add('rifiutata');
      clearTimeout(timerRifiuto);
      timerRifiuto = setTimeout(() => tavola.classList.remove('rifiutata'), 160);
    }
    trascinato = false;
  };
  const annullaGesto = () => {
    veloDito.classList.remove('attivo');
    trascinato = false;
  };
  tavola.addEventListener('pointerdown', giu);
  document.addEventListener('pointermove', muovi);
  document.addEventListener('pointerup', su);
  document.addEventListener('pointercancel', annullaGesto);

  const osservatore = new ResizeObserver(misura);
  osservatore.observe(esterno);

  let mossaMostrataPrima: string | undefined;
  function applica(nuove: ProprietaScacchiera, parole?: TestiScacchiera) {
    const vecchie = p;
    p = nuove;
    if (parole && parole !== t) {
      // Altra lingua: le parole già scritte si riscrivono; ciò che era stato annunciato non si ripete.
      t = parole;
      scriviTesti();
      aggiornaCelle();
      annuncio.textContent = '';
      esitoCampo.textContent = '';
    }
    esterno.dataset.bloccata = p.bloccata ? 'si' : 'no';
    esterno.dataset.orientamento = p.orientamento ?? 'bianco';
    esterno.dataset.disegna = p.modoDisegna ? 'si' : 'no';
    if (p.modoDisegna !== vecchie.modoDisegna) {
      annullaDisegno();
      if (p.modoDisegna) {
        interrompiTrascinamento(); // niente pezzo selezionato o a metà trascinamento
        chiudiCampo(false);
      }
    }
    if (p.segniUtente === false && vecchie.segniUtente !== false) cancellaSegniUtente();
    if (p.cancellaSegni !== vecchie.cancellaSegni) cancellaSegniUtente();
    tavola.setAttribute('aria-label', p.etichetta ?? t.etichetta(p.orientamento ?? 'bianco'));
    if (p.orientamento !== vecchie.orientamento) {
      cg.set({ orientation: coloreChessground(p.orientamento ?? 'bianco') });
      ancora(); // il cambio di lato ridisegna tutto e svuota il contenitore
      aggiornaCelle();
      aggiornaSegni();
      disegno = null;
      ridisegnaUtente();
    }
    if (p.latoMassimo !== vecchie.latoMassimo) misura();

    // Il blocco passa solo da `movable.color`: Chessground collega i gesti una volta sola alla creazione,
    // quindi `viewOnly` non si può cambiare dopo (una scacchiera nata bloccata non si sbloccherebbe più).
    if (p.bloccata !== vecchie.bloccata) {
      const bloccata = p.bloccata ?? false;
      if (bloccata) {
        // Bloccata: niente pannello di promozione aperto, niente selezione, niente campo delle mosse.
        if (promozione) annulla();
        else chiudiPannello();
        cg.cancelMove();
        aggiornaSelezione();
        chiudiCampo(false);
      }
      cg.set({
        movable: { color: bloccata || linea ? undefined : coloreChessground(latoAlTratto(fenMostrata)) },
      });
    }
    if (p.fen !== vecchie.fen || p.ultimaMossa !== vecchie.ultimaMossa) {
      if (linea && p.fen !== fenMostrata) fermaLinea('interrotta'); // un'altra posizione ferma la linea
      chiudiPannello();
      // Un'altra posizione (es. "Ricomincia"): nessuna casa resta selezionata. Se `fen` raggiunge solo la posizione già
      // mostrata (mossa dell'utente) la selezione è già stata tolta da Chessground.
      if (p.fen !== fenMostrata) cg.cancelMove();
      // Dopo una mossa dell'utente `fen` raggiunge la posizione già mostrata: l'evidenziazione resta.
      const mossa = p.ultimaMossa ? daUci(p.ultimaMossa) : p.fen === fenMostrata ? evidenziata : undefined;
      // La nuova posizione è una mossa giocata da fuori (es. «Mostrami una mossa»): si annuncia quella, non resta la precedente.
      const san = p.ultimaMossa && p.fen !== fenMostrata ? sanSeArrivaA(fenMostrata, p.ultimaMossa, p.fen) : null;
      if (san) annuncio.textContent = annuncioMossa(san, t);
      mostra(p.fen, mossa);
    }

    // Mossa da mostrare (non è una mossa dell'utente: nessun richiamo `onMossa`).
    if (p.mossaDaMostrare && p.mossaDaMostrare !== mossaMostrataPrima) {
      try {
        const r = applicaMossaUci(fenMostrata, p.mossaDaMostrare);
        chiudiPannello();
        suonaMostrata(fenMostrata, p.mossaDaMostrare);
        mostra(r.fen, [r.da as Key, r.a as Key]);
      } catch {
        // Mossa non legale in questa posizione: la scacchiera non cambia.
      }
    }
    mossaMostrataPrima = p.mossaDaMostrare;

    // Linea di mosse: parte quando cambia `id`; togliendola si ferma.
    const nl = p.lineaDaMostrare;
    if (!nl) {
      fermaLinea('interrotta');
      lineaAvviata = undefined;
    } else if (nl.id !== lineaAvviata) {
      fermaLinea('interrotta');
      lineaAvviata = nl.id;
      avviaLinea(nl.mosse, nl.passoMs);
    }
    aggiornaSegni();
  }

  // Prima applicazione: posizione iniziale con la sua ultima mossa, poi il resto delle proprietà.
  mostra(p.fen, daUci(p.ultimaMossa));
  applica({ ...p });
  misura();

  return {
    aggiorna: applica,
    interrompiLinea: () => fermaLinea('interrotta'),
    suona,
    apriCampoMosse: apriCampo,
    distruggi() {
      clearTimeout(linea?.timer);
      linea = null;
      document.removeEventListener('keydown', tastoGlobale);
      document.removeEventListener('keydown', tastoFermaLinea);
      campiAperti.delete(chiudiMioCampo);
      if (attiva === esterno) attiva = null;
      suoni.chiudi();
      osservatore.disconnect();
      osservatoreCaselle.disconnect();
      osservatoreBoard.disconnect();
      osservatoreMovimento.disconnect();
      queryMovimento.removeEventListener('change', aggiornaMovimento);
      clearTimeout(timerRifiuto);
      tavola.removeEventListener('pointerdown', giu);
      clearTimeout(timerMenu);
      document.removeEventListener('mousemove', tastoMuovi);
      document.removeEventListener('mouseup', tastoSu);
      document.removeEventListener('contextmenu', menu);
      window.removeEventListener('blur', annullaDisegno);
      for (const tipo of INIZIO_GESTO) tavola.removeEventListener(tipo, rinfresca, { capture: true });
      for (const tipo of DURANTE_GESTO) document.removeEventListener(tipo, rinfrescaSeTrascina, { capture: true });
      document.removeEventListener('pointermove', muovi);
      document.removeEventListener('pointerup', su);
      document.removeEventListener('pointercancel', annullaGesto);
      cg.destroy();
      esterno.remove();
    },
  };
}
