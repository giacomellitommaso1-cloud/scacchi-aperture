// Primo avvio (SPEC_HUB 7, DESIGN_V3 4.26): lingua e «Sai già muovere i pezzi?», apertura, minuti al giorno, installa,
// archiviazione. «Salta» chiude tutto in un tocco; le scelte si salvano subito nel profilo. Si rifà dalle Impostazioni.
import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { cambia, impostazioni } from '../app/impostazioni';
import { installabile, installa } from '../app/installa';
import { apriStorage } from '../app/motore-completo';
import { avvioDaRifare, passiPrimoAvvio, passoSalvato, prossimoPasso, salvaPasso, type FineAvvio, type PassoId } from '../app/primo-avvio';
import { TETTO } from '../core/params';
import { readPersistState } from '../storage';
import { caricaLingua, linguaAttiva, testo, type Lingua } from '../testi';
import { Pulsante, Segmentato } from '../ui/Componenti';
import { apriStrato } from '../ui/indietro';
import { Maestro } from '../ui/maestri/Maestro';
import { mostraToast } from '../ui/toast';
import { Pigra } from './Sezione';

type Persistenza = 'verifica' | 'attiva' | 'non-attiva' | 'non-supportata' | 'rifiutata';

const salva = (scelte: Parameters<typeof cambia>[0]): void => {
  void cambia(scelte).then((riuscito) => { if (!riuscito) mostraToast(testo('imp.nonSalvato')); });
};

export function PrimoAvvio({ onFine }: { onFine: (verso?: FineAvvio) => void }) {
  // Dopo una ricarica a metà si riparte dal passo in cui si era (sessionStorage).
  const [passo, setPasso] = useState<PassoId>(() => passoSalvato());
  const [occupato, setOccupato] = useState(false);
  const [persistenza, setPersistenza] = useState<Persistenza>('verifica');
  const timerAvanti = useRef(0);
  const montato = useRef(true);
  useEffect(() => () => { montato.current = false; window.clearTimeout(timerAvanti.current); }, []);
  // Rifatto dalle Impostazioni, «Indietro» del telefono lo chiude.
  useLayoutEffect(() => (avvioDaRifare.peek() ? apriStrato(() => onFine('salta')) : undefined), []);

  const passi = passiPrimoAvvio({ installabile: installabile.value });
  const avanti = (da: PassoId) => {
    const p = prossimoPasso(passiPrimoAvvio({ installabile: installabile.value }), da);
    if (p) setPasso(p); else onFine('oggi');
  };

  // Il passo si ricorda per la ricarica. «Installa» sparito (app installata nel frattempo) si salta.
  useEffect(() => { salvaPasso(passo); }, [passo]);
  useEffect(() => { if (passo === 'installa' && !passi.includes(passo) && !occupato) avanti(passo); }, [passo, passi.length]);

  // Il fuoco va al titolo del passo, anche quando il passo arriva in un secondo momento. Subito, prima del disegno: dopo,
  // toglierebbe il fuoco a chi ha già cominciato a usare i comandi del passo.
  useLayoutEffect(() => {
    setOccupato(false);
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  }, [passo]);

  useEffect(() => {
    if (passo !== 'archivio') return;
    let vivo = true;
    void readPersistState().then((s) => { if (vivo) setPersistenza(!s.supported ? 'non-supportata' : s.granted ? 'attiva' : 'non-attiva'); });
    return () => { vivo = false; };
  }, [passo]);

  const consenti = async () => {
    try {
      const r = await (await apriStorage()).requestPersist();
      setPersistenza(!r.supported ? 'non-supportata' : r.granted ? 'attiva' : 'rifiutata');
    } catch {
      setPersistenza('rifiutata');
    }
  };

  // Dopo il primo tocco il pulsante si spegne e si passa avanti un attimo dopo: un secondo tocco non cade sul passo successivo.
  const installaApp = () => {
    if (occupato) return;
    setOccupato(true);
    void installa().finally(() => { if (montato.current) timerAvanti.current = window.setTimeout(() => avanti('installa'), 300); });
  };

  // La lingua si cambia solo se i testi arrivano: senza rete resta quella di prima, e lo si dice.
  const scegliLingua = async (lingua: Lingua) => {
    if (await caricaLingua(lingua)) salva({ lingua });
    else mostraToast(testo('stato.senzaRete'));
  };

  const numero = passi.indexOf(passo) + 1;
  const titolo = (t: string) => <h1 id="titolo-pagina" tabIndex={-1}>{t}</h1>;
  const azioni = (figli: ComponentChildren) => <div class="pa-azioni">{figli}</div>;
  const minuti = String(impostazioni.value.minuti);
  const frasePersistenza = {
    verifica: 'imp.conservaVerifica', attiva: 'imp.conservaAttiva', 'non-attiva': 'imp.conservaNo',
    rifiutata: 'imp.conservaRifiutata', 'non-supportata': 'imp.conservaMancante',
  } as const;

  return (
    <main id="contenuto" class="contenuto primo-avvio" data-passo={passo}>
      <div class="pa-colonna">
        <div class="pa-testa">
          <div class="pa-progresso">
            <span class="solo-lettori" role="status">{testo('avvio.passo', { n: numero, totale: passi.length })}</span>
            {passi.map((p) => <span key={p} class={`pa-punto${p === passo ? ' pa-punto-attivo' : ''}`} aria-hidden="true" />)}
          </div>
          <Pulsante variante="testuale" class="pa-salta" onClick={() => { window.clearTimeout(timerAvanti.current); onFine('salta'); }} data-testid="pa-salta">{testo('comune.salta')}</Pulsante>
        </div>

        {passo === 'benvenuto' && (
          <section class="pa-passo">
            <div class="pa-maestro"><Maestro chi={impostazioni.value.maestro} espressione="approva" lato={132} /></div>
            {titolo(testo('avvio.benvenuto'))}
            <Segmentato<Lingua>
              etichetta={testo('imp.lingua')} valore={linguaAttiva.value} onCambia={(l) => { void scegliLingua(l); }}
              opzioni={[{ valore: 'it', etichetta: testo('imp.italiano') }, { valore: 'en', etichetta: testo('imp.inglese') }]}
            />
            <h2 class="pa-domanda">{testo('passi.domanda')}</h2>
            {azioni(<>
              <Pulsante variante="primario" onClick={() => avanti('benvenuto')} data-testid="pa-so">{testo('passi.si')}</Pulsante>
              <Pulsante onClick={() => onFine('primi-passi')} data-testid="pa-insegnami">{testo('passi.no')}</Pulsante>
            </>)}
          </section>
        )}

        {/* Un pezzo a parte: porta con sé i repertori, che al primo disegno non servono. */}
        {passo === 'apertura' && (
          <Pigra key="apertura" titolo={testo('avvio.apertura')} carica={() => import('./avvio/Apertura').then((m) => () => <m.Apertura onAvanti={() => avanti('apertura')} />)} />
        )}

        {passo === 'tempo' && (
          <section class="pa-passo">
            {titolo(testo('imp.minuti'))}
            <Segmentato
              etichetta={testo('imp.minuti')} valore={minuti} onCambia={(v) => salva({ minuti: Number(v) as (typeof TETTO.minuti)[number] })}
              opzioni={TETTO.minuti.map((m) => ({ valore: String(m), etichetta: String(m) }))}
            />
            {azioni(<Pulsante variante="primario" onClick={() => avanti('tempo')} data-testid="pa-avanti">{testo('comune.avanti')}</Pulsante>)}
          </section>
        )}

        {passo === 'installa' && (
          <section class="pa-passo">
            {titolo(testo('avvio.installa'))}
            {azioni(<>
              <Pulsante variante="primario" inCorso={occupato} onClick={installaApp} data-testid="pa-installa">{testo('avvio.installa')}</Pulsante>
              <Pulsante variante="testuale" onClick={() => { window.clearTimeout(timerAvanti.current); avanti('installa'); }} data-testid="pa-dopo">{testo('avvio.dopo')}</Pulsante>
            </>)}
          </section>
        )}

        {passo === 'archivio' && (
          <section class="pa-passo">
            {titolo(testo('avvio.archivio'))}
            <p class="pa-dettaglio" role="status" data-testid="pa-persistenza" data-stato={persistenza}>{testo(frasePersistenza[persistenza])}</p>
            {azioni(<>
              {persistenza === 'non-attiva' && <Pulsante onClick={() => { void consenti(); }} data-testid="pa-proteggi">{testo('imp.proteggi')}</Pulsante>}
              <Pulsante variante="primario" onClick={() => onFine('oggi')} data-testid="pa-fine">{testo('comune.inizia')}</Pulsante>
              {/* Con un duello in attesa nell'indirizzo non lo si porta via. */}
              {!window.location.hash.startsWith('#/duello/') && (
                <Pulsante variante="testuale" onClick={() => onFine('da-dove-parti')} data-testid="pa-da-dove">{testo('parti.titolo')}</Pulsante>
              )}
            </>)}
          </section>
        )}
      </div>
    </main>
  );
}
