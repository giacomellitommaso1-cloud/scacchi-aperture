// Ciò che «Valuta» e «Indovina l'Elo» hanno in comune (DESIGN_V3 4.17 e 4.18): apertura dei dati, partita (`src/giochi`),
// barra, informazioni, scacchiera con la posizione da leggere a richiesta, avvisi e fine. La domanda e la risposta le
// disegna il gioco.
import type { ComponentChildren, FunctionComponent } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { apriStorage } from '../../app/motore-completo';
import { barraPropria } from '../../app/schermo-intero';
import { DatiError } from '../../data';
import type { Gioco, OpzioniGioco, RiepilogoGioco, StatoGioco } from '../../giochi/partita';
import { testo, type ChiaveTesto } from '../../testi';
import { descrivi, pezziDi } from '../../testi/descrivi';
import { Pulsante, PulsanteIcona, StatoCaricamento, StatoErrore, StatoNonDisponibile } from '../../ui/Componenti';
import { pannelloAperto } from '../../ui/pila';
import { Scacchiera } from '../../ui/Scacchiera';
import { FoglioInferiore } from '../../ui/Sovrapposti';
import { Timbro } from '../../ui/Timbro';
import { Avanzamento, Barra } from '../../ui/Titoli';
import type { ProprietaScacchiera } from '../../board';
import '../../testi/giochi';
import './giochi.css';

/**
 * «Invio» fa andare avanti (DESIGN_V3 4.28) anche quando il fuoco non è sul pulsante principale. Su un comando fa ciò che fa
 * quel comando, e in un campo di testo resta del campo.
 */
export function useInvio(radice: { current: HTMLElement | null }): void {
  useEffect(() => {
    const giu = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat || e.defaultPrevented || pannelloAperto()) return;
      if ((e.target as HTMLElement).closest('button, a, summary, textarea, select, input:not([type="range"]), [contenteditable]')) return;
      const principale = radice.current?.querySelector<HTMLElement>('[data-principale]');
      if (!principale) return;
      e.preventDefault();
      principale.click();
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, []);
}

export type StatoAperto<D, E> = Extract<StatoGioco<D, E>, { fase: 'domanda' | 'esito' }>;

export interface PropsVista<D, R, E> {
  s: StatoAperto<D, E>;
  gioco: Gioco<D, R, E>;
  /** La barra in alto; con `onIndietro` il comando a sinistra torna indietro invece di uscire. */
  barra: (onIndietro?: () => void) => ComponentChildren;
}

interface Props<D, R, E> {
  nome: ChiaveTesto;
  /** Come si chiama ciò che si conta («Posizione 2 di 10», «Partita 2 di 5»). */
  posto: ChiaveTesto;
  /** Titolo e testo del foglio «i». */
  info: [ChiaveTesto, ChiaveTesto];
  /** `null` = dati non preparati o niente da giocare. */
  avvia: (o: OpzioniGioco) => Promise<Gioco<D, R, E> | null>;
  /** Il numero grande della fine e la riga sotto. */
  fine: (r: RiepilogoGioco) => [number, string];
  Vista: FunctionComponent<PropsVista<D, R, E>>;
}

type Carico<D, R, E> =
  | { nome: 'carico' }
  | { nome: 'manca' }
  | { nome: 'errore'; senzaRete: boolean; frase?: string | undefined }
  | { nome: 'pronto'; gioco: Gioco<D, R, E> };

/** `localStorage`, o niente se è vietato: si gioca lo stesso, senza ripresa. */
function deposito(): OpzioniGioco['deposito'] {
  try { return globalThis.localStorage; } catch { return undefined; }
}

export function SchermataGioco<D, R, E>({ nome, posto, info, avvia, fine, Vista }: Props<D, R, E>) {
  const [carico, setCarico] = useState<Carico<D, R, E>>({ nome: 'carico' });
  const [stato, setStato] = useState<StatoGioco<D, E> | null>(null);
  const [giro, setGiro] = useState(0);
  const [aperto, setAperto] = useState(false);
  const radice = useRef<HTMLDivElement>(null);
  const titolo = testo(nome);
  useInvio(radice);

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
      const deposita = deposito();
      const gioco = await avvia({ storage: await apriStorage(), run: crypto.randomUUID(), ...(deposita ? { deposito: deposita } : {}) });
      if (!vivo) return;
      if (!gioco) {
        setCarico({ nome: 'manca' });
        return;
      }
      smetti = gioco.iscrivi(setStato);
      setStato(gioco.stato());
      setCarico({ nome: 'pronto', gioco });
    })().catch((e: unknown) => {
      if (!vivo) return;
      const frase = e instanceof DatiError ? e.testoUtente : e instanceof Error && e.name === 'StorageError' ? e.message : undefined;
      setCarico({ nome: 'errore', frase, senzaRete: (e instanceof DatiError && e.tipo === 'non-scaricato') || navigator.onLine === false });
    });
    return () => { vivo = false; smetti?.(); };
  }, [giro]);

  // Il fuoco: sulla domanda nuova il titolo (che dice il numero), sulla risposta e alla fine il pulsante principale.
  const fase = stato?.fase;
  const numero = stato && stato.fase !== 'finita' ? stato.numero : 0;
  useEffect(() => {
    const dove = fase === 'esito' || fase === 'finita' ? '[data-principale]' : '#titolo-pagina';
    (radice.current?.querySelector<HTMLElement>(dove) ?? document.getElementById('titolo-pagina'))?.focus({ preventScroll: true });
  }, [fase, numero]);

  const s = carico.nome === 'pronto' ? stato : null;
  const altrove = s?.avviso === 'altrove';
  const guasto = s?.avviso && !altrove ? testo('stato.nonSalvato') : '';
  const barra = (onIndietro?: () => void): ComponentChildren => (
    <div class="gioco-testa">
      <Barra
        {...(onIndietro ? { onIndietro } : { esci: true, href: '#/palestra' })}
        {...(s && s.fase !== 'finita' ? {
          centro: <Avanzamento fatte={s.fase === 'esito' ? s.numero : s.numero - 1} totale={s.totale} />,
          destra: <PulsanteIcona icona="info" etichetta={testo(info[0])} onClick={() => setAperto(true)} />,
        } : {})}
      />
    </div>
  );

  let corpo: ComponentChildren;
  if (carico.nome !== 'pronto' || !s) {
    corpo = (
      <>
        {barra()}
        {carico.nome === 'manca' ? (
          <div class="gioco-vuoto">
            <StatoNonDisponibile testo={testo('stato.analisiMancante')} />
            <Pulsante href="#/palestra">{testo('comune.indietro')}</Pulsante>
          </div>
        ) : carico.nome === 'errore' ? (
          <StatoErrore senzaRete={carico.senzaRete} {...(carico.frase ? { frase: carico.frase } : {})} onRiprova={() => setGiro(giro + 1)} />
        ) : <StatoCaricamento scacchiera />}
      </>
    );
  } else if (altrove) {
    corpo = (
      <>
        {barra()}
        <div class="gioco-vuoto" role="alert">
          <p>{testo('gioco.altrove')}</p>
          <Pulsante variante="primario" onClick={() => setGiro(giro + 1)}>{testo('comune.continua')}</Pulsante>
        </div>
      </>
    );
  } else if (s.fase === 'finita') {
    const r = s.riepilogo;
    const [grande, sotto] = fine(r);
    corpo = (
      <>
        {barra()}
        <div class="gioco-fine" role="status">
          {r.nuovoRecord && <Timbro tipo="giusto" parola={testo('gara.recordNuovo')} grande />}
          <p><b data-testid="gioco-punti">{grande}</b> {sotto}</p>
          {!r.nuovoRecord && r.recordPrima !== null && <p class="gioco-nota"><b>{r.recordPrima}</b> {testo('gara.record')}</p>}
        </div>
        {guasto && <p class="gioco-guasto" role="alert">{guasto}</p>}
        <div class="gioco-azioni">
          <Pulsante href="#/palestra">{testo('comune.fatto')}</Pulsante>
          <Pulsante variante="primario" onClick={() => setGiro(giro + 1)} data-principale="">{testo('comune.ancora')}</Pulsante>
        </div>
      </>
    );
  } else {
    corpo = (
      <>
        <Vista s={s} gioco={carico.gioco} barra={barra} />
        {guasto && <p class="gioco-guasto" role="alert">{guasto}</p>}
      </>
    );
  }

  return (
    <div ref={radice} class={`gioco${s?.fase === 'finita' ? ' gioco-finito' : ''}`} data-testid="gioco" data-fase={altrove ? 'altrove' : s?.fase ?? carico.nome}>
      <h1 id="titolo-pagina" tabIndex={-1} class="solo-lettori">
        {titolo}{s && s.fase !== 'finita' ? `, ${testo(posto, { n: s.numero, t: s.totale })}` : ''}
      </h1>
      {corpo}
      <FoglioInferiore aperto={aperto} titolo={testo(info[0])} onChiudi={() => setAperto(false)}>
        <p>{testo(info[1])}</p>
      </FoglioInferiore>
    </div>
  );
}

/** La scacchiera ferma del gioco, con la posizione detta a parole quando la si chiede. */
export function Campo({ orientamento = 'bianco', ...p }: Pick<ProprietaScacchiera, 'fen' | 'ultimaMossa' | 'frecce'> & { turno: string; orientamento?: 'bianco' | 'nero' }) {
  // Ciò che è stato letto vale solo per quella posizione.
  const [letta, setLetta] = useState('');
  return (
    <div class="gioco-campo">
      <button type="button" class="gioco-leggi" onClick={() => setLetta(p.fen)}>{descrivi().leggi}</button>
      <Scacchiera
        fen={p.fen} orientamento={orientamento} bloccata tastiera={false} latoMassimo={960}
        ultimaMossa={p.ultimaMossa} frecce={p.frecce ?? []}
        etichetta={testo('scacchiera.nome', { colore: testo(orientamento === 'bianco' ? 'colore.bianco' : 'colore.nero').toLowerCase() })}
      />
      <p class="solo-lettori" role="status" data-testid="gioco-letta">{letta === p.fen ? `${p.turno} ${pezziDi(p.fen)}` : ''}</p>
    </div>
  );
}
