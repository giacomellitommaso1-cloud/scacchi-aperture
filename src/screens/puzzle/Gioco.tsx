// Un puzzle di «Puzzle» (DESIGN_V3 4.10). Punteggio e salvataggio stanno in `puzzles/sessione`; qui c'è solo ciò che si
// vede. Nessun testo scacchistico: la spiegazione viene dai fatti verificati sulla soluzione dell'archivio, i nomi dei temi
// da `temi.ts`. Ogni fascia intorno alla scacchiera ha un'altezza sua: la scacchiera non si sposta mai.
import type { ComponentChildren } from 'preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../../app/impostazioni';
import type { LineaScacchiera } from '../../board';
import { applicaUci } from '../../core/chess';
import { lessicoGiudizi, spiegaPuzzle } from '../../puzzles';
import type { SessionePuzzle } from '../../puzzles';
import { linguaAttiva, testo } from '../../testi';
import { Pulsante } from '../../ui/Componenti';
import { FoglioSpiegazione } from '../../ui/FoglioSpiegazione';
import { Mossa, sanDi } from '../../ui/Mossa';
import { descriviSan } from '../../ui/notazione';
import { pannelloAperto } from '../../ui/pila';
import { Scacchiera } from '../../ui/Scacchiera';
import { Timbro } from '../../ui/Timbro';
import { Barra } from '../../ui/Titoli';
import { NOMI_TEMI } from './temi';
import { NOMI_TEMI as NOMI_CORSO } from '../../course/temi';

type Fase = 'gioco' | 'risolto' | 'fallito' | 'soluzione';
interface Mia { fen: string; uci: string }

const PAUSA_RISPOSTA_MS = 450;
const DURATA_RISPOSTA_MS = 350;
const PAUSA_RITORNO_MS = 300;
/** La fase di gioco non è il tema del problema: non si rivela come tale. */
const FASI = new Set(['opening', 'middlegame', 'endgame']);

/** In italiano gli otto temi del corso hanno il nome del corso, lo stesso delle spiegazioni; gli altri quello di Lichess. */
export const nomeTema = (id: string): string | undefined =>
  linguaAttiva.value === 'en' ? NOMI_TEMI[id]?.[1] : (Object.hasOwn(NOMI_CORSO, id) ? NOMI_CORSO[id as keyof typeof NOMI_CORSO] : NOMI_TEMI[id]?.[0]);
const conSegno = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

interface Props {
  sessione: SessionePuzzle;
  punti: { r: number; provvisorio: boolean };
  /** Senza punteggio: che cosa si sta facendo («Dalle mie aperture», il tema scelto). Con il punteggio non c'è. */
  modo?: ComponentChildren;
  onEsci: () => void;
  onAvanti: () => Promise<void>;
  /** Un solo tentativo, uguale per tutti (sfida del giorno): niente «Aiuto», né col pulsante né con «S». */
  senzaAiuto?: boolean;
  /** Il tentativo è stato salvato: chi sta sopra rilegge il punteggio. */
  onDeciso: () => void;
}

export function Gioco({ sessione, punti, modo, onEsci, onAvanti, onDeciso, senzaAiuto = false }: Props) {
  const { puzzle } = sessione;
  const imp = impostazioni.value;
  const inizio = useMemo(() => sessione.vista(), [sessione]);
  const lato = inizio.lato;
  const quante = Math.ceil((puzzle.moves.length - 1) / 2);
  
  const [fen, setFen] = useState(inizio.fen);
  const [ultima, setUltima] = useState<string | undefined>(puzzle.moves[0]);
  const [occupata, setOccupata] = useState(false);
  const [mossaMostrata, setMossaMostrata] = useState<string | undefined>();
  const [linea, setLinea] = useState<LineaScacchiera | undefined>();
  const [cerchio, setCerchio] = useState<string | null>(null);
  const [fase, setFase] = useState<Fase>('gioco');
  const [mie, setMie] = useState<Mia[]>([]);
  /** Risolto con un altro matto: la posizione raggiunta, diversa da quella dell'archivio. */
  const [altro, setAltro] = useState<{ fen: string; uci: string } | null>(null);
  const [sbagliata, setSbagliata] = useState(false);
  const [nonSalvato, setNonSalvato] = useState(false);
  const [annuncio, setAnnuncio] = useState('');
  const [foglio, setFoglio] = useState(false);
  const [anteprima, setAnteprima] = useState(false);
  const [girata, setGirata] = useState(false);
  const [carico, setCarico] = useState(false);
  const timer = useRef<number[]>([]);
  const montato = useRef(true);
  const lavoro = useRef(false);
  const contatore = useRef(0);
  const radice = useRef<HTMLDivElement>(null);
  const righe = useRef<HTMLOListElement>(null);
  const v = sessione.vista();
  const finito = fase === 'risolto' || fase === 'soluzione';

  const dopo = (ms: number, f: () => void): void => { timer.current.push(window.setTimeout(f, ms)); };
  const ferma = (): void => { timer.current.forEach((t) => clearTimeout(t)); timer.current = []; };
  useEffect(() => { montato.current = true; return () => { montato.current = false; ferma(); }; }, []);
  useEffect(() => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); }, []);
  // Il punteggio si decide anche al primo errore o aiuto: chi sta sopra lo rilegge.
  useEffect(() => { if (v.riuscito !== null) onDeciso(); }, [v.riuscito]);
  // Deciso il puzzle, il fuoco va al comando principale (tastiera e lettore di schermo).
  useEffect(() => {
    if (fase !== 'gioco') radice.current?.querySelector<HTMLElement>('[data-testid="puz-principale"]')?.focus({ preventScroll: true });
  }, [fase]);

  // Con una soluzione lunga resta in vista l'ultima mossa scritta.
  useEffect(() => {
    const l = righe.current;
    const ultima = l?.querySelectorAll<HTMLElement>('.pz-riga-fatta');
    const e = ultima?.[ultima.length - 1];
    if (l && e) l.scrollTop = Math.max(0, e.offsetTop - l.offsetTop + e.offsetHeight - l.clientHeight);
  }, [mie.length]);

  /** La linea intera della soluzione: le mie mosse con la loro posizione, e la posizione finale. */
  const intera = (fenDa: string, mosse: readonly string[]): { mie: Mia[]; fine: string } => {
    let f = fenDa;
    const out: Mia[] = [];
    mosse.forEach((uci, i) => {
      if (i % 2 === 0) out.push({ fen: f, uci });
      f = applicaUci(f, uci);
    });
    return { mie: out, fine: f };
  };

  const onMossa = (m: { uci: string; fenDopo: string }): boolean => {
    if (fase !== 'gioco' || occupata || lavoro.current) return false;
    lavoro.current = true;
    const prima = { fen, ultima };
    setOccupata(true);
    setCerchio(null);
    setSbagliata(false);
    setNonSalvato(false);
    setFen(m.fenDopo);
    setUltima(m.uci);
    const torna = (poi: () => void): void => dopo(PAUSA_RITORNO_MS, () => { setFen(prima.fen); setUltima(prima.ultima); poi(); });
    sessione.gioca(m.uci).then((r) => {
      if (!montato.current) return;
      lavoro.current = false;
      switch (r.tipo) {
        case 'illegale':
          torna(() => setOccupata(false));
          return;
        case 'sbagliata':
          setSbagliata(true);
          torna(() => setOccupata(false));
          return;
        case 'fallito':
          setFase('fallito');
          torna(() => undefined);
          return;
        case 'risolto':
          if (r.fenDopoMossa !== intera(inizio.fenIniziale, puzzle.moves.slice(1)).fine) setAltro({ fen: r.fenDopoMossa, uci: m.uci });
          setMie((x) => [...x, { fen: prima.fen, uci: m.uci }]);
          setFase('risolto');
          return;
        case 'giusta':
          setMie((x) => [...x, { fen: prima.fen, uci: m.uci }]);
          dopo(PAUSA_RISPOSTA_MS, () => {
            setMossaMostrata(r.risposta);
            setAnnuncio(testo('all.haGiocatoAvversario', { mossa: descriviSan(sanDi(r.fenDopoMossa, r.risposta)) }).replace(/^\. /, ''));
          });
          dopo(PAUSA_RISPOSTA_MS + DURATA_RISPOSTA_MS, () => {
            setFen(r.stato.fen);
            setUltima(r.risposta);
            setMossaMostrata(undefined);
            setOccupata(false);
          });
      }
    }, () => {
      // Niente salvato: la sessione non è avanzata e si può rigiocare.
      if (!montato.current) return;
      lavoro.current = false;
      setNonSalvato(true);
      torna(() => setOccupata(false));
    });
    return true;
  };

  const inFila = async (f: () => Promise<void>): Promise<void> => {
    if (lavoro.current) return;
    lavoro.current = true;
    setNonSalvato(false);
    try { await f(); } catch { if (montato.current) setNonSalvato(true); }
    lavoro.current = false;
  };
  const aiuto = (): void => {
    if (senzaAiuto || fase !== 'gioco' || occupata) return;
    void inFila(async () => {
      const da = await sessione.aiuto();
      if (!montato.current || da === null) return;
      setCerchio(da);
      setSbagliata(false);
      setAnnuncio(testo('all.muoviDa', { casa: da }));
    });
  };
  const soluzione = (): void => {
    void inFila(async () => {
      const s = await sessione.soluzione();
      if (!montato.current) return;
      ferma();
      const t = intera(s.fen, s.mosse);
      setMie(t.mie);
      setCerchio(null);
      setSbagliata(false);
      setMossaMostrata(undefined);
      setOccupata(false);
      setFen(s.fen);
      setUltima(puzzle.moves[0]);
      contatore.current += 1;
      setLinea({ id: contatore.current, mosse: s.mosse });
      setFase('soluzione');
      let f = s.fen;
      setAnnuncio(s.mosse.map((u) => { const detta = descriviSan(sanDi(f, u)); f = applicaUci(f, u); return detta; }).join(', '));
    });
  };

  const spiegazione = useMemo(() => (finito ? spiegaPuzzle(puzzle, lessicoGiudizi) : null), [finito, puzzle]);
  // Un chip della spiegazione fa rivedere una linea sulla scacchiera; «Ripristina» torna alla fine della soluzione.
  const mostraLinea = (l: { fen: string; mosse: string[] }): void => {
    setFoglio(false);
    setAnteprima(true);
    setFen(l.fen);
    setUltima(undefined);
    contatore.current += 1;
    setLinea({ id: contatore.current, mosse: l.mosse });
  };
  const ripristina = (): void => {
    setAnteprima(false);
    setLinea(undefined);
    setFen(altro?.fen ?? intera(inizio.fenIniziale, puzzle.moves.slice(1)).fine);
    setUltima(altro?.uci ?? puzzle.moves.at(-1));
    dopo(0, () => radice.current?.querySelector<HTMLElement>('[data-testid="puz-principale"]')?.focus({ preventScroll: true }));
  };

  const avanti = (e: MouseEvent): void => {
    if (carico) return;
    if (e.detail > 1) return;
    setCarico(true);
    void onAvanti().finally(() => { if (montato.current) setCarico(false); });
  };

  // Tastiera (DESIGN 7): S aiuto, F gira, Invio il comando principale.
  const tasti = useRef<(e: KeyboardEvent) => void>(() => undefined);
  tasti.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat || pannelloAperto()) return;
    const t = e.target as HTMLElement;
    if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 's') aiuto();
    else if (k === 'f') setGirata((g) => !g);
    else if (e.key === 'Enter' && !t.closest('button, a, [role="gridcell"], summary')) {
      radice.current?.querySelector<HTMLElement>('[data-testid="puz-principale"]')?.click();
    }
  };
  useEffect(() => {
    const giu = (e: KeyboardEvent) => tasti.current(e);
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);

  const variazione = v.variazione;
  const punteggio = variazione ? { r: variazione.dopo, provvisorio: variazione.provvisorio } : { r: Math.round(punti.r), provvisorio: punti.provvisorio };
  // Prima il tipo di problema; se i dati hanno solo la fase di gioco, quella.
  const noti = finito ? (v.temi ?? []).filter((t) => nomeTema(t) !== undefined) : [];
  const tipi = noti.filter((t) => !FASI.has(t));
  const temi = (tipi.length ? tipi : noti).slice(0, 2).map((t) => nomeTema(t)!);
  const esitoTimbro = finito
    ? (v.riuscito ? { tipo: 'giusto' as const, parola: testo('puzzle.risolto') } : fase === 'risolto' ? { tipo: 'avviso' as const, parola: testo('puzzle.risolto') } : { tipo: 'errore' as const, parola: testo('puzzle.nonRisolto') })
    : fase === 'fallito' ? { tipo: 'errore' as const, parola: testo('puzzle.nonRisolto') } : null;
  const muove = testo(lato === 'w' ? 'colore.muoveBianco' : 'colore.muoveNero');
  const prefisso = (i: number): string => `${i + 1}${lato === 'w' ? '.' : '…'}`;
  const orientamento = (lato === 'w') !== girata ? 'bianco' : 'nero';
  const fatto = fase === 'soluzione' || fase === 'risolto';

  return (
    <div ref={radice} class="pz puz-gioco" data-puzzle-id={puzzle.id} data-fase={fase}>
      <div class="pz-barra">
        <Barra
          esci
          onIndietro={onEsci}
          destra={modo !== undefined
            ? <div class="pz-modo">{modo}</div>
            : (
              <p class="pz-punti" data-testid="puz-punti">
                <span><b>{punteggio.r}</b> {testo('puzzle.punti')}</span>
                {punteggio.provvisorio && <span class="pz-provvisorio">{testo('puzzle.provvisorio')}</span>}
              </p>
            )}
        />
      </div>

      <div class="pz-turno">
        <h1 id="titolo-pagina" tabIndex={-1} class={esitoTimbro ? 'solo-lettori' : undefined}>
          <span class={`pz-colore pz-colore-${lato}`} aria-hidden="true" />{muove}
        </h1>
        {esitoTimbro && <span data-testid="puz-timbro"><Timbro tipo={esitoTimbro.tipo} parola={esitoTimbro.parola} /></span>}
      </div>

      <div class="pz-campo">
        <div class="pz-cornice">
          <Scacchiera
            fen={fen}
            orientamento={orientamento}
            bloccata={occupata || fase !== 'gioco'}
            ultimaMossa={ultima}
            cerchi={cerchio ? [{ casa: cerchio, tipo: 'giusta' }] : []}
            suoni={imp.suoni}
            volume={imp.volume}
            mossaDaMostrare={mossaMostrata}
            onMossa={onMossa}
            lineaDaMostrare={linea}
            onPassoLinea={(_i, uci, f) => { setFen(f); setUltima(uci); }}
            latoMassimo={960}
            etichetta={testo('scacchiera.nome', { colore: testo(orientamento === 'bianco' ? 'colore.bianco' : 'colore.nero').toLowerCase() })}
          />
        </div>
      </div>

      <ol ref={righe} class={quante > 3 ? 'pz-righe pz-righe-tante' : 'pz-righe'} aria-label={testo('puzzle.daTrovare')}>
        {Array.from({ length: quante }, (_, i) => {
          const m = mie[i];
          return (
            <li key={i} class={m ? 'pz-riga pz-riga-fatta' : 'pz-riga'}>
              <span class="pz-numero">{prefisso(i)}</span>
              {m && <Mossa fen={m.fen} uci={m.uci} notazione={imp.notazione} />}
            </li>
          );
        })}
      </ol>

      <div class="pz-esito" data-testid="puz-esito">
        <div role="status" class="pz-stato">
          {esitoTimbro && <span class="solo-lettori">{esitoTimbro.parola}. </span>}
          {sbagliata && !esitoTimbro && <Timbro tipo="errore" parola={testo('puzzle.sbagliata')} />}
          {variazione && finito && <span class="pz-delta">{testo('puzzle.variazione', { delta: conSegno(variazione.delta), n: variazione.dopo })}</span>}
          {variazione && !finito && (sbagliata || fase === 'fallito' || cerchio) && <span class="pz-delta">{conSegno(variazione.delta)}</span>}
          {altro && <span class="pz-nota" data-testid="puz-altro">{testo('puzzle.altroMatto')}</span>}
          {temi.length > 0 && <span class="pz-temi" data-testid="puz-temi">{temi.join(' · ')}</span>}
          {finito && spiegazione === null && <span class="pz-nota">{testo('stato.analisiMancante')}</span>}
          <span class="solo-lettori">{annuncio}</span>
        </div>
        {nonSalvato && <p class="pz-guasto" role="alert">{testo('stato.nonSalvato')}</p>}
      </div>

      <div class="pz-spiega">
        <FoglioSpiegazione
          aperto={foglio && finito}
          onChiudi={() => setFoglio(false)}
          chi={imp.maestro}
          spiegazione={spiegazione}
          notazione={imp.notazione}
          contestoColore={lato}
          approfondita={imp.spiegazione === 'approfondita'}
          onLinea={mostraLinea}
        />
      </div>

      <div class="pz-azioni">
        {fase === 'gioco' && <Pulsante variante="testuale" onClick={soluzione} data-testid="puz-soluzione">{testo('puzzle.soluzione')}</Pulsante>}
        {fatto && anteprima && <Pulsante variante="testuale" onClick={ripristina} data-testid="puz-ripristina">{testo('all.ripristina')}</Pulsante>}
        {fatto && !anteprima && spiegazione && (
          <Pulsante variante="testuale" onClick={() => setFoglio(!foglio)} aria-expanded={foglio} data-testid="puz-perche">{testo('spiega.titolo')}</Pulsante>
        )}
        {fase === 'gioco' && !senzaAiuto && <Pulsante variante="primario" onClick={aiuto} data-testid="puz-aiuto">{testo('puzzle.aiuto')}</Pulsante>}
        {fase === 'fallito' && <Pulsante variante="primario" onClick={soluzione} data-testid="puz-principale">{testo('puzzle.soluzione')}</Pulsante>}
        {fatto && (
          <span style={{ display: 'contents' }} onKeyDown={(e) => { if (e.repeat) e.preventDefault(); }}>
            <Pulsante variante="primario" inCorso={carico} onClick={avanti} data-testid="puz-principale">{testo('comune.avanti')}</Pulsante>
          </span>
        )}
      </div>
    </div>
  );
}
