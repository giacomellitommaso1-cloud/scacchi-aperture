// «Da dove parti» (DESIGN_V3 4.9, SPEC_MEMORIA 5): minuti, mosse che si sanno già, sei puzzle, il programma. Ogni passo si
// salta, la prova si rifà quando si vuole e, lasciata a metà, si riprende. La logica è di `trainer` e `puzzles`.
// Nessun testo scacchistico: posizioni e mosse vengono dai dati.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { posizioneImparata } from '../core/srs/linee';
import { applicaAlProfilo, cambia, impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { barraPropria } from '../app/schermo-intero';
import { creaSuoni } from '../board/suoni';
import { arroccoUciStandard } from '../core/chess';
import { TETTO } from '../core/params';
import { dati } from '../data';
import { creaSessione, lettorePuzzle, prossimoPuzzle, punteggioAttuale, puzzleVistiInSfida, type SessionePuzzle } from '../puzzles';
import { statoProva } from '../puzzles/prova';
import { testo } from '../testi';
import { creaProvaIniziale, fenDopo, indicizza, type DomandaProva, type ProvaIniziale, type PuntoProva } from '../trainer';
import { Pulsante, Segmentato, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Mossa, sanDi } from '../ui/Mossa';
import { Scacchiera } from '../ui/Scacchiera';
import { Avanzamento, Barra } from '../ui/Titoli';
import { fusoOrario } from './allenamento-dati';
import { useRegista } from './allenamento-regista';
import { Gioco } from './puzzle/Gioco';
import { leggiScelti, studio } from './repertorio-dati';
import './da-dove.css';
import './puzzle.css';

export const CHIAVE_PARTENZA = 'scacchi-aperture:da-dove-parti';

interface Salvato { passo: 1 | 2 | 3; prova?: PuntoProva; puzzle: boolean[] }

const leggiSalvato = (): Salvato | null => {
  try {
    const x = JSON.parse(localStorage.getItem(CHIAVE_PARTENZA) ?? 'null') as Salvato | null;
    return x && [1, 2, 3].includes(x.passo) && Array.isArray(x.puzzle) ? x : null;
  } catch { return null; }
};
const salva = (x: Salvato | null): void => {
  try {
    if (x) localStorage.setItem(CHIAVE_PARTENZA, JSON.stringify(x));
    else localStorage.removeItem(CHIAVE_PARTENZA);
  } catch { /* senza memoria la prova non si riprende */ }
};

const lascia = (hash: string): void => window.location.replace(hash);

/** La barra con «Esci» e «Salta», l'avanzamento e il passo. */
function Testa({ passo, onSalta }: { passo?: number; onSalta?: () => void }) {
  return (
    <>
      <Barra
        esci
        onIndietro={() => lascia('#/oggi')}
        titolo={testo('parti.titolo')}
        destra={onSalta && <Pulsante variante="testuale" onClick={onSalta} data-testid="parti-salta">{testo('comune.salta')}</Pulsante>}
      />
      {passo !== undefined && (
        <div class="parti-avanzamento">
          <Avanzamento fatte={passo} totale={3} />
          <span class="solo-lettori">{testo('parti.passo', { n: passo })}</span>
        </div>
      )}
    </>
  );
}

/** Il titolo di un passo prende il fuoco: chi usa tastiera o lettore di schermo riparte da lì. */
function Domanda({ children }: { children: ComponentChildren }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h.current?.focus({ preventScroll: true }); }, []);
  return <h2 ref={h} class="parti-domanda" tabIndex={-1}>{children}</h2>;
}

export function DaDoveParti() {
  useLayoutEffect(() => {
    barraPropria.value = true;
    return () => { barraPropria.value = false; };
  }, []);
  const [salvato] = useState(leggiSalvato);
  const [riprendere, setRiprendere] = useState(salvato !== null && salvato.passo > 1);
  const [stato, setStato] = useState<Salvato>(salvato ?? { passo: 1, puzzle: [] });
  const [fine, setFine] = useState<{ partenza?: number } | null>(null);

  const vai = (x: Salvato) => { salva(x); setStato(x); };
  const concludi = (partenza?: number) => {
    salva(null);
    setFine(partenza === undefined ? {} : { partenza });
  };

  if (!impostazioniPronte.value) return <div class="parti"><Testa /><StatoCaricamento /></div>;
  if (fine) return <Programma partenza={fine.partenza} />;
  if (riprendere) {
    return (
      <div class="parti">
        <Testa passo={stato.passo} />
        <Domanda>{testo('parti.continua')}</Domanda>
        <div class="parti-azioni">
          <Pulsante variante="testuale" onClick={() => { vai({ passo: 1, puzzle: [] }); setRiprendere(false); }} data-testid="parti-ricomincia">{testo('parti.ricomincia')}</Pulsante>
          <Pulsante variante="primario" onClick={() => setRiprendere(false)} data-testid="parti-riprendi">{testo('all.continuaProva')}</Pulsante>
        </div>
      </div>
    );
  }
  if (stato.passo === 1) return <Tempo onAvanti={() => vai({ ...stato, passo: 2 })} />;
  if (stato.passo === 2) {
    return <Aperture ripresa={stato.prova} onPunto={(prova) => salva({ ...stato, prova })} onAvanti={() => vai({ passo: 3, puzzle: stato.puzzle })} />;
  }
  return <Tattica risposte={stato.puzzle} onRisposta={(ok) => vai({ ...stato, puzzle: [...stato.puzzle, ok] })} onFine={concludi} />;
}

function Tempo({ onAvanti }: { onAvanti: () => void }) {
  type Minuti = `${(typeof TETTO.minuti)[number]}`;
  const [minuti, setMinuti] = useState<Minuti>(() => `${impostazioni.value.minuti}`);
  const conferma = () => {
    // Si scrive solo se cambia: scrivere i minuti riporta le mosse nuove al giorno al massimo, e un numero messo a mano resta.
    const scelti = TETTO.minuti.find((m) => `${m}` === minuti);
    if (scelti !== undefined && scelti !== impostazioni.value.minuti) void cambia({ minuti: scelti });
    onAvanti();
  };
  return (
    <div class="parti" data-testid="parti" data-passo="1">
      <Testa passo={1} onSalta={onAvanti} />
      <p class="parti-intro">{testo('parti.intro')}</p>
      <Domanda>{testo('parti.tempo')}</Domanda>
      <Segmentato<Minuti>
        etichetta={testo('parti.tempo')}
        valore={minuti}
        onCambia={setMinuti}
        opzioni={TETTO.minuti.map((m) => ({ valore: `${m}` as Minuti, etichetta: testo('comune.min', { n: m }) }))}
      />
      <div class="parti-azioni">
        <Pulsante variante="primario" onClick={conferma} data-testid="parti-avanti">{testo('comune.avanti')}</Pulsante>
      </div>
    </div>
  );
}

type Esito = 'giusta' | 'no' | null;

function Aperture({ ripresa, onPunto, onAvanti }: { ripresa: PuntoProva | undefined; onPunto: (p: PuntoProva) => void; onAvanti: () => void }) {
  const imp = impostazioni.value;
  const [suoni] = useState(() => creaSuoni());
  const { tavola, regia } = useRegista((fen, uci) => {
    if (!impostazioni.value.suoni || document.visibilityState === 'hidden') return;
    const x = sanDi(fen, uci);
    suoni.suona(/[+#]/.test(x) ? 'scacco' : x.includes('x') ? 'cattura' : 'computer', impostazioni.value.volume);
  });
  const prova = useRef<ProvaIniziale | null>(null);
  const [domanda, setDomanda] = useState<DomandaProva | null>(null);
  const [esito, setEsito] = useState<Esito>(null);
  const [blocco, setBlocco] = useState(false);
  const [guasto, setGuasto] = useState<'dati' | 'salva' | null>(null);
  const [tentativo, setTentativo] = useState(0);
  const occupato = useRef(false);

  const mostra = (d: DomandaProva) => {
    const da = Math.max(0, d.mosse.length - 2);
    const fen = fenDopo(d.mosse.slice(0, da));
    regia.cambia({ fen, ultima: d.mosse[da - 1], frecce: [], cerchi: [], bloccata: true });
    regia.avvia([...regia.mosse(fen, d.mosse.slice(da), 350, 250), { dopo: 0, fai: () => regia.cambia({ bloccata: false }) }]);
  };
  const prossima = () => {
    const p = prova.current!;
    const d = p.domanda();
    occupato.current = false;
    setEsito(null);
    if (d) {
      setBlocco(false);
      setDomanda(d);
      mostra(d);
    } else if (p.puoContinuare()) setBlocco(true);
    else onAvanti();
  };

  useEffect(() => {
    let vivo = true;
    void (async () => {
      try {
        const st = await apriStorage();
        const { alberi } = studio(await leggiScelti(st, dati()));
        const indice = indicizza(alberi);
        const studiate = (await st.cards.list()).flatMap((c) => (indice.has(c.id) ? [c.id] : []));
        if (!vivo) return;
        prova.current = creaProvaIniziale({ storage: st, alberi, timeZone: fusoOrario(), studiate, ...(ripresa ? { ripresa } : {}) });
        prossima();
      } catch {
        if (vivo) setGuasto('dati');
      }
    })();
    return () => { vivo = false; };
  }, [tentativo]);
  useEffect(() => () => suoni.chiudi(), []);

  const mostraGiusta = (d: DomandaProva) => {
    // Se le ultime mosse si stanno ancora mostrando, si fermano: non devono riscrivere la scacchiera sotto la freccia.
    regia.ferma();
    regia.cambia({ fen: d.fen, ultima: d.mosse.at(-1), frecce: [{ da: d.uci.slice(0, 2), a: d.uci.slice(2, 4), tipo: 'giusta' }], cerchi: [], bloccata: true });
  };
  const nonSo = () => {
    if (occupato.current || !domanda) return;
    occupato.current = true;
    prova.current!.nonSo();
    onPunto(prova.current!.punto());
    mostraGiusta(domanda);
    setEsito('no');
  };
  const onMossa = (m: { uci: string; fenDopo: string }): boolean => {
    const d = domanda;
    if (!d || occupato.current || esito !== null) return false;
    let uci: string;
    try { uci = arroccoUciStandard(d.fen, m.uci); } catch { return false; }
    occupato.current = true;
    setGuasto(null);
    regia.cambia({ fen: m.fenDopo, ultima: uci, bloccata: true });
    prova.current!.rispondi(uci).then((r) => {
      if (r === 'giusta' || r === 'sbagliata') onPunto(prova.current!.punto());
      if (r === 'giusta') {
        setEsito('giusta');
        regia.avvia([{ dopo: 800, fai: prossima }]);
      } else if (r === 'sbagliata') {
        setEsito('no');
        regia.avvia([{ dopo: 500, fai: () => mostraGiusta(d) }]);
      } else {
        occupato.current = false;
        mostra(d);
      }
    }, () => {
      occupato.current = false;
      setGuasto('salva');
      mostra(d);
    });
    return true;
  };

  if (guasto === 'dati') {
    return (
      <div class="parti" data-testid="parti" data-passo="2">
        <Testa passo={2} onSalta={onAvanti} />
        <StatoErrore frase={testo('all.erroreDati')} onRiprova={() => { setGuasto(null); setTentativo(tentativo + 1); }} />
      </div>
    );
  }
  if (!domanda) return <div class="parti" data-testid="parti" data-passo="2"><Testa passo={2} onSalta={onAvanti} /><StatoCaricamento /></div>;
  const orientamento = domanda.fen.split(' ')[1] === 'w' ? 'bianco' : 'nero';
  return (
    <div class="parti parti-gioco" data-testid="parti" data-passo="2" data-scheda={domanda.cardId}>
      <Testa passo={2} onSalta={onAvanti} />
      <div class="parti-testo">
        <Domanda>{testo('parti.aperture')}</Domanda>
        <p role="status" data-testid="parti-messaggio" class={esito === 'giusta' && !blocco ? 'parti-giusto' : undefined}>
          {blocco ? testo('parti.sapute', { n: prova.current!.sapute() })
            : esito === 'giusta' ? testo('all.giusto')
              : esito === 'no' ? <>{testo('all.mossaGiustaE')} <Mossa fen={domanda.fen} uci={domanda.uci} notazione={imp.notazione} />.</>
                : testo('all.tocca')}
        </p>
        {guasto === 'salva' && <p role="alert">{testo('all.nonSalvata')}</p>}
      </div>
      <div class="parti-campo">
        <Scacchiera
          fen={tavola.fen}
          ultimaMossa={tavola.ultima}
          orientamento={orientamento}
          bloccata={tavola.bloccata || blocco}
          frecce={tavola.frecce}
          cerchi={tavola.cerchi}
          suoni={imp.suoni}
          volume={imp.volume}
          latoMassimo={960}
          onMossa={onMossa}
          etichetta={testo('all.scacchiera', { colore: testo(orientamento === 'bianco' ? 'all.bianco' : 'all.nero') })}
        />
      </div>
      <div class="parti-azioni">
        {blocco ? (
          <>
            <Pulsante onClick={() => { prova.current!.continua(); prossima(); }} data-testid="parti-continua">{testo('all.continuaProva')}</Pulsante>
            <Pulsante variante="primario" onClick={onAvanti} data-testid="parti-avanti">{testo('comune.avanti')}</Pulsante>
          </>
        ) : esito === 'no' ? (
          <Pulsante variante="primario" onClick={prossima} data-testid="parti-avanti">{testo('comune.avanti')}</Pulsante>
        ) : (
          <Pulsante variante="testuale" disabilitato={esito !== null} onClick={nonSo} data-testid="parti-mostra">{testo('all.mostra')}</Pulsante>
        )}
      </div>
    </div>
  );
}

function Tattica({ risposte, onRisposta, onFine }: { risposte: boolean[]; onRisposta: (ok: boolean) => void; onFine: (partenza?: number) => void }) {
  const [gioco, setGioco] = useState<{ sessione: SessionePuzzle; r: number } | null>(null);
  const prova = statoProva(risposte);

  useEffect(() => {
    let vivo = true;
    setGioco(null);
    if (prova.finita) {
      void (async () => {
        try {
          const st = await apriStorage();
          await st.profile.put({ ...applicaAlProfilo(await st.profile.get(), {}), puzzleStart: prova.partenza });
          if (vivo) onFine(prova.partenza);
        } catch {
          if (vivo) onFine();
        }
      })();
      return () => { vivo = false; };
    }
    void (async () => {
      try {
        const st = await apriStorage();
        const [tentativi, sfide] = await Promise.all([st.puzzleAttempts.list(), st.answers.list({ kind: 'sfida' })]);
        const scelta = await prossimoPuzzle(lettorePuzzle(), {
          tentativi, seme: st.deviceId, giaVisti: puzzleVistiInSfida(sfide), bersaglio: prova.bersaglio,
        });
        const sessione = scelta && await creaSessione(st, scelta.puzzle, { conPunteggio: false });
        if (!vivo) return;
        // Senza puzzle (file non scaricato) il passo si chiude senza proporre una difficoltà.
        if (sessione) setGioco({ sessione, r: punteggioAttuale(tentativi).r });
        else onFine();
      } catch {
        if (vivo) onFine();
      }
    })();
    return () => { vivo = false; };
  }, [risposte.length]);

  if (!gioco || prova.finita) return <div class="parti" data-testid="parti" data-passo="3"><Testa passo={3} onSalta={() => onFine()} /><StatoCaricamento /></div>;
  return (
    <div class="parti-puzzle" data-testid="parti" data-passo="3">
      <Gioco
        key={gioco.sessione.puzzle.id}
        sessione={gioco.sessione}
        punti={{ r: gioco.r, provvisorio: true }}
        modo={(
          <p class="parti-salta-puzzle">
            <span>{prova.numero}/{prova.totale}</span>
            <Pulsante variante="testuale" onClick={() => onFine()} data-testid="parti-salta">{testo('comune.salta')}</Pulsante>
          </p>
        )}
        onEsci={() => lascia('#/oggi')}
        onDeciso={() => {}}
        onAvanti={async () => onRisposta(gioco.sessione.vista().riuscito === true)}
      />
    </div>
  );
}

function Programma({ partenza }: { partenza: number | undefined }) {
  const [sapute, setSapute] = useState<number | null>(null);
  useEffect(() => {
    let vivo = true;
    void (async () => {
      const st = await apriStorage();
      const indice = indicizza(studio(await leggiScelti(st, dati())).alberi);
      const ultima = new Map<string, number>((await st.reviews.list()).map((r) => [r.cardId, r.rating])); // in ordine di data
      const n = (await st.cards.list()).filter((c) => {
        const p = indice.get(c.id);
        return !!p && posizioneImparata(c, p.uci, ultima.get(c.id));
      }).length;
      if (vivo && indice.size > 0) setSapute(n);
    })().catch(() => { /* dato mancante: la riga non compare */ });
    return () => { vivo = false; };
  }, []);
  const imp = impostazioni.value;
  const righe = [
    ...(sapute === null ? [] : [['sai', sapute, testo('parti.sai')] as const]),
    ['nuove', imp.nuoveAlGiorno, testo('parti.nuove')] as const,
    ['minuti', imp.minuti, testo('parti.minuti')] as const,
    ...(partenza === undefined ? [] : [['puzzle', partenza, testo('parti.puzzleDa')] as const]),
  ];
  return (
    <div class="parti" data-testid="parti" data-passo="fine">
      <Testa />
      <Domanda>{testo('parti.programma')}</Domanda>
      <ul class="parti-numeri">
        {righe.map(([id, n, nome]) => <li key={id} data-riga={id}><b>{n}</b> <span>{nome}</span></li>)}
      </ul>
      <div class="parti-azioni">
        <Pulsante variante="testuale" href="#/impostazioni" data-testid="parti-modifica">{testo('parti.modifica')}</Pulsante>
        <Pulsante variante="primario" href="#/allenamento" data-testid="parti-inizia">{testo('comune.inizia')}</Pulsante>
      </div>
    </div>
  );
}
