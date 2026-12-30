// Corso di fondamenti (DESIGN 3.10, P8; V1-057): indice dei moduli, lezione a passi, esercizi per tema.
// Indirizzi: `#/corso`, `#/corso/<lezione>/<passo>` (da 1), `#/corso/<lezione>/fine`, `#/corso/tema/<tema>`: così «Indietro» e
// la ricarica funzionano. I testi delle lezioni vengono solo dai dati; nessun testo scacchistico nuovo qui.
import { testo } from '../testi';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { schermoIntero } from '../app/schermo-intero';
import type { CourseProgress, Lesson } from '../core/model';
import {
  avanza, caricaLezioni, completata, daContinuare, dopoMossa, eTema, giudicaMossa, leggiProgressi, MESSAGGIO_EVITA, messaggioRiprova, MODULI,
  NOMI_TEMI, ordinaLezioni, passoIniziale, posizioneDelConcetto, salvaProgresso, successiva, TEMI,
} from '../course';
import type { Avanzamento, Esempio, Passo, Tema } from '../course';
import { Pulsante, SchedaLink, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { useDoppioTocco, type DoppioTocco } from '../ui/doppio-tocco';
import { Scacchiera } from '../ui/Scacchiera';
import { StatoVuoto } from '../ui/StatoVuoto';
import { mostraToast } from '../ui/toast';
import { Esercizi } from './corso-esercizi';
import { useLatoMassimo } from './Puzzle';
import './puzzle.css';
import './corso.css';

const parti = (): string[] => window.location.hash.replace(/^#\/?/, '').split('?')[0]!.split('/').slice(1).filter(Boolean);

function useIndirizzo(): { pezzi: string[]; apri: (percorso: string, sostituisci?: boolean) => void } {
  const [pezzi, setPezzi] = useState(parti);
  useEffect(() => {
    const aggiorna = () => { if (/^#\/?corso/.test(window.location.hash)) setPezzi(parti()); };
    window.addEventListener('hashchange', aggiorna);
    return () => window.removeEventListener('hashchange', aggiorna);
  }, []);
  const apri = (percorso: string, sostituisci = false): void => {
    const hash = `#/corso${percorso}`;
    if (sostituisci) {
      window.history.replaceState(null, '', hash);
      setPezzi(parti());
    } else window.location.hash = hash;
  };
  return { pezzi, apri };
}

// La mossa giocata in un esempio si ricorda per la sessione (serve ai passi seguenti, anche dopo una ricarica).
const chiaveMossa = (lezione: string, passo: number): string => `scacchi-aperture:corso-mossa:${lezione}:${passo}`;
const memoria = new Map<string, string>();
function leggiMossa(lezione: string, passo: number): string | undefined {
  const k = chiaveMossa(lezione, passo);
  try { return sessionStorage.getItem(k) ?? undefined; } catch { return memoria.get(k); }
}
function scriviMossa(lezione: string, passo: number, uci: string | null): void {
  const k = chiaveMossa(lezione, passo);
  if (uci === null) memoria.delete(k);
  else memoria.set(k, uci);
  try {
    if (uci === null) sessionStorage.removeItem(k);
    else sessionStorage.setItem(k, uci);
  } catch { /* archivio di sessione non disponibile: resta la memoria */ }
}

export function Corso() {
  const [lezioni, setLezioni] = useState<Lesson[] | null>(null);
  const [errore, setErrore] = useState(false);
  const [avanzamento, setAvanzamento] = useState<Map<string, CourseProgress> | null>(null);
  const [tentativo, setTentativo] = useState(0);
  const attuale = useRef(new Map<string, CourseProgress>());
  const coda = useRef<Promise<void>>(Promise.resolve());
  const { pezzi, apri } = useIndirizzo();

  useEffect(() => {
    let vivo = true;
    caricaLezioni().then((l) => { if (vivo) setLezioni(ordinaLezioni(l)); }, () => { if (vivo) setErrore(true); });
    apriStorage().then(leggiProgressi).catch(() => [] as CourseProgress[]).then((elenco) => {
      if (!vivo) return;
      attuale.current = new Map(elenco.map((p) => [p.lessonId, p]));
      setAvanzamento(new Map(attuale.current));
    });
    return () => { vivo = false; };
  }, [tentativo]);

  /** Salva subito in memoria e poi nell'archivio, un passo alla volta nell'ordine in cui arrivano.
      La promessa finisce a scrittura conclusa (o fallita, con l'avviso). */
  const segna = (p: Passo): Promise<void> => {
    const ora = new Date().toISOString();
    const nuovo = avanza(attuale.current.get(p.lessonId), p);
    attuale.current.set(p.lessonId, { createdAt: ora, updatedAt: ora, deleted: false, ...nuovo });
    setAvanzamento(new Map(attuale.current));
    coda.current = coda.current
      .then(async () => salvaProgresso(await apriStorage(), nuovo))
      .catch(() => { mostraToast('Non riesco a salvare i progressi.'); });
    return coda.current;
  };

  const [sezione, secondo] = pezzi;
  const tema = sezione === 'tema' && secondo !== undefined && eTema(secondo) ? secondo : null;
  const lezione = sezione === 'tema' ? undefined : lezioni?.find((l) => l.id === sezione);
  const sconosciuto = lezioni !== null && sezione !== undefined && !tema && !lezione;
  const inLezione = tema !== null || (lezione !== undefined && secondo !== 'fine');

  useEffect(() => { if (sconosciuto) apri('', true); }, [sconosciuto]);
  // Durante la lezione resta solo «Esci» (come nei puzzle).
  useEffect(() => {
    schermoIntero.value = inLezione ? () => apri('') : null;
    return () => { schermoIntero.value = null; };
  }, [inLezione]);

  const titolo = <h1 id="titolo-pagina" tabIndex={-1}>{testo('corso.titolo')}</h1>;
  if (errore) return <>{titolo}<StatoErrore onRiprova={() => { setErrore(false); setTentativo(tentativo + 1); }} /></>;
  if (!lezioni || !avanzamento || !impostazioniPronte.value || sconosciuto) return <>{titolo}<StatoCaricamento /></>;

  if (tema) return <AllenamentoTema key={tema} tema={tema} onFine={() => apri('')} />;
  if (lezione) {
    if (secondo === 'fine') {
      if (!completata(avanzamento, lezione.id)) return <Ripresa key={lezione.id} lezione={lezione} avanzamento={avanzamento} apri={apri} />;
      return <Completata lezione={lezione} prossima={successiva(lezioni, lezione.id)} />;
    }
    const n = Number(secondo);
    if (!Number.isInteger(n) || n < 1 || n > lezione.steps.length) return <Ripresa lezione={lezione} avanzamento={avanzamento} apri={apri} />;
    return (
      <PassoLezione
        key={`${lezione.id}-${n}`}
        lezione={lezione}
        indice={n - 1}
        progresso={avanzamento.get(lezione.id)}
        segna={segna}
        apri={apri}
      />
    );
  }
  return <Indice lezioni={lezioni} avanzamento={avanzamento} />;
}

/** `#/corso/<lezione>`: si va al passo salvato (senza aggiungere voci alla cronologia). */
function Ripresa({ lezione, avanzamento, apri }: { lezione: Lesson; avanzamento: Avanzamento; apri: (p: string, s?: boolean) => void }) {
  useEffect(() => {
    const p = avanzamento.get(lezione.id);
    // Una lezione ricominciata riparte senza le mosse già giocate.
    if (p?.state === 'completata') lezione.steps.forEach((_s, i) => scriviMossa(lezione.id, i, null));
    apri(`/${lezione.id}/${passoIniziale(lezione, p) + 1}`, true);
  }, []);
  return <StatoCaricamento />;
}

// ---- Indice ---------------------------------------------------------------------------------------

function Indice({ lezioni, avanzamento }: { lezioni: Lesson[]; avanzamento: Avanzamento }) {
  const prossima = daContinuare(lezioni, avanzamento);
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>{testo('corso.titolo')}</h1>
      {lezioni.length === 0 ? (
        <div class="cor-indice">
          <StatoVuoto illustrazione="scacchiera" frase="Le lezioni sono in preparazione. Intanto puoi allenarti con gli esercizi." />
          <section class="cor-modulo" aria-labelledby="cor-temi-t">
            <h2 id="cor-temi-t" class="cor-modulo-titolo">Esercizi per tema</h2>
            <ul class="cor-elenco">
              {TEMI.map((t) => <li key={t}><SchedaLink titolo={NOMI_TEMI[t]} href={`#/corso/tema/${t}`} /></li>)}
            </ul>
          </section>
        </div>
      ) : (
        <div class="cor-indice">
          {prossima && (
            <a class="pulsante pulsante-primario cor-continua" href={`#/corso/${prossima.id}`} data-testid="cor-continua">
              <span>Continua: {prossima.title}</span>
            </a>
          )}
          {MODULI.map((m) => {
            const sue = lezioni.filter((l) => l.module === m.id);
            const fatte = sue.filter((l) => completata(avanzamento, l.id)).length;
            return (
              <section key={m.id} class="cor-modulo" aria-labelledby={`cor-m-${m.id}`} data-testid={`cor-modulo-${m.id}`}>
                <h2 id={`cor-m-${m.id}`} class="cor-modulo-titolo">{m.titolo}</h2>
                {sue.length === 0 ? (
                  <p class="cor-nota">Le lezioni sono in preparazione.</p>
                ) : (
                  <>
                    <p class="cor-nota">{fatte} di {sue.length} lezioni completate</p>
                    <div class="cor-barra" role="progressbar" aria-label={`Avanzamento di ${m.titolo}`} aria-valuemin={0} aria-valuemax={sue.length} aria-valuenow={fatte}>
                      <div class="cor-barra-piena" style={`width:${Math.round((fatte / sue.length) * 100)}%`} />
                    </div>
                    <ol class="cor-elenco">
                      {sue.map((l) => {
                        const stato = completata(avanzamento, l.id) ? 'Completata' : avanzamento.get(l.id)?.state === 'in-corso' ? 'Iniziata' : undefined;
                        return (
                          <li key={l.id} data-stato={stato ?? 'nuova'} data-prossima={prossima?.id === l.id ? 'si' : undefined}>
                            <SchedaLink
                              titolo={l.title}
                              descrizione={prossima?.id === l.id ? 'Da fare adesso' : stato}
                              icona={stato === 'Completata' ? 'spunta' : undefined}
                              href={`#/corso/${l.id}`}
                            />
                          </li>
                        );
                      })}
                    </ol>
                  </>
                )}
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}

/** Un doppio tocco non deve premere un pulsante appena comparso (da tastiera non si blocca nulla). */
const troppoPresto = (e: MouseEvent, da: DoppioTocco): boolean => e.detail > 0 && da.troppoPresto(e);

// ---- Un passo della lezione -----------------------------------------------------------------------

interface PropsPasso {
  lezione: Lesson;
  indice: number;
  progresso: CourseProgress | undefined;
  segna: (p: Passo) => Promise<void>;
  apri: (percorso: string, sostituisci?: boolean) => void;
}

function PassoLezione({ lezione, indice, progresso, segna, apri }: PropsPasso) {
  const passo = lezione.steps[indice]!;
  const totale = lezione.steps.length;
  const ultimo = indice === totale - 1;
  const comparso = useDoppioTocco(400, { alMontaggio: true });
  const completando = useRef(false);
  const montato = useRef(true);
  useEffect(() => () => { montato.current = false; }, []);

  useEffect(() => {
    void segna({ lessonId: lezione.id, step: indice });
    window.scrollTo(0, 0);
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, []);

  const avanti = (): void => {
    if (ultimo) {
      if (completando.current) return;
      completando.current = true;
      // «Lezione completata» si mostra a salvataggio finito. «fine» prende il posto dell'ultimo passo:
      // «Indietro» non torna su un passo già concluso.
      void segna({ lessonId: lezione.id, step: indice, completa: true }).then(() => {
        if (montato.current) apri(`/${lezione.id}/fine`, true);
      });
    } else apri(`/${lezione.id}/${indice + 2}`);
  };
  const tocco = (e: MouseEvent): void => {
    if (!troppoPresto(e, comparso)) avanti();
  };
  const etichettaAvanti = ultimo ? 'Completa la lezione' : 'Avanti';

  if (passo.type === 'esercizi') {
    const tema = passo.theme;
    if (eTema(tema)) {
      return (
        <Esercizi
          tema={tema}
          quanti={passo.count}
          fatti={Math.min(progresso?.done ?? 0, passo.count)}
          titolo={lezione.title}
          etichettaFine={etichettaAvanti}
          onFatto={(done) => segna({ lessonId: lezione.id, step: indice, done })}
          onFine={avanti}
        />
      );
    }
  }

  const testa = (
    <div class="cor-testa">
      <h1 id="titolo-pagina" tabIndex={-1} class="cor-titolo">{lezione.title}</h1>
      <p class="cor-passo-numero" data-testid="cor-passo-numero">Passo {indice + 1} di {totale}</p>
      <div class="cor-barra" role="progressbar" aria-label="Avanzamento della lezione" aria-valuemin={0} aria-valuemax={totale} aria-valuenow={indice + 1}>
        <div class="cor-barra-piena" style={`width:${Math.round(((indice + 1) / totale) * 100)}%`} />
      </div>
    </div>
  );
  const indietro = indice > 0 && (
    <Pulsante variante="secondario" onClick={() => apri(`/${lezione.id}/${indice}`)} data-testid="cor-indietro">Indietro</Pulsante>
  );

  if (passo.type === 'esempio') {
    return <PassoEsempio lezione={lezione.id} indice={indice} esempio={passo} testa={testa} indietro={indietro} etichetta={etichettaAvanti} onAvanti={tocco} />;
  }
  const posizione = passo.type === 'concetto' ? posizioneDelConcetto(lezione.steps, indice, (i) => leggiMossa(lezione.id, i)) : null;
  return (
    <div class={`cor-passo${posizione ? ' cor-con-scacchiera' : ''}`} data-tipo={passo.type}>
      {testa}
      <div class="cor-testo">
        {posizione?.cambio && <p class="cor-nota" data-testid="cor-cambio">{CAMBIO[posizione.cambio]}</p>}
        <p class="cor-concetto">{passo.type === 'concetto' ? passo.text : 'Questi esercizi non sono disponibili.'}</p>
      </div>
      {posizione && <ScacchieraFerma fen={posizione.fen} mossa={posizione.mossa} lato={posizione.lato} />}
      <div class="cor-azioni">
        {indietro}
        <Pulsante variante="primario" onClick={tocco} data-testid="cor-principale">{etichettaAvanti}</Pulsante>
      </div>
    </div>
  );
}

const MOSTRATA = 'Ecco una mossa giusta.';

/** Detto quando la scacchiera di un concetto non mostra la mossa giocata dall'utente. */
const CAMBIO = {
  'altra-mossa': "Sulla scacchiera ora c'è un'altra delle mosse giuste, non la tua.",
  partenza: "La scacchiera è tornata alla posizione di partenza dell'esempio.",
} as const;

function ScacchieraFerma({ fen, mossa, lato }: { fen: string; mossa: string | undefined; lato: 'w' | 'b' }) {
  const imp = impostazioni.value;
  const latoMassimo = useLatoMassimo();
  return (
    <div class="cor-scacchiera">
      <Scacchiera
        fen={fen}
        ultimaMossa={mossa}
        orientamento={lato === 'w' ? 'bianco' : 'nero'}
        bloccata
        tastiera={false}
        latoMassimo={latoMassimo}
        etichetta={`Posizione dell'esempio, ${lato === 'w' ? 'bianco' : 'nero'} in basso`}
      />
    </div>
  );
}

interface PropsEsempio {
  lezione: string;
  indice: number;
  esempio: Esempio;
  testa: preact.ComponentChildren;
  indietro: preact.ComponentChildren;
  etichetta: string;
  onAvanti: (e: MouseEvent) => void;
}

function PassoEsempio({ lezione, indice, esempio, testa, indietro, etichetta, onAvanti }: PropsEsempio) {
  // Se la mossa giusta è già stata trovata (si è tornati indietro o si è ricaricata la pagina) si riparte da lì.
  const gia = useMemo(() => {
    const m = leggiMossa(lezione, indice);
    return m !== undefined && esempio.expect.includes(m) ? m : null;
  }, []);
  const [mossa, setMossa] = useState<string | null>(gia);
  const [messaggio, setMessaggio] = useState(gia ? 'Giusto!' : '');
  const [errori, setErrori] = useState(0);
  // Quando cambia la mossa compaiono «Rifai» e «Avanti» (o spariscono): la protezione riparte da lì.
  const cambiata = useDoppioTocco(400);
  const imp = impostazioni.value;
  const latoMassimo = useLatoMassimo();
  const lato = esempio.fen.split(' ')[1] === 'b' ? 'nero' : 'bianco';
  const fen = mossa ? (dopoMossa(esempio.fen, mossa) ?? esempio.fen) : esempio.fen;

  const gioca = (uci: string, mostrata = false): boolean => {
    const g = giudicaMossa(esempio, uci);
    if (g.tipo === 'giusta') {
      scriviMossa(lezione, indice, g.uci);
      cambiata.blocca();
      setMossa(g.uci);
      setMessaggio(mostrata ? MOSTRATA : 'Giusto!');
      return true;
    }
    if (g.tipo !== 'illegale') {
      setErrori((n) => n + 1);
      setMessaggio(g.tipo === 'evita' ? MESSAGGIO_EVITA : messaggioRiprova(esempio));
    }
    return false;
  };
  const rifai = (): void => {
    scriviMossa(lezione, indice, null);
    setMossa(null);
    setMessaggio('');
    setErrori(0);
  };

  useEffect(() => {
    if (mossa && !gia) (document.querySelector('[data-testid="cor-principale"]') as HTMLElement | null)?.focus({ preventScroll: true });
  }, [mossa]);

  return (
    <div class="cor-passo cor-con-scacchiera" data-tipo="esempio" data-risolto={mossa ? 'si' : 'no'}>
      {testa}
      <div class="cor-testo">
        <p class="cor-domanda">{esempio.prompt}</p>
        {/* Lo spazio del messaggio più lungo è riservato da subito: la scacchiera sotto non salta quando compare. */}
        <div class="cor-riserva">
          <p class={`cor-messaggio${mossa ? ' cor-giusto' : ''}`} role="status" data-testid="cor-messaggio">{messaggio}</p>
          {[messaggioRiprova(esempio), ...(esempio.avoid?.length ? [MESSAGGIO_EVITA] : [])].map((t) => (
            <p key={t} class="cor-messaggio cor-fantasma" aria-hidden="true" data-testo={t} />
          ))}
        </div>
      </div>
      <div class="cor-scacchiera">
        <Scacchiera
          fen={fen}
          ultimaMossa={mossa ?? undefined}
          orientamento={lato}
          bloccata={mossa !== null}
          suoni={imp.suoni}
          volume={imp.volume}
          onMossa={(m) => gioca(m.uci)}
          latoMassimo={latoMassimo}
          etichetta={`Scacchiera dell'esempio, ${lato} in basso`}
        />
      </div>
      <div class="cor-azioni">
        {indietro}
        {mossa ? (
          <>
            <Pulsante variante="secondario" onClick={(e: MouseEvent) => { if (!troppoPresto(e, cambiata)) rifai(); }}>Rifai</Pulsante>
            <Pulsante variante="primario" onClick={(e: MouseEvent) => { if (!troppoPresto(e, cambiata)) onAvanti(e); }} data-testid="cor-principale">{etichetta}</Pulsante>
          </>
        ) : (
          errori >= 2 && <Pulsante variante="secondario" onClick={() => { gioca(esempio.expect[0]!, true); }} data-testid="cor-mostra">Mostrami una mossa</Pulsante>
        )}
      </div>
    </div>
  );
}

// ---- Fine lezione ed esercizi per tema ------------------------------------------------------------

function Completata({ lezione, prossima }: { lezione: Lesson; prossima: Lesson | undefined }) {
  useEffect(() => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); }, []);
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>{testo('corso.titolo')}</h1>
      <section class="puz-fine" aria-labelledby="cor-fine-t" data-testid="cor-completata">
        <h2 id="cor-fine-t" class="puz-fine-titolo">Lezione completata</h2>
        <p class="puz-nota">{lezione.title}</p>
        <div class="puz-azioni">
          {prossima && <a class="pulsante pulsante-primario" href={`#/corso/${prossima.id}`} data-testid="cor-prossima"><span>Prossima: {prossima.title}</span></a>}
          <a class={`pulsante ${prossima ? 'pulsante-secondario' : 'pulsante-primario'}`} href="#/corso">Torna al corso</a>
        </div>
      </section>
    </>
  );
}

const PER_SERIE = 5;

function AllenamentoTema({ tema, onFine }: { tema: Tema; onFine: () => void }) {
  const [giro, setGiro] = useState(0);
  const [finita, setFinita] = useState(false);
  const titolo = `Esercizi: ${NOMI_TEMI[tema]}`;
  if (finita) {
    return (
      <>
        <h1 id="titolo-pagina" tabIndex={-1} class="cor-titolo">{titolo}</h1>
        <p class="cor-testo-semplice">Serie finita.</p>
        <div class="cor-azioni">
          <Pulsante variante="primario" onClick={() => { setGiro(giro + 1); setFinita(false); }}>Ancora {PER_SERIE}</Pulsante>
          <Pulsante variante="secondario" onClick={onFine}>Torna al corso</Pulsante>
        </div>
      </>
    );
  }
  return (
    <Esercizi key={giro} tema={tema} quanti={PER_SERIE} fatti={0} titolo={titolo} etichettaFine="Fine" onFatto={() => Promise.resolve()} onFine={() => setFinita(true)} />
  );
}
