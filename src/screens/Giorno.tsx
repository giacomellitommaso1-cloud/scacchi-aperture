// La sfida del giorno (DESIGN_V3 4.12): `#/giorno`. Regole e salvataggio sono di `giochi/giorno`; le domande si disegnano
// con le parti di «Puzzle» e di «Valuta». Il risultato si condivide senza mosse e senza soluzioni.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { barraPropria } from '../app/schermo-intero';
import { applicaUci } from '../core/chess';
import type { ClasseValuta, DomandaGiorno } from '../core/model/types';
import { localDay } from '../core/srs/day';
import { DatiError } from '../data';
import { caricaGiorni } from '../giochi/carica';
import {
  apriGiorno, DOMANDE_GIORNO, sessionePuzzleGiorno, testoCondivisione,
  type Apertura, type FineGiorno, type SegnoGiorno, type SfidaGiorno, type StatoSfida,
} from '../giochi/giorno';
import { punteggioValuta } from '../giochi/valuta';
import { iniziaPuzzle } from '../puzzles';
import { linguaAttiva, testo, type ChiaveTesto } from '../testi';
import '../testi/giochi';
import { Pulsante, PulsanteIcona, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../ui/Componenti';
import { Icona, type NomeSegno } from '../ui/Icona';
import { apriStrato } from '../ui/indietro';
import { Mossa } from '../ui/Mossa';
import { pannelloAperto } from '../ui/pila';
import { FoglioInferiore } from '../ui/Sovrapposti';
import { Timbro, type TipoTimbro } from '../ui/Timbro';
import { Barra } from '../ui/Titoli';
import { fusoOrario } from './allenamento-dati';
import { Campo, useInvio } from './giochi/Comune';
import { Gioco } from './puzzle/Gioco';
import { DomandaDaValutare, Valore } from './Valuta';
import './puzzle.css';
import './giorno.css';

const PALESTRA = '#/palestra';
const ESITI: Record<SegnoGiorno, { tipo: TipoTimbro; icona: NomeSegno; parola: ChiaveTesto }> = {
  g: { tipo: 'giusto', icona: 'spunta', parola: 'valuta.giusto' },
  v: { tipo: 'avviso', icona: 'quasi', parola: 'valuta.quasi' },
  x: { tipo: 'errore', icona: 'errore', parola: 'valuta.no' },
  n: { tipo: 'avviso', icona: 'quasi', parola: 'stato.analisiMancante' },
};
const VOCI_VALUTA = { giusta: 'valuta.giusto', vicina: 'valuta.quasi', sbagliata: 'valuta.no' } as const;

type Carico =
  | { nome: 'carico' }
  | { nome: 'errore'; senzaRete: boolean; frase?: string | undefined }
  | { nome: 'aperta'; apertura: Apertura };

export function Giorno() {
  const [carico, setCarico] = useState<Carico>({ nome: 'carico' });
  const [stato, setStato] = useState<StatoSfida | null>(null);
  const [giro, setGiro] = useState(0);
  const titolo = testo('giorno.titolo');

  useEffect(() => { document.title = `${titolo} · Scacchi Aperture`; }, [titolo]);
  useLayoutEffect(() => {
    barraPropria.value = true;
    return () => { barraPropria.value = false; };
  }, []);

  useEffect(() => {
    let vivo = true;
    let smetti: (() => void) | undefined;
    setStato(null);
    setCarico({ nome: 'carico' });
    (async () => {
      const [files, storage] = await Promise.all([caricaGiorni(), apriStorage()]);
      // Il giorno si prende ora e resta questo fino alla fine, anche se passa la mezzanotte.
      const apertura = await apriGiorno({ storage, files, giorno: localDay(Date.now(), fusoOrario()), run: crypto.randomUUID() });
      if (!vivo) return;
      if (apertura.stato === 'pronto') {
        smetti = apertura.sfida.iscrivi(setStato);
        setStato(apertura.sfida.stato());
      }
      setCarico({ nome: 'aperta', apertura });
    })().catch((e: unknown) => {
      if (!vivo) return;
      const frase = e instanceof DatiError ? e.testoUtente : e instanceof Error && e.name === 'StorageError' ? e.message : undefined;
      setCarico({ nome: 'errore', frase, senzaRete: (e instanceof DatiError && e.tipo === 'non-scaricato') || navigator.onLine === false });
    });
    return () => { vivo = false; smetti?.(); };
  }, [giro]);

  const vuoto = (dentro: ComponentChildren, fase: string): ComponentChildren => (
    <div class="gioco" data-testid="giorno" data-fase={fase}>
      <div class="gioco-testa"><Barra esci href={PALESTRA} /></div>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">{titolo}</h1>
      {dentro}
    </div>
  );

  if (carico.nome === 'carico') return <>{vuoto(<StatoCaricamento scacchiera />, 'carico')}</>;
  if (carico.nome === 'errore') {
    return <>{vuoto(<StatoErrore senzaRete={carico.senzaRete} {...(carico.frase ? { frase: carico.frase } : {})} onRiprova={() => setGiro(giro + 1)} />, 'errore')}</>;
  }
  const { apertura } = carico;
  if (apertura.stato !== 'pronto') {
    return (
      <>
        {vuoto(
          <div class="gioco-vuoto">
            <StatoNonDisponibile testo={testo(apertura.stato === 'non-ancora' ? 'giorno.nonAncora' : 'giorno.nonDisponibile')} />
            <Pulsante href={PALESTRA}>{testo('comune.indietro')}</Pulsante>
          </div>,
          apertura.stato,
        )}
      </>
    );
  }
  if (!stato) return <>{vuoto(<StatoCaricamento />, 'carico')}</>;
  if (stato.avviso === 'altrove') {
    return (
      <>
        {vuoto(
          <div class="gioco-vuoto" role="alert">
            <p>{testo('gioco.altrove')}</p>
            <Pulsante variante="primario" onClick={() => setGiro(giro + 1)}>{testo('comune.continua')}</Pulsante>
          </div>,
          'altrove',
        )}
      </>
    );
  }
  const guasto = stato.avviso === 'nonSalvato' && <p class="gioco-guasto" role="alert">{testo('stato.nonSalvato')}</p>;
  const { sfida } = apertura;
  if (stato.fase === 'finita') return <Risultato fine={stato.fine} giorno={sfida.giorno} guasto={guasto} />;

  const posto = testo('giorno.domanda', { n: stato.numero });
  return (
    <>
      {stato.domanda.tipo === 'puzzle'
        ? <Puzzle key={stato.numero} sfida={sfida} domanda={stato.domanda} posto={posto} />
        : <Valuta key={stato.numero} sfida={sfida} domanda={stato.domanda} posto={posto} risposto={stato.esito !== null} />}
      {guasto}
    </>
  );
}

function Puzzle({ sfida, domanda, posto }: { sfida: SfidaGiorno; domanda: Extract<DomandaGiorno, { tipo: 'puzzle' }>; posto: string }) {
  const sessione = useMemo(() => sessionePuzzleGiorno(domanda.puzzle, (r, uci) => { sfida.rispondi(r, uci); })!, [domanda]);
  return (
    // «Aiuto» non c'è (un solo tentativo, uguale per tutti): lo nasconde il foglio di stile.
    <div class="giorno-puzzle" data-testid="giorno" data-fase="puzzle">
      <Gioco
        sessione={sessione} punti={{ r: 0, provvisorio: false }} modo={<span data-testid="giorno-posto">{posto}</span>}
        onEsci={() => { window.location.hash = PALESTRA; }} onAvanti={async () => sfida.avanti()} onDeciso={() => undefined}
      />
    </div>
  );
}

function Valuta({ sfida, domanda, posto, risposto }: {
  sfida: SfidaGiorno; domanda: Extract<DomandaGiorno, { tipo: 'valuta' }>; posto: string; risposto: boolean;
}) {
  const { key, cp, classe, linea } = domanda.posizione;
  const [scelta, setScelta] = useState<ClasseValuta | null>(null);
  const [info, setInfo] = useState(false);
  const radice = useRef<HTMLDivElement>(null);
  const risultato = risposto && scelta ? punteggioValuta(scelta, classe) : null;
  useInvio(radice);
  useEffect(() => {
    const dove = risultato ? '[data-principale]' : '#titolo-pagina';
    radice.current?.querySelector<HTMLElement>(dove)?.focus({ preventScroll: true });
  }, [risultato === null]);
  return (
    <div ref={radice} class="gioco" data-testid="giorno" data-fase={risultato ? 'esito' : 'valuta'}>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">{testo('giorno.titolo')}, {posto}</h1>
      <div class="gioco-testa">
        <Barra
          esci href={PALESTRA}
          centro={<p class="giorno-posto" data-testid="giorno-posto">{posto}</p>}
          destra={<PulsanteIcona icona="info" etichetta={testo('valuta.regole')} onClick={() => setInfo(true)} />}
        />
      </div>
      <DomandaDaValutare
        domanda={{ id: key, fen: `${key} 0 1`, tocca: key.split(' ')[1] === 'b' ? 'b' : 'w' }}
        esito={risultato ? { risultato, chiave: VOCI_VALUTA[risultato], giusta: classe, cp } : null}
        uci={linea[0]}
        onRispondi={(c) => {
          if (risposto) return;
          setScelta(c);
          sfida.rispondi(punteggioValuta(c, classe));
        }}
        onAvanti={() => sfida.avanti()}
      />
      <FoglioInferiore aperto={info} titolo={testo('valuta.regole')} onChiudi={() => setInfo(false)}>
        <p>{testo('valuta.spiega')}</p>
      </FoglioInferiore>
    </div>
  );
}

const dataDetta = (giorno: string): string =>
  new Intl.DateTimeFormat(linguaAttiva.value, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${giorno}T00:00:00Z`));

function Risultato({ fine, giorno, guasto }: { fine: FineGiorno; giorno: string; guasto: ComponentChildren }) {
  const [rivede, setRivede] = useState(false);
  /** `copiato` = negli appunti; altrimenti il testo da copiare a mano. */
  const [copia, setCopia] = useState<'no' | 'copiato' | 'a-mano'>('no');
  const principale = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);
  const messaggio = testoCondivisione({
    titolo: testo('giorno.testoTitolo', { data: dataDetta(giorno), edizione: fine.edizione }),
    segni: fine.segni,
    punti: testo('giorno.testoPunti', { g: fine.giuste, t: fine.totale }),
    indirizzo: `${window.location.origin}${import.meta.env.BASE_URL}#/giorno`,
  });

  useEffect(() => {
    if (!rivede) principale.current?.querySelector<HTMLElement>('[data-principale]')?.focus({ preventScroll: true });
  }, [rivede]);
  useEffect(() => { if (copia === 'a-mano') { campo.current?.focus(); campo.current?.select(); } }, [copia]);
  // «Indietro» di Android, da «Rivedi», torna al risultato.
  useLayoutEffect(() => (rivede ? apriStrato(() => setRivede(false)) : undefined), [rivede]);

  const copiaTesto = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(messaggio);
      setCopia('copiato');
    } catch {
      setCopia('a-mano');
    }
  };
  const condividi = async (): Promise<void> => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ text: messaggio });
        return;
      } catch (e) {
        // Chiuso il foglio di condivisione: non si fa altro.
        if (e instanceof Error && e.name === 'AbortError') return;
      }
    }
    await copiaTesto();
  };

  if (rivede && fine.domande) return <Rivedi domande={fine.domande} segni={fine.segni} onChiudi={() => setRivede(false)} />;
  return (
    <div ref={principale} class="gioco gioco-finito" data-testid="giorno" data-fase="finita">
      <div class="gioco-testa"><Barra esci href={PALESTRA} /></div>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">{testo('giorno.titolo')}</h1>
      <div class="gioco-fine">
        <Timbro tipo="giusto" parola={testo('giorno.fatta')} grande />
        <p class="giorno-punti" data-testid="giorno-punti">{testo('giorno.punti', { g: fine.giuste })}</p>
        {fine.segni.length > 0 && (
          <ul class="giorno-caselle">
            {fine.segni.map((segno, i) => (
              <li key={i} class={`giorno-casella giorno-casella-${ESITI[segno].tipo}`}>
                <span role="img" aria-label={testo('giorno.esito', { n: i + 1, esito: testo(ESITI[segno].parola) })}>
                  <Icona nome={ESITI[segno].icona} dimensione={24} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {guasto}
      {copia === 'a-mano' && (
        <div class="giorno-copia">
          <label for="giorno-testo">{testo('giorno.copiaQui')}</label>
          <textarea ref={campo} id="giorno-testo" readOnly rows={4} value={messaggio} />
        </div>
      )}
      <p class="giorno-copiato" role="status">{copia === 'copiato' ? testo('giorno.copiato') : ''}</p>
      <div class="gioco-azioni">
        {fine.domande && <Pulsante variante="testuale" onClick={() => setRivede(true)}>{testo('giorno.rivedi')}</Pulsante>}
        <Pulsante variante="primario" onClick={condividi} data-principale="">{testo('giorno.condividi')}</Pulsante>
      </div>
    </div>
  );
}

/** Le cinque domande con la soluzione, da leggere: si rivede, non si rifà. */
function Rivedi({ domande, segni, onChiudi }: { domande: readonly DomandaGiorno[]; segni: readonly SegnoGiorno[]; onChiudi: () => void }) {
  const [k, setK] = useState(0);
  const domanda = domande[k]!;
  const esito = segni[k] ? ESITI[segni[k]!] : null;
  const ultima = k === domande.length - 1;
  useEffect(() => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); }, [k]);
  const posto = testo('giorno.domanda', { n: k + 1 });
  const radice = useRef<HTMLDivElement>(null);
  useInvio(radice);
  return (
    <div ref={radice} class="gioco giorno-rivedi" data-testid="giorno" data-fase="rivedi">
      <div class="gioco-testa">
        <Barra onIndietro={onChiudi} centro={<p class="giorno-posto">{posto}</p>} />
      </div>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">{testo('giorno.rivedi')}, {posto}</h1>
      {domanda.tipo === 'puzzle'
        ? <SoluzionePuzzle key={k} puzzle={domanda.puzzle} />
        : (
          <>
            <Campo
              fen={`${domanda.posizione.key} 0 1`} turno={testo(domanda.posizione.key.split(' ')[1] === 'b' ? 'colore.muoveNero' : 'colore.muoveBianco')}
              frecce={[{ da: domanda.posizione.linea[0]!.slice(0, 2), a: domanda.posizione.linea[0]!.slice(2, 4), tipo: 'maestro' }]}
            />
            <div class="gioco-sotto">
              <Turno lato={domanda.posizione.key.split(' ')[1] === 'b' ? 'b' : 'w'} />
              <Valore cp={domanda.posizione.cp} classe={domanda.posizione.classe} />
            </div>
          </>
        )}
      <div class="gioco-azioni">
        {esito && <Timbro tipo={esito.tipo} parola={testo(esito.parola)} />}
        <Pulsante variante="primario" onClick={() => { if (ultima) onChiudi(); else setK(k + 1); }} data-principale="">
          {testo(ultima ? 'comune.fatto' : 'comune.avanti')}
        </Pulsante>
      </div>
    </div>
  );
}

/** La soluzione mossa per mossa, dalla posizione mostrata (quella dopo la prima mossa dell'archivio). */
function SoluzionePuzzle({ puzzle }: { puzzle: Extract<DomandaGiorno, { tipo: 'puzzle' }>['puzzle'] }) {
  const { fens, mosse, lato } = useMemo(() => {
    const s = iniziaPuzzle(puzzle)!;
    const fens = s.soluzione.reduce<string[]>((f, m) => [...f, applicaUci(f.at(-1)!, m)], [s.fenIniziale]);
    return { fens, mosse: s.soluzione, lato: s.lato };
  }, [puzzle]);
  const [i, setI] = useState(0);
  const prossima = mosse[i];
  // ← → scorrono la soluzione (DESIGN_V3 4.28).
  useEffect(() => {
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || pannelloAperto()) return;
      if ((e.target as HTMLElement).closest('textarea, select, input, [contenteditable]')) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      setI((n) => Math.min(mosse.length, Math.max(0, n + (e.key === 'ArrowLeft' ? -1 : 1))));
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [mosse]);
  const muove = testo(lato === 'w' ? 'colore.muoveBianco' : 'colore.muoveNero');
  return (
    <>
      <Campo
        orientamento={lato === 'w' ? 'bianco' : 'nero'} fen={fens[i]!} ultimaMossa={i === 0 ? puzzle.moves[0] : mosse[i - 1]} turno={i === 0 ? `${muove}.` : ''}
        frecce={prossima ? [{ da: prossima.slice(0, 2), a: prossima.slice(2, 4), tipo: 'maestro' }] : []}
      />
      <div class="gioco-sotto">
        {/* La scacchiera sta dal lato di chi muove, come quando si è giocato: lo si dice anche. */}
        <Turno lato={lato} />
        <div class="giorno-passi">
          <PulsanteIcona icona="indietro" etichetta={testo('comune.mossaPrecedente')} disabilitato={i === 0} onClick={() => setI(Math.max(0, i - 1))} />
          <ol class="giorno-mosse">
            {mosse.map((m, n) => (
              <li key={n} aria-current={n === i - 1 ? 'step' : undefined}>
                <Mossa fen={fens[n]!} uci={m} notazione={impostazioni.value.notazione} />
              </li>
            ))}
          </ol>
          <PulsanteIcona icona="avanti" etichetta={testo('comune.mossaSuccessiva')} disabilitato={i === mosse.length} onClick={() => setI(Math.min(mosse.length, i + 1))} />
        </div>
      </div>
    </>
  );
}

function Turno({ lato }: { lato: 'w' | 'b' }) {
  return (
    <p class="gioco-turno giorno-turno">
      <span class={`gioco-colore gioco-colore-${lato}`} aria-hidden="true" />{testo(lato === 'w' ? 'colore.muoveBianco' : 'colore.muoveNero')}
    </p>
  );
}
