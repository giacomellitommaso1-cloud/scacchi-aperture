// La schermata di una partita: scacchiera, mosse con i giudizi, grafico, maestro. Nessun testo scacchistico proprio:
// spiegazioni dai fatti verificati (`core/explain`) o dai dati pubblicati; se mancano, si dice.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../../app/impostazioni';
import { apriStorage } from '../../app/archivio';
import { tornaA } from '../../app/router';
import { barraPropria } from '../../app/schermo-intero';
import { motoreAutomatico } from '../../app/motore-completo';
import { rigioca, valutaPartita, type MossaValutata } from '../../core/analisi';
import { positionKey, uciToSan } from '../../core/chess';
import type { ImportedGame } from '../../core/model/types';
import type { Motore } from '../../engine';
import { dati } from '../../data';
import { giudicaRisposta, type EsitoRisposta } from '../../partite/errori';
import { testo } from '../../testi';
import { uscitaDalRepertorio, type UscitaRepertorio } from '../../trainer/uscita';
import { useAnteprimaLinea } from '../../ui/anteprima';
import { BarraValutazione } from '../../ui/BarraValutazione';
import { Avanzamento } from '../../ui/Titoli';
import { useDisegna } from '../../ui/Disegna';
import { Pulsante, PulsanteIcona } from '../../ui/Componenti';
import { ElencoMosse } from '../../ui/ElencoMosse';
import { FoglioSpiegazione } from '../../ui/FoglioSpiegazione';
import { FraseMaestro } from '../../ui/FraseMaestro';
import { GraficoPartita } from '../../ui/GraficoPartita';
import { Icona } from '../../ui/Icona';
import type { Espressione } from '../../ui/maestri/tipi';
import { descriviSan } from '../../ui/notazione';
import { pannelloAperto } from '../../ui/pila';
import { Scacchiera } from '../../ui/Scacchiera';
import { FoglioInferiore } from '../../ui/Sovrapposti';
import type { DatiSpiegazione } from '../../ui/spiegazioni';
import { Timbro } from '../../ui/Timbro';
import { testoValutazione } from '../../ui/valutazione';
import { dataDi } from '../partite/dati';
import { leggiScelti } from '../repertorio-dati';
import { useMedia } from '../usa-media';
import { useAnalisi } from './motore';
import { ConMossa, maestroErrore, usePubblicata } from './errore';
import { Riepilogo } from './Riepilogo';
import { datoDi, eErrore, nomeGiudizio, SEGNI, segni, spiegaMossa, valori } from './vista-dati';

/** Le stesse soglie di `analisi.css`. */
const PC = '(min-width: 1024px) and (min-height: 501px)';
const TELEFONO = '(max-width: 599px), (orientation: landscape) and (max-height: 500px)';
const BASSO = '(max-width: 599px) and (orientation: portrait) and (max-height: 735px)';
const TABLET = '(min-width: 600px) and (max-width: 1023px) and (orientation: portrait)';

/** Dove la partita ha lasciato le linee scelte. Senza repertorio (o se non si legge) il riquadro non compare. */
function useUscita(partita: ImportedGame) {
  const [u, setU] = useState<{ u: UscitaRepertorio; repertorio: string | undefined } | null>(null);
  useEffect(() => {
    let vivo = true;
    (async () => {
      const scelti = await leggiScelti(await apriStorage(), dati());
      const esito = uscitaDalRepertorio(partita, scelti.flatMap((s) => (s.albero ? [{ albero: s.albero, scelte: s.record.choices }] : [])));
      if (vivo && esito) setU({ u: esito, repertorio: scelti.find((s) => s.albero?.id === esito.alberoId)?.record.id });
    })().catch(() => undefined);
    return () => { vivo = false; };
  }, []);
  return u;
}

interface Prova {
  m: MossaValutata;
  stato: 'gioco' | 'controllo' | Exclude<EsitoRisposta['esito'], 'illegale' | 'annullata'>;
  fen: string;
  uci?: string;
}

const PAUSA_RITORNO_MS = 300;

export function Vista({ partita }: { partita: ImportedGame }) {
  const imp = impostazioni.value;
  const notazione = imp.notazione;
  const a = useAnalisi(partita);
  const n = partita.moves.length;
  const r = useMemo(() => rigioca(partita.moves), [partita]);
  const sans = useMemo(() => partita.moves.map((m, i) => uciToSan(r.fens[i]!, m)), [r]);
  const uscita = useUscita(partita);
  const valutata = useMemo(() => {
    const u = uscita?.u;
    return valutaPartita({
      moves: partita.moves, result: partita.result, positions: a.positions, rigiocata: r,
      repertorio: (i) => !!u && !u.trasposizione && i < u.ply && (i % 2 === 0 ? 'w' : 'b') === partita.myColor,
    });
  }, [a.positions, uscita]);
  const posizioni = useMemo(() => valori(r, a.positions), [a.positions]);
  const perGrafico = useMemo(() => posizioni.slice(1).map(datoDi), [posizioni]);
  const { giudizi, provvisori } = useMemo(() => segni(valutata.mosse), [valutata]);

  // Partita già analizzata: si apre sul mio primo errore. Altrimenti dall'inizio, e l'analisi non sposta nulla.
  const iniziale = useRef<number | null>(null);
  if (iniziale.current === null && a.stato !== 'carico') {
    const primo = a.stato === 'completa' ? valutata.mosse.find((m) => m.chi === partita.myColor && eErrore(m) && m.sicurezza === 'certo') : undefined;
    iniziale.current = primo ? primo.ply + 1 : 0;
  }
  const [scelta, setScelta] = useState<number | null>(null);
  const k = scelta ?? iniziale.current ?? 0;
  const mossa = k > 0 ? valutata.mosse[k - 1] : undefined;

  const disegna = useDisegna();
  const [girata, setGirata] = useState(false);
  const [spiegaAperta, setSpiegaAperta] = useState(false);
  const [riepilogo, setRiepilogo] = useState(false);
  const [prova, setProva] = useState<Prova | null>(null);
  const annullaProva = useRef<AbortController | null>(null);
  // «Riprova» ha un motore suo: annullarlo non deve toccare l'analisi della partita, e viceversa.
  const motoreProva = useRef<Motore | null>(null);
  const ritorno = useRef<number>(0);
  const diPiu = useRef<HTMLButtonElement>(null);
  const radice = useRef<HTMLDivElement>(null);
  const pc = useMedia(PC);
  const telefono = useMedia(TELEFONO);
  const basso = useMedia(BASSO);
  const tablet = useMedia(TABLET);
  // Dove c'è posto, le mosse stanno in tabella.
  const tabella = pc || tablet;
  const inCorso = a.stato === 'in-corso';

  useLayoutEffect(() => {
    barraPropria.value = telefono;
    return () => { barraPropria.value = false; };
  }, [telefono]);
  useEffect(() => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); }, []);

  // A fine analisi, se fatta qui, il riepilogo si apre da solo (non sopra un esercizio o una spiegazione).
  const statoPrima = useRef(a.stato);
  useEffect(() => {
    if (statoPrima.current === 'in-corso' && (a.stato === 'completa' || a.stato === 'parziale') && !prova && !spiegaAperta) setRiepilogo(true);
    statoPrima.current = a.stato;
  }, [a.stato]);

  const chiudiProva = () => {
    annullaProva.current?.abort();
    clearTimeout(ritorno.current);
    motoreProva.current?.termina();
    motoreProva.current = null;
  };
  const esci = () => {
    chiudiProva();
    setProva(null);
  };
  useEffect(() => chiudiProva, []);

  // Il fuoco non si perde con i pulsanti che si scambiano: in «Riprova» va sulla scacchiera, all'uscita torna al pulsante.
  const eraInProva = useRef(false);
  const fuocoStato = useRef(false);
  const metti = (selettore: string) =>
    (radice.current?.querySelector<HTMLElement>(selettore) ?? document.getElementById('titolo-pagina'))?.focus({ preventScroll: true });
  const perso = () => !document.activeElement || document.activeElement === document.body;
  useLayoutEffect(() => {
    const era = eraInProva.current;
    eraInProva.current = !!prova;
    if (era !== !!prova && perso()) metti(prova ? '.ana-posto [data-casa][tabindex="0"]' : '[data-testid="ana-riprova"]');
  }, [!!prova]);
  useLayoutEffect(() => {
    if (fuocoStato.current && perso()) metti('.ana-stato button');
  }, [a.stato]);

  const fenPartita = r.fens[k]!;
  const anteprima = useAnteprimaLinea(prova ? prova.fen : fenPartita);
  const vaiA = (nuovo: number) => {
    const x = Math.min(n, Math.max(0, nuovo));
    anteprima.ripristina();
    esci();
    setSpiegaAperta(false);
    setScelta(x);
  };

  // ---- Il maestro -------------------------------------------------------------------------------
  const certo = !!mossa && eErrore(mossa) && mossa.sicurezza === 'certo';
  const vivo = useMemo(() => (certo ? spiegaMossa(mossa!, r, partita.moves, partita.myColor) : null), [certo, mossa?.ply, mossa?.prima, mossa?.dopo]);
  const pubblicata = usePubblicata(vivo?.pos, vivo ? mossa!.uci : undefined, mossa?.chi === partita.myColor);
  const mia = mossa?.chi === partita.myColor;
  const u = uscita?.u;

  let frase: ComponentChildren = '';
  let espressione: Espressione = 'spiega';
  let errore = false;
  let spiegazione: DatiSpiegazione | null = null;
  let fraseFoglio: ComponentChildren;
  let freccia: { da: string; a: string } | null = null;

  if (prova) {
    if (prova.stato === 'gioco') frase = testo('errori.domanda');
    else if (prova.stato === 'controllo') { frase = testo('errori.analizzo'); espressione = 'riflette'; }
    else if (prova.stato === 'non-giudicata') { frase = testo('errori.nonGiudico'); espressione = 'riflette'; }
    else {
      const sbagliata = prova.stato === 'sbagliata';
      espressione = sbagliata ? 'avverte' : 'approva';
      frase = (
        <>
          <Timbro tipo={sbagliata ? 'errore' : 'giusto'} parola={testo(sbagliata ? 'esito.sbagliata' : 'esito.giusta')} />
          {prova.stato === 'alternativa' && <span class="ana-sotto">{testo('errori.vaBene')}</span>}
        </>
      );
    }
  } else if (!mossa) {
    if (inCorso) { frase = testo('analisi.sfoglia'); espressione = 'riflette'; }
    else if (a.stato === 'corta') { frase = testo('analisi.corta'); espressione = 'riflette'; }
    else if (a.stato === 'completa' && !valutata.mosse.some((m) => m.chi === partita.myColor && eErrore(m))) { frase = testo('analisi.nessunErrore'); espressione = 'approva'; }
    else if (a.stato === 'errore') { frase = testo('stato.analisiMancante'); espressione = 'riflette'; }
  } else {
    const nome = nomeGiudizio(mossa);
    if (certo && vivo) {
      errore = mia!;
      espressione = mia ? 'avverte' : 'spiega';
      const s = vivo.spiegazione;
      // Per l'avversario senza fatti resta il solo giudizio: il maestro parla delle mie mosse.
      if (mia || pubblicata || s.disponibile) {
        ({ frase, spiegazione, fraseFoglio } = maestroErrore({ pos: vivo.pos, uci: mossa.uci, prima: mossa.prima, spiegazione: s, pubblicata, notazione }));
      } else frase = nome ? testo(nome) : '';
      // La freccia è la risposta che punisce: solo se i fatti dicono che si perde qualcosa.
      const risposta = mossa.dopo?.pvs[0]?.moves[0];
      if (risposta && s.fatti.some((x) => x.tipo === 'perdita-materiale' || x.tipo === 'matto-concesso')) freccia = { da: risposta.slice(0, 2), a: risposta.slice(2, 4) };
    } else if (eErrore(mossa) || mossa.giudizio === 'imprecisione') {
      frase = testo(nome!);
      espressione = 'riflette';
    } else if (u && u.ply === mossa.ply && (u.tipo === 'mia' || u.tipo === 'avversario')) {
      frase = <ConMossa chiave={u.tipo === 'mia' ? 'analisi.fuoriMia' : 'analisi.fuoriAvversario'} fen={u.fen} uci={u.tipo === 'mia' ? u.attesa : u.giocata} notazione={notazione} />;
    } else if (nome) {
      frase = testo(nome);
      if (mossa.giudizio === 'repertorio') espressione = 'approva';
    } else if (mossa.fonte === null && !(r.ripetizione && k === n)) {
      frase = testo(inCorso ? 'errori.analizzo' : 'stato.analisiMancante');
      espressione = 'riflette';
    }
  }

  // ---- Riprova ----------------------------------------------------------------------------------
  const riprovabile = !inCorso && certo && mia && !!mossa!.prima && !!mossa!.dopo;
  const inizia = () => {
    anteprima.ripristina();
    setSpiegaAperta(false);
    a.libera();
    disegna.spegni();
    setProva({ m: mossa!, stato: 'gioco', fen: r.fens[mossa!.ply]! });
  };
  const rispondi = (uci: string, fenDopo: string): boolean => {
    if (!prova || prova.stato === 'controllo' || prova.stato === 'giusta' || prova.stato === 'alternativa') return false;
    const { m } = prova;
    const fen = r.fens[m.ply]!;
    clearTimeout(ritorno.current);
    const c = new AbortController();
    annullaProva.current = c;
    setProva({ m, stato: 'controllo', fen: fenDopo, uci });
    void giudicaRisposta({
      esercizio: { id: `${partita.myColor}:${positionKey(fen)}`, playedUci: m.uci, before: m.prima!, after: m.dopo! },
      uci, motore: (motoreProva.current ??= motoreAutomatico()), ferma: c.signal,
    }).then((e) => {
      if (c.signal.aborted || e.esito === 'annullata') return;
      if (e.esito === 'illegale') { setProva({ m, stato: 'gioco', fen }); return; }
      setProva({ m, stato: e.esito, fen: fenDopo, uci });
      // Il pezzo torna indietro: si può riprovare.
      if (e.esito === 'sbagliata' || e.esito === 'non-giudicata') {
        const stato = e.esito;
        ritorno.current = window.setTimeout(() => setProva({ m, stato, fen }), PAUSA_RITORNO_MS);
      }
    });
    return true;
  };

  // ---- Tastiera (DESIGN 7): frecce, Inizio e Fine, F gira, Esc esce da «Riprova» ---------------
  const tasti = useRef<(e: KeyboardEvent) => void>(() => undefined);
  tasti.current = (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || pannelloAperto()) return;
    // Da «Riprova» si esce con Esc anche con il fuoco sulla scacchiera.
    const salta = e.key === 'Escape' && prova ? 'input, textarea, select' : 'input, textarea, select, .scacchiera, [role="slider"], [role="radiogroup"]';
    if ((e.target as HTMLElement | null)?.closest?.(salta)) return;
    if (e.key === 'ArrowLeft') vaiA(k - 1);
    else if (e.key === 'ArrowRight') vaiA(k + 1);
    else if (e.key === 'Home') vaiA(0);
    else if (e.key === 'End') vaiA(n);
    else if (e.key === 'Escape' && (prova || anteprima.attiva)) { anteprima.ripristina(); esci(); }
    else if (e.key.toLowerCase() === 'f') setGirata((g) => !g);
    else return;
    e.preventDefault();
  };
  useEffect(() => {
    const giu = (e: KeyboardEvent) => tasti.current(e);
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);

  // Nella tabella (PC e tablet) la mossa corrente resta in vista (scorre solo l'elenco).
  const elenco = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = elenco.current;
    const x = box?.querySelector<HTMLElement>('[aria-current]');
    if (!tabella || !box || !x) return;
    const b = box.getBoundingClientRect(), c = x.getBoundingClientRect();
    if (c.bottom > b.bottom) box.scrollTop += c.bottom - b.bottom;
    else if (c.top < b.top) box.scrollTop -= b.top - c.top;
  }, [k, tabella]);

  // ---- Ciò che si vede --------------------------------------------------------------------------
  const vista = prova ? prova.m.ply : k;
  const valore = posizioni[vista] ?? null;
  const dato = datoDi(valore);
  const numero = !valore ? null : 'matto' in valore && valore.matto === 0 ? (valore.vince === 'w' ? '1-0' : '0-1') : testoValutazione(dato);
  const bianco = (partita.myColor === 'w') !== girata;
  const orientamento = bianco ? 'bianco' : 'nero';
  const ultima = prova ? (prova.fen === r.fens[prova.m.ply] ? undefined : prova.uci) : partita.moves[k - 1];
  const segno = !prova && !anteprima.attiva && mossa?.giudizio ? SEGNI[mossa.giudizio] : undefined;
  const casa = segno ? mossa!.uci.slice(2, 4) : '';
  const colonna = casa ? casa.charCodeAt(0) - 97 : 0;
  const riga = casa ? Number(casa[1]) - 1 : 0;
  const statoMossa = k === 0
    ? testo('posizione.partenza')
    : [`${Math.ceil(k / 2)}${k % 2 ? '.' : '…'} ${descriviSan(sans[k - 1]!)}`, mossa && nomeGiudizio(mossa) ? testo(nomeGiudizio(mossa)!) : '', numero ?? ''].filter(Boolean).join(', ');
  const av = a.avanzamento;
  const fermata = a.stato === 'ferma' || a.stato === 'parziale' || a.stato === 'errore';
  const coloreNome = testo(bianco ? 'colore.bianco' : 'colore.nero').toLowerCase();

  // L'ordine nel documento segue ciò che si vede, così la tastiera non salta (vedi `analisi.css`).
  const grafico = (
    <div
        key="grafico"
        class="ana-grafico"
        onKeyDownCapture={(e) => {
          // Il grafico parla di mosse: per la posizione di partenza (prima della prima) ci si pensa qui.
          if (e.key !== 'Home' && !(e.key === 'ArrowLeft' && k <= 1) && !(e.key === 'ArrowRight' && k === 0)) return;
          e.preventDefault();
          e.stopPropagation();
          vaiA(e.key === 'ArrowRight' ? 1 : 0);
        }}
      >
        <GraficoPartita valutazioni={perGrafico} corrente={k - 1} onVai={(i) => vaiA(i + 1)} giudizi={giudizi} provvisori={provvisori} />
      </div>
  );

  const indietro = (
        <a key="indietro" class="pulsante-icona ana-indietro" href="#/partite" aria-label={testo(pc ? 'analisi.chiudi' : 'comune.indietro')} title={testo(pc ? 'analisi.chiudi' : 'comune.indietro')} onClick={(e) => tornaA(e, 'partite')}>
          <Icona nome="indietro" />
        </a>
  );
  const titolo = (
        <h1 key="titolo" id="titolo-pagina" class="solo-lettori" tabIndex={-1}>
          {testo('analisi.titolo')}{partita.oppElo ? `, ${testo('partite.avversario', { elo: partita.oppElo })}` : ''}{partita.playedAt ? `, ${dataDi(partita.playedAt)}` : ''}
        </h1>
  );
  const statoAnalisi = (
        <div key="stato" class="ana-stato" data-testid="ana-stato">
          {inCorso && (
            <>
              <div class="ana-avanti">
                <span>{av ? testo(av.passata === 1 ? 'analisi.analizzo' : 'analisi.momenti', { n: Math.min(av.totale, av.fatte + 1), t: av.totale }) : testo('stato.caricamento')}</span>
                <Avanzamento fatte={av?.fatte ?? 0} totale={av?.totale ?? 1} />
              </div>
              <Pulsante variante="testuale" onClick={() => { fuocoStato.current = true; a.ferma(); }} data-testid="ana-ferma">{testo('analisi.ferma')}</Pulsante>
            </>
          )}
          {fermata && (
            <>
              {a.stato === 'errore' && <span class="ana-guasto" role="alert">{testo(navigator.onLine ? 'analisi.motore' : 'stato.senzaRete')}</span>}
              <Pulsante variante="testuale" onClick={() => { fuocoStato.current = true; a.avvia(); }} data-testid="ana-riprendi">{testo(a.stato === 'errore' ? 'comune.riprova' : 'analisi.riprendi')}</Pulsante>
            </>
          )}
          {a.salvataggioFallito && <span class="ana-guasto" role="alert">{testo('stato.nonSalvato')}</span>}
        </div>
  );
  const valutazione = (
        <p key="numero" class={`ana-numero${!prova && eErrore(mossa) ? ' ana-numero-errore' : ''}`} data-testid="ana-valutazione">
          {numero ?? (inCorso ? '…' : a.stato === 'carico' ? '' : <span class="ana-senza">{testo('stato.analisiMancante')}</span>)}
        </p>
  );
  const gira = !telefono && <PulsanteIcona key="gira" icona="gira" etichetta={testo('comune.giraScacchiera')} premuto={girata} class="ana-gira" onClick={() => setGirata((g) => !g)} />;
  const disegnaPulsante = <span key="disegna" class="ana-disegna-posto">{disegna.pulsante}</span>;
  // Sul PC la valutazione è in testa e «chiudi» in fondo alla riga.
  const testata = pc
    ? [titolo, valutazione, statoAnalisi, disegnaPulsante, gira, indietro]
    : [indietro, titolo, statoAnalisi, valutazione, disegnaPulsante, gira];

  const elencoMosse = (
      <div key="mosse" class="ana-mosse" ref={elenco} data-testid="ana-mosse">
        <ElencoMosse
          forma={tabella ? 'tabella' : 'striscia'}
          mosse={sans}
          notazione={notazione}
          corrente={k - 1}
          onScegli={(i) => vaiA(i + 1)}
          giudizi={giudizi}
          provvisori={provvisori}
        />
      </div>
  );
  // Sta nella stessa casella dell'elenco mosse, che intanto non si vede: accendendo «Disegna» nulla si sposta.
  const barraDisegno = <div key="disegna-barra" class="ana-disegna">{disegna.barra}</div>;
  const parla = (
      <div key="maestro" class="ana-maestro" data-testid="ana-maestro">
        <FraseMaestro
          chi={imp.maestro}
          espressione={espressione}
          frase={frase}
          errore={errore}
          onDiPiu={!prova && spiegazione ? () => setSpiegaAperta(true) : undefined}
          refDiPiu={diPiu}
        />
        <FoglioSpiegazione
          aperto={spiegaAperta && !prova && !!spiegazione}
          onChiudi={() => {
            setSpiegaAperta(false);
            // Sul PC la frase era nascosta sotto la spiegazione: il fuoco torna a «Di più» quando ricompare.
            requestAnimationFrame(() => diPiu.current?.focus({ preventScroll: true }));
          }}
          chi={imp.maestro}
          espressione={espressione}
          spiegazione={spiegazione}
          frase={fraseFoglio}
          notazione={notazione}
          contestoColore={partita.myColor}
          approfondita={imp.spiegazione === 'approfondita'}
          onLinea={(l) => { if (!pc) setSpiegaAperta(false); anteprima.mostra(l); }}
        />
      </div>
  );
  const fila = (
      <div key="fila" class="fila ana-fila">
        <PulsanteIcona icona="indietro" etichetta={testo('comune.mossaPrecedente')} disabilitato={k === 0} onClick={() => vaiA(k - 1)} class="ana-prima" />
        {anteprima.attiva ? (
          <Pulsante variante="primario" onClick={anteprima.ripristina}>{testo('scheda.ripristina')}</Pulsante>
        ) : prova ? (
          <Pulsante key="torna" variante="primario" onClick={esci} data-testid="ana-torna">{testo('analisi.torna')}</Pulsante>
        ) : riprovabile ? (
          <Pulsante key="riprova" variante="primario" onClick={inizia} data-testid="ana-riprova">{testo('analisi.riprova')}</Pulsante>
        ) : !inCorso && a.positions.length > 0 ? (
          <Pulsante key="riepilogo" onClick={() => setRiepilogo(true)} data-testid="ana-apri-riepilogo">{testo('analisi.riepilogo')}</Pulsante>
        ) : <span class="ana-vuoto" />}
        <PulsanteIcona icona="avanti" etichetta={testo('comune.mossaSuccessiva')} disabilitato={k === n} onClick={() => vaiA(k + 1)} class="ana-dopo" />
      </div>
  );
  const mosse = [elencoMosse, barraDisegno];
  const sotto = pc ? [grafico, mosse, parla, fila]
    : tablet ? [parla, mosse, grafico, fila]
      : basso ? [mosse, parla, fila, grafico]
        : [mosse, grafico, parla, fila];

  return (
    <div ref={radice} class="ana" data-disegna={disegna.attivo ? 'si' : undefined} data-testid="analisi" data-stato={a.stato} data-ply={k} data-spiega={spiegaAperta && !prova ? 'si' : undefined}>
      <header class="ana-testa">{testata}</header>

      <div class="ana-campo">
        <div class="ana-tavola">
          <div class="ana-barra">
            {dato && <BarraValutazione valutazione={dato} direzione="verticale" girata={!bianco} sottile numero={false} />}
          </div>
          <div class="ana-posto">
            <Scacchiera
              fen={anteprima.proprieta.fen}
              lineaDaMostrare={anteprima.proprieta.lineaDaMostrare}
              onPassoLinea={anteprima.proprieta.onPassoLinea}
              orientamento={orientamento}
              ultimaMossa={anteprima.attiva ? undefined : ultima}
              bloccata={!prova || prova.stato === 'controllo' || prova.stato === 'giusta' || prova.stato === 'alternativa' || anteprima.attiva}
              frecce={freccia && !prova && !anteprima.attiva ? [{ ...freccia, tipo: 'maestro' }] : []}
              suoni={imp.suoni}
              volume={imp.volume}
              {...disegna.proprieta}
              onMossa={(m) => rispondi(m.uci, m.fenDopo)}
              latoMassimo={728}
              etichetta={testo('scacchiera.nome', { colore: coloreNome })}
            />
            {segno && (
              <span
                class={`ana-segno${segno === '?!' ? ' ana-segno-avviso' : ''}${mossa!.sicurezza === 'certo' ? '' : ' ana-segno-vuoto'}`}
                data-testid="ana-segno"
                data-casa={casa}
                aria-hidden="true"
                style={{ left: `${((bianco ? colonna : 7 - colonna) + 1) * 12.5}%`, top: `${(bianco ? 7 - riga : riga) * 12.5}%` }}
              >
                {segno}
              </span>
            )}
          </div>
        </div>
      </div>

      <p class="solo-lettori" role="status">{statoMossa}</p>

      {sotto}

      <FoglioInferiore aperto={riepilogo} titolo={testo('analisi.riepilogo')} onChiudi={() => setRiepilogo(false)}>
        <Riepilogo
          partita={partita}
          valutata={valutata}
          positions={a.positions}
          completa={a.stato === 'completa'}
          uscita={uscita}
          onGira={() => { setGirata((g) => !g); setRiepilogo(false); }}
        />
      </FoglioInferiore>
    </div>
  );
}
