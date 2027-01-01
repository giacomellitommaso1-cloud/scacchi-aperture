// La gara e la sua fine. Durante la gara nessun aiuto e nessuna valutazione. Le fasce intorno alla scacchiera hanno altezze
// proprie, uguali in gioco e a fine gara: la scacchiera non si sposta.
import { useEffect, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../../app/impostazioni';
import type { FrecciaScacchiera } from '../../board';
import { hashAllenamento } from '../allenamento-dati';
import { apriStorage } from '../../app/motore-completo';
import { testo } from '../../testi';
import '../../testi/giochi';
import type { EsitoSfida, StatoSfida } from '../../sfida';
import { Pulsante, PulsanteIcona } from '../../ui/Componenti';
import { FoglioSpiegazione } from '../../ui/FoglioSpiegazione';
import { FraseMaestro } from '../../ui/FraseMaestro';
import { Miniatura } from '../../ui/Miniatura';
import { pannelloAperto } from '../../ui/pila';
import { Scacchiera } from '../../ui/Scacchiera';
import { Timbro, type TipoTimbro } from '../../ui/Timbro';
import { mostraToast } from '../../ui/toast';
import { Barra } from '../../ui/Titoli';
import { testoSpiegazione } from '../allenamento/frase';
import type { Partita } from './dati';
import { passiDi, useErrore, type Passo } from './errore';

/** Tempo per leggere «analisi non disponibile» (il tempo della gara è fermo). */
const ATTESA_SENZA_ANALISI_MS = 2000;
/** Il segno dell'ultima risposta resta anche sopra la domanda dopo, per il tempo di vederlo. */
const SEGNO_MS = 1200;
/** Sotto questo tempo lo si annuncia una volta a chi legge lo schermo. Nessun colore e nessun lampeggio. */
const ANNUNCIO_MS = 30_000;

export const orologio = (ms: number): string => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const freccia = (uci: string, tipo: FrecciaScacchiera['tipo']): FrecciaScacchiera => ({ da: uci.slice(0, 2), a: uci.slice(2, 4), tipo });
const testoAvviso = (a: string): string => (impostazioni.value.lingua === 'it' ? a : testo('stato.nonSalvato'));

interface Props { partita: Partita; onEsci: () => void; onAncora: () => void }

export function Gioco({ partita, onEsci, onAncora }: Props) {
  const { sfida, regola, record } = partita;
  const [s, setS] = useState<StatoSfida>(sfida.stato);
  /** La mia mossa (o la risposta nei puzzle), sopra la posizione da cui è partita. */
  const [mossa, setMossa] = useState<{ da: string; fen: string; uci: string } | null>(null);
  const [giusteFinora, setGiuste] = useState(0);
  const [annuncio, setAnnuncio] = useState('');
  const [girata, setGirata] = useState(false);
  const contate = useRef(new Set<EsitoSfida>());
  const radice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const smetti = sfida.iscrivi((x) => {
      if (x.fase === 'esito' && !contate.current.has(x.esito)) {
        contate.current.add(x.esito);
        if (x.esito.risultato === 'giusta' || x.esito.risultato === 'equivalente') setGiuste((n) => n + 1);
      }
      setS(x);
    });
    setS(sfida.stato());
    const battito = window.setInterval(() => sfida.scatto(), 200);
    // App nascosta = pausa: la posizione resta coperta finché non si riprende.
    const nascosta = () => { if (document.visibilityState === 'hidden') sfida.pausa(); };
    const via = () => sfida.pausa();
    document.addEventListener('visibilitychange', nascosta);
    window.addEventListener('pagehide', via);
    nascosta(); // già in secondo piano quando la gara parte (preparata mentre si guardava altro)
    return () => {
      smetti();
      clearInterval(battito);
      document.removeEventListener('visibilitychange', nascosta);
      window.removeEventListener('pagehide', via);
      // Si lascia la gara: i punti fatti restano. Se non si salvano, lo si dice anche da fuori.
      const primaFinita = sfida.stato().fase === 'finita';
      sfida.chiudi();
      if (!primaFinita) {
        void sfida.salvata().then(() => {
          const fine = sfida.stato();
          if (fine.fase === 'finita' && fine.avviso) mostraToast(testoAvviso(fine.avviso));
        });
      }
    };
  }, []);

  // Dopo l'esito si va avanti da soli. In pausa il conto si ferma e riparte alla ripresa.
  const esito = s.fase === 'esito' ? s.esito : null;
  useEffect(() => {
    if (s.fase !== 'esito') return undefined;
    // «Fino all'errore», errore fatto: la fine si vede subito.
    if (s.ultima && regola === 'errore') { sfida.avanti(); return undefined; }
    const attesa = s.esito.risultato === 'senza-analisi' ? Math.max(ATTESA_SENZA_ANALISI_MS, s.attesaMs) : s.attesaMs;
    const t = window.setTimeout(() => sfida.avanti(), attesa);
    return () => clearTimeout(t);
  }, [s.fase, esito]);

  // Il tempo si annuncia a inizio, a 30 secondi e alla fine: l'orologio in vista non parla a ogni secondo.
  const restante = s.restanteMs;
  const soglia = restante === null ? null : restante === 0 ? 'zero' : restante <= ANNUNCIO_MS ? 'poco' : 'inizio';
  useEffect(() => {
    if (soglia === null || restante === null) return;
    setAnnuncio(soglia === 'zero' ? testo('tempo.finito') : testo('tempo.rimasto', { tempo: orologio(restante) }));
  }, [soglia]);

  useEffect(() => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (s.fase === 'pausa' || s.fase === 'finita') radice.current?.querySelector<HTMLElement>('[data-testid="gara-principale"]')?.focus({ preventScroll: true });
  }, [s.fase]);

  // Tastiera (DESIGN_V3 4.28): P pausa nelle gare a tempo, F gira.
  useEffect(() => {
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || pannelloAperto()) return;
      const t = e.target as HTMLElement;
      if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === 'p' && regola === 'tempo') {
        if (sfida.stato().fase === 'pausa') sfida.riprendi();
        else sfida.pausa();
      } else if (k === 'f') setGirata((g) => !g);
      // «Invio» va avanti (DESIGN_V3 4.28) anche se il fuoco non è sul pulsante principale.
      else if (k === 'enter' && !t.closest('button, a, summary, [role="gridcell"]')) {
        radice.current?.querySelector<HTMLElement>('[data-testid="gara-principale"]')?.click();
      }
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);

  if (s.fase === 'finita') return <Fine partita={partita} stato={s} radice={radice} onEsci={onEsci} onAncora={onAncora} />;

  const inPausa = s.fase === 'pausa';
  // In pausa non c'è la domanda nello stato: la scacchiera resta montata (e nascosta) con l'ultima.
  return <InCorso {...{ partita, s, mossa, setMossa, giusteFinora, annuncio, girata, inPausa, radice, onEsci }} record={record} />;
}

interface PropsInCorso {
  partita: Partita;
  s: Exclude<StatoSfida, { fase: 'finita' }>;
  mossa: { da: string; fen: string; uci: string } | null;
  setMossa: (m: { da: string; fen: string; uci: string } | null) => void;
  giusteFinora: number;
  record: number | undefined;
  annuncio: string;
  girata: boolean;
  inPausa: boolean;
  radice: { current: HTMLDivElement | null };
  onEsci: () => void;
}

function InCorso({ partita, s, mossa, setMossa, giusteFinora, record, annuncio, girata, inPausa, radice, onEsci }: PropsInCorso) {
  const { sfida, regola } = partita;
  const imp = impostazioni.value;
  const ultima = useRef<{ fen: string; lato: 'w' | 'b'; mossa: string | undefined }>({ fen: '', lato: 'w', mossa: undefined });
  const avversario = useRef<{ numero: number; uci: string } | null>(null);
  if (s.fase !== 'pausa') {
    const d = s.fase === 'domanda' ? s.domanda : s.esito.domanda;
    const risposta = s.fase === 'domanda' && avversario.current?.numero === s.numero ? avversario.current.uci : undefined;
    const prima = d.carta.tipo === 'repertorio' ? d.carta.mosse.at(-1) : risposta ?? d.carta.puzzle.moves[0];
    ultima.current = { fen: d.fen, lato: d.lato, mossa: prima };
  }
  const q = ultima.current;
  const esito = s.fase === 'esito' ? s.esito : null;
  const mia = mossa && mossa.da === q.fen ? mossa : null;
  const sbagliata = esito?.risultato === 'sbagliata';
  // Sbagliata: la posizione di prima con la mossa giusta (DESIGN_V3 4.14). Altrimenti resta la mia mossa.
  const mostrata = mia && !sbagliata ? { fen: mia.fen, ultima: mia.uci } : { fen: q.fen, ultima: q.mossa };
  const orientamento = (q.lato === 'w') !== girata ? 'bianco' : 'nero';
  const timbri: Partial<Record<EsitoSfida['risultato'], { tipo: TipoTimbro; parola: string }>> = {
    giusta: { tipo: 'giusto', parola: testo('esito.giusta') },
    equivalente: { tipo: 'giusto', parola: testo('esito.vaBene') },
    sbagliata: { tipo: 'errore', parola: testo('esito.sbagliata') },
  };
  const timbro = esito ? timbri[esito.risultato] : undefined;
  const muove = testo(q.lato === 'w' ? 'colore.muoveBianco' : 'colore.muoveNero');
  const restante = s.restanteMs;
  // L'attesa dopo l'esito è breve: il segno resta ancora un poco, finché non si risponde di nuovo.
  const [ultimoSegno, setSegno] = useState<{ tipo: TipoTimbro; parola: string } | null>(null);
  const senzaAnalisi = esito?.risultato === 'senza-analisi';
  const segnoOra = senzaAnalisi ? { tipo: 'avviso' as const, parola: testo('stato.analisiMancante').replace(/\.$/, '') } : timbro;
  useEffect(() => {
    if (segnoOra) { setSegno(segnoOra); return undefined; }
    const t = window.setTimeout(() => setSegno(null), SEGNO_MS);
    return () => clearTimeout(t);
  }, [esito]);
  const segno = segnoOra ?? (s.fase === 'domanda' && !mia ? ultimoSegno : null);
  const punti = regola === 'tempo' && restante !== null && (
    <p class="gara-record" data-testid="gara-punteggio"><b>{giusteFinora}</b> {testo(giusteFinora === 1 ? 'tempo.giusta' : 'tempo.giuste')}</p>
  );

  const onMossa = (m: { uci: string; fenDopo: string }): boolean => {
    if (s.fase !== 'domanda' || (mossa && mossa.da === q.fen)) return false;
    const numero = s.numero;
    setMossa({ da: q.fen, fen: m.fenDopo, uci: m.uci });
    void sfida.rispondi(m.uci).then((r) => {
      if (r === null) setMossa(null);
      else if (r.avversario) {
        avversario.current = { numero, uci: r.avversario };
        setMossa(null);
      }
    });
    return true;
  };

  const centro = regola === 'errore' ? (
    <p class="gara-conto" data-testid="gara-fila"><b>{giusteFinora}</b> {testo('gara.diFila')}</p>
  ) : restante === null ? (
    <p class="gara-conto" data-testid="gara-fila"><b>{giusteFinora}</b></p>
  ) : (
    <div class="gara-tempo">
      <span class="gara-orologio" role="timer" aria-label={testo('tempo.rimasto', { tempo: orologio(restante) })} data-testid="gara-orologio">{orologio(restante)}</span>
      <span class="gara-barra" aria-hidden="true"><span style={{ width: `${(restante / (partita.minuti * 60_000)) * 100}%` }} /></span>
    </div>
  );

  return (
    <div ref={radice} class="gara" data-testid="gara" data-fase={s.fase} data-regola={regola}>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">{testo(regola === 'errore' ? 'pal.errore' : 'tempo.titolo')}</h1>
      <div class="gara-testa">
        <Barra
          esci
          onIndietro={onEsci}
          centro={centro}
          destra={regola === 'tempo'
            ? <>{punti}{!inPausa && <PulsanteIcona icona="pausa" etichetta={testo('comune.pausa')} onClick={() => sfida.pausa()} />}</>
            : record !== undefined && <p class="gara-record" data-testid="gara-record"><b>{record}</b> {testo('gara.record')}</p>}
        />
      </div>
      <div class="gara-timbro" role="status" data-testid="gara-timbro">
        {!inPausa && segno && <Timbro tipo={segno.tipo} parola={segno.parola} />}
      </div>
      <div class="gara-campo">
        <div class={inPausa ? 'gara-scacchiera gara-coperta' : 'gara-scacchiera'}>
          <Scacchiera
            fen={mostrata.fen}
            orientamento={orientamento}
            bloccata={s.fase !== 'domanda' || mia !== null}
            ultimaMossa={mostrata.ultima}
            frecce={sbagliata ? [freccia(esito.giusta, 'giusta')] : []}
            suoni={imp.suoni}
            volume={imp.volume}
            onMossa={onMossa}
            latoMassimo={960}
            etichetta={testo('scacchiera.nome', { colore: testo(orientamento === 'bianco' ? 'colore.bianco' : 'colore.nero').toLowerCase() })}
          />
        </div>
        {inPausa && (
          <div class="gara-pausa" data-testid="gara-pausa">
            <h2>{testo('tempo.inPausa')}</h2>
            <Pulsante variante="primario" onClick={() => sfida.riprendi()} data-testid="gara-principale">{testo('comune.riprendi')}</Pulsante>
            <Pulsante variante="testuale" onClick={() => sfida.chiudi()}>{testo('tempo.finisci')}</Pulsante>
          </div>
        )}
      </div>
      <div class="gara-sotto">
        {!inPausa && (
          <>
            <p class="gara-turno" data-testid="gara-turno"><span class={`gara-colore gara-colore-${q.lato}`} aria-hidden="true" />{testo('colore.toccaATe')}<span class="solo-lettori">. {muove}</span></p>
            <p class="gara-nota" role="status" data-testid="gara-nota">
              {senzaAnalisi ? testo('gara.valeZero') : restante === 0 ? testo('tempo.finito') : ''}
            </p>
            {s.fase === 'esito' && s.avviso && <p class="gara-guasto" role="alert">{testoAvviso(s.avviso)}</p>}
            {partita.avviso && <p class="gara-nota">{partita.avviso}</p>}
          </>
        )}
      </div>
      <p class="solo-lettori" role="status">{annuncio}</p>
    </div>
  );
}

interface PropsFine extends Props {
  stato: Extract<StatoSfida, { fase: 'finita' }>;
  radice: { current: HTMLDivElement | null };
}

function Fine({ partita, stato, radice, onEsci, onAncora }: PropsFine) {
  const { regola, record } = partita;
  const { riepilogo, avviso } = stato;
  const [rivisto, setRivisto] = useState<EsitoSfida | null>(null);
  // Entrando in «rivedi» il fuoco va al titolo, uscendo torna alla posizione che si era aperta: il comando premuto sparisce.
  const aperta = useRef<number | null>(null);
  useEffect(() => {
    if (aperta.current === null) return;
    if (rivisto) document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
    else radice.current?.querySelectorAll<HTMLElement>('[data-testid="gara-rivedi"]')[aperta.current]?.focus({ preventScroll: true });
  }, [rivisto]);
  const nuovo = riepilogo.giuste > (record ?? 0) && record !== undefined;
  const lista = regola === 'tempo' && !rivisto;
  const errore = regola === 'errore' ? riepilogo.errori[0] ?? null : rivisto;
  const salvataggio = avviso ? <p class="gara-guasto" role="alert" data-testid="gara-avviso">{testoAvviso(avviso)}</p> : null;
  const ancora = <Pulsante variante="primario" onClick={onAncora} data-testid="gara-principale">{testo('comune.ancora')}</Pulsante>;
  const barra = (
    <div class="gara-testa">
      <Barra
        esci={!rivisto}
        onIndietro={rivisto ? () => setRivisto(null) : onEsci}
        {...(regola === 'errore'
          ? {
            centro: <p class="gara-conto" data-testid="gara-fila"><b>{riepilogo.giuste}</b> {testo('gara.diFila')}</p>,
            destra: (record !== undefined || riepilogo.giuste > 0) && <p class="gara-record" data-testid="gara-record"><b>{Math.max(record ?? 0, riepilogo.giuste)}</b> {testo('gara.record')}</p>,
          }
          : { titolo: testo('tempo.titolo') })}
      />
    </div>
  );

  if (lista) {
    return (
      <div ref={radice} class="gara gara-risultato" data-testid="gara" data-fase="finita" data-regola={regola}>
        {barra}
        <div class="gara-numero" role="status">
          {nuovo && <Timbro tipo="giusto" parola={testo('gara.recordNuovo')} />}
          {riepilogo.risposte === 0
            ? <p>{testo('tempo.nessuna')}</p>
            : <p data-testid="gara-punti"><b>{riepilogo.giuste}</b> {testo('tempo.risultato', { t: riepilogo.risposte })}</p>}
          {riepilogo.motivo === 'senza-analisi' && <p class="gara-nota">{testo('gara.chiusaDati')}</p>}
          {riepilogo.motivo === 'contenuti' && partita.cosa === 'aperture' && <p class="gara-nota">{testo('gara.tutte')}</p>}
          {record !== undefined && !nuovo && <p class="gara-nota" data-testid="gara-record"><b>{record}</b> {testo('gara.record')}</p>}
        </div>
        {salvataggio}
        {riepilogo.errori.length > 0 && (
          <ul class="gara-errori">
            {riepilogo.errori.slice(0, 3).map((e, i) => (
              <li key={i}>
                <button type="button" onClick={() => { aperta.current = i; setRivisto(e); }} data-testid="gara-rivedi">
                  <span aria-hidden="true"><Miniatura fen={e.domanda.fen} orientamento={e.domanda.lato === 'w' ? 'bianco' : 'nero'} etichetta="" /></span>
                  <span>{testo('giorno.rivedi')}<span class="solo-lettori"> {i + 1}</span></span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <div class="gara-azioni">
          <Pulsante onClick={onEsci}>{testo('comune.fatto')}</Pulsante>
          {ancora}
        </div>
      </div>
    );
  }

  const parola = nuovo ? testo('gara.recordNuovo') : testo('gara.finita');
  // Rosso solo se un errore c'è stato davvero.
  const tipo: TipoTimbro = nuovo ? 'giusto' : riepilogo.errori.length > 0 ? 'errore' : riepilogo.motivo === 'senza-analisi' ? 'avviso' : 'giusto';
  return (
    <div ref={radice} class={errore ? 'gara' : 'gara gara-risultato'} data-testid="gara" data-fase="finita" data-regola={regola}>
      {/* In «A tempo» il titolo è già nella barra: un solo `h1`. */}
      {regola === 'errore' && <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">{testo('pal.errore')}</h1>}
      {barra}
      <div class="gara-timbro" role="status" data-testid="gara-timbro">
        {regola === 'errore' && <Timbro tipo={tipo} parola={parola} />}
      </div>
      {errore
        ? <Spiegato key={errore.domanda.carta.item + errore.giocata} errore={errore}>{(rivedi, ripassa) => (
          <div class="gara-azioni">
            {rivedi}
            {regola === 'errore' && ripassa}
            {regola === 'errore' && ancora}
          </div>
        )}</Spiegato>
        : <SenzaErrore motivo={riepilogo.motivo}>{ancora}</SenzaErrore>}
      {salvataggio}
    </div>
  );
}

/** Finita senza errori: domande finite o troppe mosse senza analisi. */
function SenzaErrore({ motivo, children }: { motivo: string; children: preact.ComponentChildren }) {
  return (
    <>
      <div class="gara-sotto gara-senza">
        <FraseMaestro
          chi={impostazioni.value.maestro} espressione={motivo === 'contenuti' ? 'approva' : 'riflette'}
          frase={testo(motivo === 'senza-analisi' ? 'gara.chiusaDati' : motivo === 'contenuti' ? 'gara.tutte' : 'gara.finita')}
        />
      </div>
      <div class="gara-azioni">{children}</div>
    </>
  );
}

/** Un errore: posizione, linea dai dati, maestro con la spiegazione. Ciò che i dati non hanno è «non disponibile». */
function Spiegato({ errore, children }: {
  errore: EsitoSfida;
  children: (rivedi: preact.ComponentChildren, ripassa: preact.ComponentChildren) => preact.ComponentChildren;
}) {
  const imp = impostazioni.value;
  const x = useErrore(errore);
  /** `null` = la posizione di cui parla la frase; poi quella che si è scelta con le frecce. */
  const [scorso, setScorso] = useState<{ passi: Passo[]; k: number } | null>(null);
  const [foglio, setFoglio] = useState(false);
  const [scheda, setScheda] = useState<string | null>(null);
  const carta = errore.domanda.carta;

  // «Ripassa» c'è solo per una posizione che ho già studiato: è l'allenamento normale di quella scheda.
  useEffect(() => {
    if (carta.tipo !== 'repertorio') return;
    let vivo = true;
    apriStorage().then((st) => st.cards.list()).then((c) => {
      if (vivo && c.some((y) => y.id === carta.cardId && !y.deleted && !y.suspended && y.uci === carta.uci)) setScheda(carta.cardId);
    }).catch(() => undefined);
    return () => { vivo = false; };
  }, []);

  const passi = scorso?.passi ?? x?.passi ?? [{ fen: errore.domanda.fen }];
  const k = scorso?.k ?? x?.inizio ?? 0;
  const passo = passi[k]!;
  const vai = (d: number) => setScorso((p) => {
    const da = p ?? { passi, k };
    return { passi: da.passi, k: Math.min(da.passi.length - 1, Math.max(0, da.k + d)) };
  });
  // ← → scorrono la linea (DESIGN_V3 4.28).
  useEffect(() => {
    if (!scorso) return undefined;
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || pannelloAperto()) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if ((e.target as HTMLElement).closest('textarea, select, input, [contenteditable], [role="gridcell"]')) return;
      e.preventDefault();
      vai(e.key === 'ArrowLeft' ? -1 : 1);
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [scorso !== null]);

  const lato = errore.domanda.lato;
  const orientamento = lato === 'w' ? 'bianco' : 'nero';
  const rivedi = x && x.passi.length > 1 && (
    <Pulsante variante="testuale" data-testid="gara-linea" onClick={() => setScorso({ passi: x.passi, k: 0 })}>
      {testo('giorno.rivedi')}
    </Pulsante>
  );
  const ripassa = scheda && <Pulsante variante="testuale" href={hashAllenamento({ scheda })} data-testid="gara-ripassa">{testo('gara.ripassa')}</Pulsante>;
  const spiegazione = x?.spiegazione ?? null;
  const frase = !x ? testo('stato.caricamento')
    : spiegazione ? testoSpiegazione(spiegazione, imp.notazione) ?? testo('stato.spiegazioneMancante')
      : testo(x.senzaAnalisi ? 'stato.analisiMancante' : 'stato.spiegazioneMancante');
  return (
    <>
      <div class="gara-campo">
        <div class="gara-scacchiera">
          <Scacchiera
            fen={passo.fen}
            orientamento={orientamento}
            bloccata
            ultimaMossa={passo.ultima}
            frecce={passo.freccia ? [passo.freccia] : []}
            suoni={imp.suoni}
            volume={imp.volume}
            latoMassimo={960}
            etichetta={testo('scacchiera.nome', { colore: testo(lato === 'w' ? 'colore.bianco' : 'colore.nero').toLowerCase() })}
          />
        </div>
      </div>
      <div class="gara-sotto">
        {scorso && (
          <div class="gara-passi" data-testid="gara-passi" data-passo={k}>
            <PulsanteIcona icona="indietro" etichetta={testo('comune.mossaPrecedente')} disabilitato={k === 0} onClick={() => vai(-1)} />
            <p role="status">{testo('linea.mossa', { n: k, t: passi.length - 1 })}</p>
            <PulsanteIcona icona="avanti" etichetta={testo('comune.mossaSuccessiva')} disabilitato={k === passi.length - 1} onClick={() => vai(1)} />
          </div>
        )}
        <FraseMaestro
          chi={imp.maestro}
          espressione={x?.senzaAnalisi ? 'riflette' : 'avverte'}
          errore={x !== null && !x.senzaAnalisi}
          frase={frase}
          onDiPiu={spiegazione ? () => setFoglio(true) : undefined}
        />
        <FoglioSpiegazione
          aperto={foglio && spiegazione !== null}
          onChiudi={() => setFoglio(false)}
          chi={imp.maestro}
          espressione="avverte"
          spiegazione={spiegazione}
          notazione={imp.notazione}
          contestoColore={lato}
          approfondita={imp.spiegazione === 'approfondita'}
          onLinea={(l) => {
            // Una linea toccata nel testo si scorre allo stesso modo, dalla sua prima mossa.
            setFoglio(false);
            const nuovi = passiDi(l.fen, l.mosse);
            setScorso({ passi: nuovi, k: Math.min(1, nuovi.length - 1) });
          }}
        />
      </div>
      {children(rivedi, ripassa)}
    </>
  );
}
