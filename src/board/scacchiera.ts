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
  destinazioni,
  giocaMossa,
  inScacco,
  latoAlTratto,
  latoScacchiera,
  richiedePromozione,
} from './logica';
import type { MossaUtente, PezzoPromozione } from './logica';
import type { ControlloScacchiera, ProprietaScacchiera } from './tipi';
import './scacchiera.css';

const PROMOZIONE: Record<PezzoPromozione, { nome: string; ruolo: string }> = {
  q: { nome: 'Donna', ruolo: 'queen' },
  r: { nome: 'Torre', ruolo: 'rook' },
  n: { nome: 'Cavallo', ruolo: 'knight' },
  b: { nome: 'Alfiere', ruolo: 'bishop' },
};

function movimentoRidotto(): boolean {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.movimento === 'ridotto'
  );
}

function elemento<K extends keyof HTMLElementTagNameMap>(tag: K, classe: string, padre?: HTMLElement): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  el.className = classe;
  padre?.appendChild(el);
  return el;
}

/** Monta la scacchiera dentro `contenitore`. Restituisce il controllo per aggiornarla e smontarla. */
export function montaScacchiera(contenitore: HTMLElement, iniziali: ProprietaScacchiera): ControlloScacchiera {
  let p = iniziali;
  const esterno = elemento('div', 'scacchiera', contenitore);
  esterno.dataset.testid = 'scacchiera';
  esterno.setAttribute('data-testid', 'scacchiera');
  const tavola = elemento('div', 'scacchiera-tavola', esterno);
  tavola.setAttribute('role', 'group');
  const annuncio = elemento('div', 'scacchiera-annuncio', esterno);
  annuncio.setAttribute('role', 'status');
  annuncio.setAttribute('aria-live', 'polite');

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
    draggable: { enabled: true, showGhost: true, distance: 3 },
    selectable: { enabled: true },
    drawable: { enabled: false },
  });

  // Movimento ridotto: segue i cambi dopo la creazione (impostazione del sistema e impostazione dell'app).
  const queryMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const aggiornaMovimento = () => cg.set({ animation: { enabled: !movimentoRidotto() } });
  queryMovimento.addEventListener('change', aggiornaMovimento);
  const osservatoreMovimento = new MutationObserver(aggiornaMovimento);
  osservatoreMovimento.observe(document.documentElement, { attributes: true, attributeFilter: ['data-movimento'] });

  // Le caselle dei pallini non sanno di che colore sono: la classe `scura` la ricavo dalla posizione (colonna + riga dispari).
  const osservatoreCaselle = new MutationObserver(() => colora());
  function colora() {
    const lato = tavola.clientWidth / 8;
    if (!lato) return;
    for (const q of Array.from(cgBoard().querySelectorAll<HTMLElement>('square.move-dest'))) {
      const m = /translate\(\s*([-\d.]+)px,\s*([-\d.]+)px/.exec(q.style.transform);
      if (!m) continue;
      q.classList.toggle('scura', (Math.round(Number(m[1]) / lato) + Math.round(Number(m[2]) / lato)) % 2 === 1);
    }
  }
  const cgBoard = () => tavola.querySelector('cg-board') as HTMLElement;
  osservatoreCaselle.observe(tavola, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });

  // Velo bianco sulla casella sotto il dito, solo durante il trascinamento.
  const veloDito = elemento('div', 'scacchiera-sotto-dito', tavola);
  function aggiornaVelo(x: number, y: number) {
    const casa = cg.getKeyAtDomPos([x, y]);
    const lato = tavola.clientWidth / 8;
    if (!casa || !lato) {
      veloDito.classList.remove('attivo');
      return;
    }
    if (!veloDito.isConnected) tavola.appendChild(veloDito); // Chessground può svuotare il contenitore quando ridisegna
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
    for (const el of Array.from(cgBoard().querySelectorAll<HTMLElement>('piece'))) {
      if ((el as unknown as { cgKey?: string }).cgKey !== a) continue;
      el.classList.remove('cade');
      void el.offsetWidth;
      el.classList.add('cade');
      el.addEventListener('animationend', () => el.classList.remove('cade'), { once: true });
    }
  }

  function mostra(nuovaFen: string, mossa: [Key, Key] | undefined) {
    fenMostrata = nuovaFen;
    evidenziata = mossa;
    esterno.dataset.fen = nuovaFen;
    const bloccata = p.bloccata ?? false;
    const tratto = coloreChessground(latoAlTratto(nuovaFen));
    cg.set({
      fen: nuovaFen,
      turnColor: tratto,
      check: inScacco(nuovaFen) ? tratto : false,
      lastMove: mossa,
      movable: { color: bloccata ? undefined : tratto, dests: destinazioni(nuovaFen) as Map<Key, Key[]> },
    });
  }

  const daUci = (uci: string | undefined) => caseDaUci(uci) as [Key, Key] | undefined;

  function chiudiPannello() {
    if (!pannello) return;
    const aveva = pannello.contains(document.activeElement) || document.activeElement === document.body;
    pannello.remove();
    pannello = null;
    promozione = null;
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
    annuncio.textContent = annuncioMossa(m.san);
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
    focusPrima =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
    const bianco = latoAlTratto(fenMostrata) === 'bianco';
    const velo = elemento('div', 'promozione', esterno);
    velo.setAttribute('data-testid', 'promozione');
    velo.addEventListener('click', (e) => {
      if (e.target === velo) annulla();
    });
    velo.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        annulla();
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
    gruppo.setAttribute('aria-label', 'Scegli il pezzo per la promozione');
    for (const pz of PEZZI_PROMOZIONE) {
      const b = elemento('button', '', gruppo);
      b.type = 'button';
      b.setAttribute('aria-label', PROMOZIONE[pz].nome);
      b.title = PROMOZIONE[pz].nome;
      b.dataset.pezzo = pz;
      elemento('span', `pezzo-promozione ${PROMOZIONE[pz].ruolo} ${bianco ? 'white' : 'black'}`, b);
      b.addEventListener('click', () => {
        const m = giocaMossa(fenMostrata, da, a, pz);
        if (m) concludi(m);
        else annulla();
      });
    }
    pannello = velo;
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

  // Ridimensionamento: il lato è sempre un multiplo di 8 px (caselle nitide).
  const misura = () => {
    const stile = getComputedStyle(esterno);
    const riempimento = parseFloat(stile.paddingLeft) + parseFloat(stile.paddingRight);
    esterno.style.maxWidth = `${(p.latoMassimo ?? 640) + riempimento}px`;
    const lato = latoScacchiera(esterno.clientWidth - riempimento, p.latoMassimo ?? 640);
    tavola.style.width = `${lato}px`;
    tavola.style.height = `${lato}px`;
    cg.redrawAll();
    colora();
  };

  // Trascinamento rifiutato (rilascio su una casa non legale): scuotimento breve, nessun messaggio.
  let origine: string | null = null;
  let trascinato = false;
  const giu = () => {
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
  function applica(nuove: ProprietaScacchiera) {
    const vecchie = p;
    p = nuove;
    esterno.dataset.stile = p.stile ?? 'prato';
    esterno.dataset.bloccata = p.bloccata ? 'si' : 'no';
    esterno.dataset.orientamento = p.orientamento ?? 'bianco';
    tavola.setAttribute('aria-label', p.etichetta ?? `Scacchiera, ${p.orientamento ?? 'bianco'} in basso`);
    if (p.orientamento !== vecchie.orientamento) cg.set({ orientation: coloreChessground(p.orientamento ?? 'bianco') });
    if (p.latoMassimo !== vecchie.latoMassimo) misura();

    // Il blocco passa solo da `movable.color`: Chessground collega i gesti una volta sola alla creazione,
    // quindi `viewOnly` non si può cambiare dopo (una scacchiera nata bloccata non si sbloccherebbe più).
    if (p.bloccata !== vecchie.bloccata) {
      const bloccata = p.bloccata ?? false;
      esterno.dataset.bloccata = bloccata ? 'si' : 'no';
      cg.set({
        movable: { color: bloccata ? undefined : coloreChessground(latoAlTratto(fenMostrata)) },
      });
    }
    if (p.fen !== vecchie.fen || p.ultimaMossa !== vecchie.ultimaMossa) {
      chiudiPannello();
      // Dopo una mossa dell'utente `fen` raggiunge la posizione già mostrata: l'evidenziazione resta.
      const mossa = p.ultimaMossa ? daUci(p.ultimaMossa) : p.fen === fenMostrata ? evidenziata : undefined;
      mostra(p.fen, mossa);
    }

    // Mossa da mostrare (non è una mossa dell'utente: nessun richiamo `onMossa`).
    if (p.mossaDaMostrare && p.mossaDaMostrare !== mossaMostrataPrima) {
      try {
        const r = applicaMossaUci(fenMostrata, p.mossaDaMostrare);
        chiudiPannello();
        mostra(r.fen, [r.da as Key, r.a as Key]);
      } catch {
        // Mossa non legale in questa posizione: la scacchiera non cambia.
      }
    }
    mossaMostrataPrima = p.mossaDaMostrare;
  }

  // Prima applicazione: posizione iniziale con la sua ultima mossa, poi il resto delle proprietà.
  mostra(p.fen, daUci(p.ultimaMossa));
  applica({ ...p });
  misura();

  return {
    aggiorna: applica,
    distruggi() {
      osservatore.disconnect();
      osservatoreCaselle.disconnect();
      osservatoreMovimento.disconnect();
      queryMovimento.removeEventListener('change', aggiornaMovimento);
      clearTimeout(timerRifiuto);
      tavola.removeEventListener('pointerdown', giu);
      document.removeEventListener('pointermove', muovi);
      document.removeEventListener('pointerup', su);
      document.removeEventListener('pointercancel', annullaGesto);
      cg.destroy();
      esterno.remove();
    },
  };
}
