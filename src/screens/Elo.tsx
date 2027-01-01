// «Indovina l'Elo» (DESIGN_V3 4.18): `#/elo`. Si scorre una partita vera e si stima la media dei due punteggi.
// La frase `elo.spiega` sta sempre accanto alla risposta: senza l'unità di misura il numero inganna.
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import { sanDaUci } from '../board/logica';
import { ELO } from '../core/params';
import { caricaElo } from '../giochi/carica';
import { avviaElo, type DomandaElo, type EsitoElo } from '../giochi/elo';
import { testo } from '../testi';
import { descrivi } from '../testi/descrivi';
import '../testi/giochi';
import { Pulsante, PulsanteIcona } from '../ui/Componenti';
import { apriStrato } from '../ui/indietro';
import { descriviSan } from '../ui/notazione';
import { pannelloAperto } from '../ui/pila';
import { Timbro, type TipoTimbro } from '../ui/Timbro';
import { Campo, SchermataGioco, type PropsVista } from './giochi/Comune';

const { min, max, passo } = ELO.cursore;
/** Dove parte il primo «−» o «+»: a metà corsa. Finché non si tocca niente non c'è nessun numero. */
const META = Math.round((min + max) / 2 / passo) * passo;
const TIMBRI: Record<EsitoElo['risultato'], TipoTimbro> = { giusta: 'giusto', vicina: 'giusto', sbagliata: 'errore' };
const quota = (v: number): string => `${((Math.min(max, Math.max(min, v)) - min) / (max - min)) * 100}%`;

export function Elo() {
  return (
    <SchermataGioco<DomandaElo, number, EsitoElo>
      nome="pal.elo"
      posto="elo.partita"
      info={['elo.regole', 'elo.spiega']}
      avvia={async (o) => {
        const file = await caricaElo();
        return file && avviaElo({ ...o, file });
      }}
      fine={(r) => [r.punti, testo('elo.risultato', { t: r.massimo })]}
      Vista={Vista}
    />
  );
}

function Vista({ s, gioco, barra }: PropsVista<DomandaElo, number, EsitoElo>) {
  const esito = s.fase === 'esito' ? s.esito : null;
  const { mosse, fens, id } = s.domanda;
  // La scelta e il punto della partita valgono per una domanda sola.
  const [scelta, setScelta] = useState<{ id: string; v: number } | null>(null);
  const [punto, setPunto] = useState<{ id: string; i: number } | null>(null);
  const [rivede, setRivede] = useState<string | null>(null);
  const valore = scelta?.id === id ? scelta.v : null;
  const i = punto?.id === id ? punto.i : mosse.length;
  const rivedendo = esito !== null && rivede === id;
  const conScacchiera = !esito || rivedendo;
  const scegli = (v: number) => setScelta({ id, v: Math.min(max, Math.max(min, v)) });
  const vai = (n: number) => setPunto({ id, i: Math.min(mosse.length, Math.max(0, n)) });
  // Dal punto di adesso, anche se due tasti arrivano prima di un disegno.
  const avanza = (d: number) => setPunto((p) => ({ id, i: Math.min(mosse.length, Math.max(0, (p?.id === id ? p.i : mosse.length) + d)) }));

  // «Indietro» chiude la partita rivista, non il gioco.
  useLayoutEffect(() => (rivedendo ? apriStrato(() => setRivede(null)) : undefined), [rivedendo]);

  // Frecce della tastiera per scorrere la partita (sul cursore cambiano il numero, come sempre).
  useEffect(() => {
    if (!conScacchiera) return undefined;
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || pannelloAperto()) return;
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') avanza(-1);
      else if (e.key === 'ArrowRight') avanza(1);
      else if (e.key === 'Home') vai(0);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [conScacchiera, id]);

  const uci = i > 0 ? mosse[i - 1]! : undefined;
  const san = uci ? sanDaUci(fens[i - 1]!, uci) : null;
  const dove = `${testo('linea.mossa', { n: i, t: mosse.length })}${san ? `: ${descriviSan(san)}` : ''}`;
  const annuncio = esito
    ? `${testo(esito.chiave)} ${testo('elo.confronto', { tu: esito.stima, vero: esito.vero })}. ${testo(esito.spiegazione)}`
    : '';

  return (
    <>
      {barra(rivedendo ? () => setRivede(null) : undefined)}
      {conScacchiera && (
        <>
          <Campo fen={fens[i]!} ultimaMossa={uci} turno={`${dove}.`} />
          <div class="elo-passi">
            <PulsanteIcona icona="ripristina" etichetta={testo('elo.inizio')} disabilitato={i === 0} onClick={() => vai(0)} />
            <PulsanteIcona icona="indietro" etichetta={testo('comune.mossaPrecedente')} disabilitato={i === 0} onClick={() => avanza(-1)} />
            <PulsanteIcona icona="avanti" etichetta={testo('comune.mossaSuccessiva')} disabilitato={i === mosse.length} onClick={() => avanza(1)} />
            <p class="solo-lettori" role="status" data-testid="elo-mossa">{punto?.id === id ? dove : ''}</p>
          </div>
        </>
      )}
      {!esito ? (
        <div class="gioco-sotto">
          <div class="elo-domanda">
            <h2 class="gioco-domanda">{testo('elo.domanda')}</h2>
            <output class="elo-numero" aria-live="polite" data-testid="elo-numero">{valore ?? '—'}</output>
          </div>
          <div class="elo-cursore">
            <PulsanteIcona icona="meno" etichetta={testo('elo.meno')} disabilitato={valore === min} onClick={() => scegli(valore === null ? META : valore - passo)} />
            <span class="elo-pista">
              <input
                type="range" min={min} max={max} step={passo} value={valore ?? META} class={valore === null ? 'elo-vuoto' : ''}
                aria-label={testo('elo.cursore')} aria-valuetext={valore === null ? descrivi().nonScelto : String(valore)}
                onInput={(e) => scegli(Number(e.currentTarget.value))}
                // Un tocco dove il pallino nascosto già sta non cambia il valore: conta lo stesso come scelta.
                onClick={(e) => scegli(Number(e.currentTarget.value))}
              />
              <span class="elo-estremi" aria-hidden="true"><span>{min}</span><span>{max}</span></span>
            </span>
            <PulsanteIcona icona="piu" etichetta={testo('elo.piu')} disabilitato={valore === max} onClick={() => scegli(valore === null ? META : valore + passo)} />
          </div>
          <div class="gioco-principale">
            <Pulsante variante="primario" largo disabilitato={valore === null} onClick={() => { if (valore !== null) gioco.rispondi(valore); }} data-principale="">
              {testo('comune.conferma')}
            </Pulsante>
          </div>
        </div>
      ) : (
        <>
          {!rivedendo && (
            <div class="elo-esito" data-testid="elo-esito">
              <Timbro tipo={TIMBRI[esito.risultato]} parola={testo(esito.chiave)} grande />
              <p class="elo-era">{testo('elo.era')} <b data-testid="elo-vero">{esito.vero}</b></p>
              <div class="elo-segni" role="img" aria-label={testo('elo.confronto', { tu: esito.stima, vero: esito.vero })}>
                <span class="elo-segno-vero" style={{ left: quota(esito.vero) }} />
                <span class="elo-segno-tuo" style={{ left: quota(esito.stima) }} />
              </div>
              <p class="elo-tu">{testo('elo.tu', { n: esito.stima })}</p>
              <p class="elo-spiega" data-testid="elo-spiega">{testo(esito.spiegazione)}</p>
            </div>
          )}
          {/* La spiegazione resta anche mentre si rivede la partita. */}
          {rivedendo && <p class="elo-spiega">{testo(esito.spiegazione)}</p>}
          <div class="gioco-azioni">
            {!rivedendo && (
              <PulsanteIcona icona="statistiche" etichetta={testo('elo.rivedi')} class="elo-rivedi" onClick={() => { vai(mosse.length); setRivede(id); }} />
            )}
            <Pulsante variante="primario" onClick={() => gioco.avanti()} data-principale="">{testo('comune.avanti')}</Pulsante>
          </div>
        </>
      )}
      <p class="solo-lettori" role="status" data-testid="gioco-annuncio">{annuncio}</p>
    </>
  );
}
