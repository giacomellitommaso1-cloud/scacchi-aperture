// «I tuoi errori» (`#/errori-miei`, DESIGN_V3 4.25, SPEC_ANALISI 5.2): la posizione prima di un errore mio, da rifare.
// Il giudizio è del motore (`giudicaRisposta`); si salva solo il primo voto, in `mistakes` e `answers`: mai in `cards` o
// `reviews`. Si fanno al massimo cinque esercizi al giorno.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage, motoreAutomatico } from '../app/motore-completo';
import { tornaA } from '../app/router';
import { barraPropria } from '../app/schermo-intero';
import { rigioca } from '../core/analisi';
import { positionKey } from '../core/chess';
import { localDay } from '../core/srs/day';
import { spiegaErrorePartita } from '../core/explain/partita';
import type { ImportedGame, Mistake } from '../core/model/types';
import type { Motore } from '../engine';
import { erroriDiOggi, esercizioValido, giudicaRisposta, posizioneEsercizio, registraRisposta, type EsitoRisposta } from '../partite/errori';
import { testo } from '../testi';
import { useAnteprimaLinea } from '../ui/anteprima';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { FoglioSpiegazione } from '../ui/FoglioSpiegazione';
import { FraseMaestro } from '../ui/FraseMaestro';
import { Icona } from '../ui/Icona';
import type { Espressione } from '../ui/maestri/tipi';
import { Scacchiera } from '../ui/Scacchiera';
import { StatoVuoto } from '../ui/StatoVuoto';
import { Timbro } from '../ui/Timbro';
import { TitoloPagina } from '../ui/Titoli';
import { fusoOrario } from './allenamento-dati';
import { ConMossa, maestroErrore, usePubblicata } from './analisi/errore';
import { dataDi } from './partite/dati';
import { useDati } from './usa-dati';
import { useMedia } from './usa-media';
import './errori-miei.css';

interface Esercizio { m: Mistake; partita: ImportedGame | undefined }

async function leggi() {
  const storage = await apriStorage();
  const [mistakes, answers] = await Promise.all([storage.mistakes.list(), storage.answers.list({ kind: 'errori' })]);
  const ora = new Date();
  const oggi = erroriDiOggi(mistakes, answers, ora, fusoOrario());
  const lista: Esercizio[] = await Promise.all(oggi.map(async (m) => ({ m, partita: await storage.games.get(m.gameId) })));
  return {
    lista, giorno: localDay(ora, fusoOrario()),
    tutti: mistakes.filter((m) => !m.deleted && !m.suspended && esercizioValido(m)).length,
  };
}

export function ErroriMiei() {
  const { esito, riprova } = useDati(leggi, []);
  if (esito.stato === 'carico') return <StatoCaricamento />;
  if (esito.stato === 'errore') {
    return <><TitoloPagina titolo={testo('errori.titolo')} /><StatoErrore frase={esito.testo} onRiprova={riprova} /></>;
  }
  // Un giorno nuovo è una sessione nuova, con la sua lista.
  return <Sessione key={esito.dati.giorno} iniziali={esito.dati.lista} tutti={esito.dati.tutti} />;
}

function Sessione({ iniziali, tutti }: { iniziali: Esercizio[]; tutti: number }) {
  const [lista, setLista] = useState(iniziali);
  const [rimasti, setRimasti] = useState(tutti);
  const [i, setI] = useState(0);
  const run = useMemo(() => crypto.randomUUID(), []);
  const motore = useRef<Motore | null>(null);
  useEffect(() => () => motore.current?.termina(), []);
  const passo = useRef(false);
  // Tornando all'app la lista si rilegge: ciò che si è già fatto altrove (un'altra scheda) esce dai prossimi.
  useEffect(() => {
    setLista((l) => l.filter((x, k) => k <= i || iniziali.some((y) => y.m.id === x.m.id)));
  }, [iniziali]);
  // Passando oltre, il fuoco va sul titolo: il lettore di schermo dice dove si è.
  useEffect(() => {
    if (passo.current) document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
    else passo.current = true;
  }, [i, lista.length]);

  const e = lista[i];
  if (!e) {
    const vuoto = rimasti === 0;
    return (
      <div class="err-fine" data-testid="errori-fine">
        <TitoloPagina titolo={testo('errori.titolo')} />
        <StatoVuoto
          maestro={impostazioni.value.maestro}
          frase={testo(vuoto ? 'errori.vuoto' : lista.length ? 'errori.finito' : 'errori.nienteOggi')}
          azione={<Pulsante variante="primario" href={vuoto ? '#/partite' : '#/oggi'}>{testo(vuoto ? 'partite.titolo' : 'comune.tornaOggi')}</Pulsante>}
        />
      </div>
    );
  }
  return (
    <Uno
      key={e.m.id}
      esercizio={e}
      numero={i + 1}
      totale={lista.length}
      run={run}
      motore={() => (motore.current ??= motoreAutomatico())}
      onAvanti={() => setI(i + 1)}
      onTolto={() => { setLista(lista.filter((x) => x !== e)); setRimasti((n) => n - 1); }}
    />
  );
}

type Stato = 'gioco' | 'controllo' | Exclude<EsitoRisposta['esito'], 'illegale' | 'annullata'>;
const PAUSA_RITORNO_MS = 300;

interface PropsUno {
  esercizio: Esercizio;
  numero: number;
  totale: number;
  run: string;
  motore: () => Motore;
  onAvanti: () => void;
  onTolto: () => void;
}

/** La mossa dell'avversario che porta alla posizione, e la spiegazione dell'errore fatto lì. */
function preparaErrore(m: Mistake, partita: ImportedGame | undefined, fen: string) {
  const pos = positionKey(fen);
  let precedente: { p: string; uci: string } | undefined;
  try {
    const uci = partita && m.ply > 0 ? partita.moves[m.ply - 1] : undefined;
    if (uci) {
      const p = positionKey(rigioca(partita!.moves.slice(0, m.ply)).fens[m.ply - 1]!);
      precedente = { p, uci };
    }
  } catch { /* partita illeggibile: senza la mossa precedente */ }
  return {
    pos, precedente,
    spiegazione: spiegaErrorePartita({ p: pos, uci: m.playedUci, prima: m.before, dopo: m.after, chi: 'tu', ...(precedente ? { precedente } : {}) }),
  };
}

function Uno({ esercizio: { m, partita }, numero, totale, run, motore, onAvanti, onTolto }: PropsUno) {
  const imp = impostazioni.value;
  const notazione = imp.notazione;
  const { fen, colore } = useMemo(() => posizioneEsercizio(m), [m]);
  const errore = useMemo(() => preparaErrore(m, partita, fen), [m]);
  const pubblicata = usePubblicata(errore.pos, m.playedUci, true);

  const [stato, setStato] = useState<Stato>('gioco');
  const [mossa, setMossa] = useState<{ fen: string; uci: string } | null>(null);
  /** L'ultimo esito con un voto: resta in vista mentre si riprova. */
  const [voto, setVoto] = useState<'giusta' | 'alternativa' | 'sbagliata' | null>(null);
  const [spiega, setSpiega] = useState(false);
  const [togliere, setTogliere] = useState(false);
  const [guasto, setGuasto] = useState(false);
  const [nonSalvato, setNonSalvato] = useState(false);
  const annulla = useRef<AbortController | null>(null);
  const ritorno = useRef(0);
  const inizio = useRef(performance.now());
  const diPiu = useRef<HTMLButtonElement>(null);
  // Uscendo a metà l'analisi si ferma e non si salva nulla.
  useEffect(() => () => { annulla.current?.abort(); clearTimeout(ritorno.current); }, []);

  const telefono = useMedia('(max-width: 599px), (orientation: landscape) and (max-height: 500px)');
  useEffect(() => {
    barraPropria.value = telefono;
    return () => { barraPropria.value = false; };
  }, [telefono]);

  const risolto = stato === 'giusta' || stato === 'alternativa';
  const anteprima = useAnteprimaLinea(mossa?.fen ?? fen);

  const rispondi = (uci: string, fenDopo: string): boolean => {
    if (stato === 'controllo' || risolto) return false;
    clearTimeout(ritorno.current);
    const c = new AbortController();
    annulla.current = c;
    setStato('controllo');
    setMossa({ fen: fenDopo, uci });
    setSpiega(false);
    setGuasto(false);
    // Per distinguere «non ci arrivo» da «il motore non c'è».
    const spia: Pick<Motore, 'analizza' | 'annulla'> = {
      analizza: async (f, opz) => {
        try {
          const r = await motore().analizza(f, opz);
          if (r.tipo !== 'ok' && r.motivo === 'errore') setGuasto(true);
          return r;
        } catch (x) {
          setGuasto(true);
          throw x;
        }
      },
      annulla: () => motore().annulla(),
    };
    void giudicaRisposta({ esercizio: m, uci, motore: spia, ferma: c.signal }).then(async (r) => {
      if (c.signal.aborted || r.esito === 'annullata') return;
      if (r.esito === 'illegale') { setStato('gioco'); setMossa(null); return; }
      setStato(r.esito);
      // Il pezzo torna indietro: si può riprovare.
      if (r.esito !== 'giusta' && r.esito !== 'alternativa') ritorno.current = window.setTimeout(() => setMossa(null), PAUSA_RITORNO_MS);
      if (r.esito === 'non-giudicata') return;
      setVoto(r.esito);
      // `recordAnswer` tiene solo la prima risposta di questa sessione: riprovare non cambia il voto.
      try {
        await registraRisposta(await apriStorage(), { id: m.id, esito: r.esito, uci, run, ms: performance.now() - inizio.current });
      } catch {
        setNonSalvato(true);
      }
    });
    return true;
  };

  const togli = async () => {
    try {
      await (await apriStorage()).mistakes.delete(m.id);
      onTolto();
    } catch {
      setNonSalvato(true);
      setTogliere(false);
    }
  };

  // Il pulsante premuto sparisce con la domanda: il fuoco torna a «Togli».
  const annullaTogli = () => {
    setTogliere(false);
    document.querySelector<HTMLElement>('[data-testid="errori-togli"]')?.focus({ preventScroll: true });
  };

  let frase = null as ReturnType<typeof maestroErrore>['frase'];
  let spiegazione: ReturnType<typeof maestroErrore> | null = null;
  let espressione: Espressione = 'spiega';
  if (stato === 'gioco') frase = testo('errori.domanda');
  else if (stato === 'controllo') { frase = testo('errori.analizzo'); espressione = 'riflette'; }
  else if (stato === 'non-giudicata') {
    frase = <>{testo('errori.nonGiudico')}{guasto && ` ${testo(navigator.onLine ? 'analisi.motore' : 'stato.senzaRete')}`}</>;
    espressione = 'riflette';
  } else {
    spiegazione = maestroErrore({ pos: errore.pos, uci: m.playedUci, prima: m.before, spiegazione: errore.spiegazione, pubblicata, notazione });
    frase = spiegazione.frase;
    espressione = stato === 'sbagliata' ? 'avverte' : 'approva';
  }

  const bianco = colore === 'w';
  const coloreNome = testo(bianco ? 'colore.bianco' : 'colore.nero').toLowerCase();
  const avversario = partita?.oppElo ? testo('partite.avversario', { elo: partita.oppElo }) : testo('partite.avversarioSenza');
  const risposto = voto !== null || stato === 'non-giudicata';

  return (
    <div class="err" data-testid="errori-miei" data-stato={stato}>
      <header class="err-testa">
        <a class="pulsante-icona" href="#/oggi" aria-label={testo('comune.esci')} title={testo('comune.esci')} onClick={(x) => tornaA(x, 'oggi')}>
          <Icona nome="chiudi" />
        </a>
        <div class="err-centro">
          <h1 id="titolo-pagina" tabIndex={-1}>
            <span class="solo-lettori">{testo('errori.titolo')}, </span>{testo('comune.di', { fatte: numero, totale })}
          </h1>
          {partita && (
            <a class="err-partita" href={`#/analisi/${encodeURIComponent(partita.id)}`}>
              {avversario}{partita.playedAt ? ` · ${dataDi(partita.playedAt)}` : ''}
            </a>
          )}
        </div>
        <Pulsante variante="testuale" class="err-togli" aria-label={testo('errori.togliNome')} onClick={() => setTogliere(true)} data-testid="errori-togli">
          {testo('errori.togli')}
        </Pulsante>
      </header>

      <div class="err-campo">
        <Scacchiera
          fen={anteprima.proprieta.fen}
          lineaDaMostrare={anteprima.proprieta.lineaDaMostrare}
          onPassoLinea={anteprima.proprieta.onPassoLinea}
          orientamento={bianco ? 'bianco' : 'nero'}
          ultimaMossa={anteprima.attiva ? undefined : mossa?.uci ?? errore.precedente?.uci}
          bloccata={stato === 'controllo' || risolto || anteprima.attiva}
          suoni={imp.suoni}
          volume={imp.volume}
          onMossa={(x) => rispondi(x.uci, x.fenDopo)}
          latoMassimo={728}
          etichetta={testo('scacchiera.nome', { colore: coloreNome })}
        />
      </div>

      <div class="err-esito" role="status" data-testid="errori-esito">
        {voto && stato !== 'controllo' && stato !== 'non-giudicata' && (
          <>
            <Timbro tipo={voto === 'sbagliata' ? 'errore' : 'giusto'} parola={testo(voto === 'sbagliata' ? 'esito.sbagliata' : 'esito.giusta')} />
            {voto === 'alternativa' && <span>{testo('errori.vaBene')}</span>}
            <span class="err-giocata"><ConMossa chiave="errori.giocata" fen={fen} uci={m.playedUci} notazione={notazione} /></span>
          </>
        )}
        {nonSalvato && <span class="err-guasto" role="alert">{testo('stato.nonSalvato')}</span>}
      </div>

      <div class="err-maestro" data-testid="errori-maestro">
        <FraseMaestro
          chi={imp.maestro}
          espressione={espressione}
          frase={frase}
          errore={stato === 'sbagliata'}
          onDiPiu={spiegazione?.spiegazione ? () => setSpiega(true) : undefined}
          refDiPiu={diPiu}
        />
        <FoglioSpiegazione
          aperto={spiega && !!spiegazione?.spiegazione}
          onChiudi={() => {
            setSpiega(false);
            requestAnimationFrame(() => diPiu.current?.focus({ preventScroll: true }));
          }}
          chi={imp.maestro}
          espressione={espressione}
          spiegazione={spiegazione?.spiegazione ?? null}
          frase={spiegazione?.fraseFoglio}
          notazione={notazione}
          contestoColore={colore}
          approfondita={imp.spiegazione === 'approfondita'}
          forma="foglio"
          onLinea={(l) => { setSpiega(false); anteprima.mostra(l); }}
        />
      </div>

      <div class="err-fila">
        {togliere ? (
          <div class="err-conferma" role="group" aria-labelledby="err-domanda">
            <p id="err-domanda">{testo('errori.togliConferma')}</p>
            <Pulsante onClick={annullaTogli}>{testo('comune.annulla')}</Pulsante>
            <Pulsante variante="primario" onClick={() => { void togli(); }} data-testid="errori-conferma">{testo('errori.togli')}</Pulsante>
          </div>
        ) : anteprima.attiva ? (
          <Pulsante variante="primario" onClick={anteprima.ripristina}>{testo('scheda.ripristina')}</Pulsante>
        ) : risposto && stato !== 'controllo' && (
          <Pulsante variante="primario" onClick={onAvanti} data-testid="errori-avanti">{testo('comune.avanti')}</Pulsante>
        )}
      </div>
    </div>
  );
}
