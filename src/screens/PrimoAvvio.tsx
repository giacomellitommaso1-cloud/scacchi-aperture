// Primo avvio (DESIGN 3.1): benvenuto, livello, colore, «Analisi più forte», installa, archiviazione persistente.
// «Più tardi» c'è sempre; le scelte si salvano subito nel profilo. Nessuna fonte nominata: solo le fasce di rating.
import { useEffect, useRef, useState } from 'preact/hooks';
import { gestoreMotoreCompleto, apriStorage } from '../app/motore-completo';
import { installabile, installa } from '../app/installa';
import {
  TETTO_MOTORE_MS, attendiConTetto, codaScritture, passiPrimoAvvio, passoSalvato, prossimoPasso, propostaMotore, salvaPasso, salvaScelte, schedeLivello,
} from '../app/primo-avvio';
import type { PassoId, SceltaColore } from '../app/primo-avvio';
import { formattaMb } from '../engine';
import type { StatoMotoreCompleto } from '../engine';
import { readPersistState } from '../storage';
import type { Level } from '../core/model/types';
import { Pulsante, SchedaScelta } from '../ui/Componenti';
import { Illustrazione } from '../ui/Illustrazione';
import { Marchio } from '../ui/Marchio';
import { mostraToast } from '../ui/toast';

const SCHEDE = schedeLivello();

/** Rete a consumo, se il browser lo dichiara. */
function reteAConsumo(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; type?: string } }).connection;
  return !!c && (c.saveData === true || c.type === 'cellular');
}

type Persistenza = 'verifica' | 'attiva' | 'non-attiva' | 'non-supportata' | 'rifiutata';

export function PrimoAvvio({ onFine }: { onFine: () => void }) {
  // Dopo una ricarica a metà si riparte dal passo in cui si era (sessionStorage).
  const [passo, setPasso] = useState<PassoId>(() => passoSalvato());
  const [livello, setLivello] = useState<Level | undefined>();
  const [colore, setColore] = useState<SceltaColore | undefined>();
  const [motore, setMotore] = useState<StatoMotoreCompleto | null>(null);
  const [propostoMotore, setPropostoMotore] = useState(false);
  const [deciso, setDeciso] = useState(false);
  const [inAttesa, setInAttesa] = useState(false);
  const [occupato, setOccupato] = useState(false);
  const [persistenza, setPersistenza] = useState<Persistenza>('verifica');
  const titolo = useRef<HTMLHeadingElement>(null);
  const propostoRef = useRef(false);
  const decisione = useRef<Promise<void>>(Promise.resolve());
  const accoda = useRef(codaScritture());
  const timerAvanti = useRef(0);
  const montato = useRef(true);

  // Il passo del motore si decide una volta sola, all'inizio: se durante il download lo stato cambia, il passo non sparisce.
  // La risposta ha un tetto di 2 s: oltre, si prosegue senza il passo. «Continua» di «Colore» aspetta la decisione.
  useEffect(() => {
    let vivo = true;
    const fine = (proponi: boolean, s: StatoMotoreCompleto | null) => {
      if (!vivo) return;
      propostoRef.current = proponi;
      if (s) setMotore(s);
      setPropostoMotore(proponi);
      setDeciso(true);
    };
    if (navigator.onLine === false) { // offline non si può scaricare: il passo non si propone
      fine(false, null);
    } else {
      decisione.current = attendiConTetto(gestoreMotoreCompleto().stato(), TETTO_MOTORE_MS).then((s) => fine(!!s && propostaMotore(s), s ?? null));
    }
    return () => { vivo = false; montato.current = false; window.clearTimeout(timerAvanti.current); };
  }, []);

  // Dopo una ricarica a metà si ritrovano anche le scelte già fatte (sono nel profilo).
  useEffect(() => {
    if (passoSalvato() === 'benvenuto') return;
    let vivo = true;
    apriStorage().then((st) => st.profile.get()).then((p) => {
      if (!vivo || !p) return;
      setLivello((x) => x ?? p.level);
      setColore((x) => x ?? p.color);
    }).catch(() => undefined);
    return () => { vivo = false; };
  }, []);

  const passi = passiPrimoAvvio({ motore: propostoMotore, installabile: installabile.value });
  const vaiAl = (da: PassoId) => {
    const p = prossimoPasso(passiPrimoAvvio({ motore: propostoRef.current, installabile: installabile.value }), da);
    if (p) setPasso(p); else onFine();
  };
  const avanti = () => vaiAl(passo);
  /** Da «Colore»: se la decisione sul motore non è ancora arrivata si aspetta (al massimo 2 s). */
  const avantiDopoDecisione = () => {
    if (inAttesa) return;
    const da = passo;
    if (deciso) { vaiAl(da); return; }
    setInAttesa(true);
    void decisione.current.then(() => { setInAttesa(false); vaiAl(da); });
  };

  // Il passo si ricorda per la ricarica. Un passo che non c'è più (motore già in corso, invito a installare sparito) si salta.
  useEffect(() => { salvaPasso(passo); }, [passo]);
  useEffect(() => {
    if (deciso && (passo === 'motore' || passo === 'installa') && !passi.includes(passo)) vaiAl(passo);
  }, [deciso, passo, passi.length]);

  // Il focus va al titolo del passo (al pulsante principale nel passo del motore, DESIGN 3.1).
  useEffect(() => {
    setOccupato(false);
    const el = passo === 'motore' ? document.querySelector<HTMLElement>('.pa-passo .pulsante-primario') : titolo.current;
    el?.focus({ preventScroll: true });
  }, [passo]);

  useEffect(() => {
    if (passo !== 'persistenza') return;
    let vivo = true;
    void readPersistState().then((s) => { if (vivo) setPersistenza(!s.supported ? 'non-supportata' : s.granted ? 'attiva' : 'non-attiva'); });
    return () => { vivo = false; };
  }, [passo]);

  // Livello e colore si salvano subito, appena scelti (una scrittura alla volta).
  const salva = (scelte: { livello?: Level; colore?: SceltaColore }) => {
    void accoda.current(async () => salvaScelte(await apriStorage(), scelte))
      .catch(() => mostraToast('Non sono riuscito a salvare la scelta. Potrai rifarla in Impostazioni.'));
  };

  const consenti = async () => {
    try {
      const r = await (await apriStorage()).requestPersist();
      setPersistenza(!r.supported ? 'non-supportata' : r.granted ? 'attiva' : 'rifiutata');
    } catch {
      setPersistenza('rifiutata');
    }
  };

  // Dopo il primo tocco il pulsante si spegne e si passa avanti un attimo dopo: un secondo tocco non cade sul passo successivo.
  const scarica = () => {
    if (occupato) return;
    setOccupato(true);
    void gestoreMotoreCompleto().avvia();
    timerAvanti.current = window.setTimeout(avanti, 300);
  };
  const installaApp = () => {
    if (occupato) return;
    setOccupato(true);
    void installa().finally(() => { if (montato.current) timerAvanti.current = window.setTimeout(avanti, 300); });
  };

  const numero = passi.indexOf(passo) + 1;
  // Funzioni (non componenti): così il titolo non si ricrea a ogni disegno e il focus resta dove deve.
  const intestazione = (testo: string) => <h1 id="titolo-pagina" tabIndex={-1} ref={titolo}>{testo}</h1>;
  const piuTardi = (onClick: () => void = avanti, testo = 'Più tardi') => (
    <Pulsante variante="testuale" class="pa-piu-tardi" onClick={() => { window.clearTimeout(timerAvanti.current); onClick(); }}>{testo}</Pulsante>
  );

  return (
    <main id="contenuto" class="contenuto primo-avvio" data-passo={passo}>
      <div class="pa-colonna">
        <div class={`pa-progresso${deciso ? '' : ' pa-progresso-attesa'}`} role="status" aria-live="polite">
          <span class="solo-lettori">{deciso ? `Passo ${numero} di ${passi.length}` : ''}</span>
          {passi.map((p) => <span key={p} class={`pa-punto${p === passo ? ' pa-punto-attivo' : ''}`} aria-hidden="true" />)}
        </div>

        {passo === 'benvenuto' && (
          <section class="pa-passo">
            <div class="pa-marchio"><Marchio dimensione={64} /></div>
            {intestazione('Scacchi Aperture')}
            <p class="pa-testo">Impara le aperture degli scacchi una mossa alla volta, con una spiegazione per ogni scelta.</p>
            <div class="pa-azioni">
              <Pulsante variante="primario" onClick={avanti}>Inizia</Pulsante>
              {piuTardi(onFine, 'Salta')}
            </div>
          </section>
        )}

        {passo === 'livello' && (
          <section class="pa-passo">
            {intestazione('Come giochi oggi?')}
            <p class="pa-testo">Le fasce sono rating di un sito online. I rating degli altri siti sono diversi: scegli quella che ti sembra più vicina.</p>
            <div class="elenco-schede" role="radiogroup" aria-label="Livello">
              {SCHEDE.map((s) => (
                <SchedaScelta
                  key={s.livello}
                  gruppo="livello"
                  titolo={s.titolo}
                  descrizione={s.descrizione}
                  selezionata={livello === s.livello}
                  onSeleziona={() => { setLivello(s.livello); salva({ livello: s.livello }); }}
                />
              ))}
            </div>
            <p class="pa-nota">Potrai cambiarlo quando vuoi in Impostazioni.</p>
            <div class="pa-azioni">
              {livello === undefined && <p class="pa-motivo" id="pa-motivo-livello">Scegli un livello</p>}
              <Pulsante
                variante="primario"
                disabilitato={livello === undefined}
                idMotivo="pa-motivo-livello"
                onClick={avanti}
              >Continua</Pulsante>
              {piuTardi()}
            </div>
          </section>
        )}

        {passo === 'colore' && (
          <section class="pa-passo">
            {intestazione('Quale colore vuoi studiare per primo?')}
            <div class="elenco-schede" role="radiogroup" aria-label="Colore">
              {([['w', 'Bianco'], ['b', 'Nero'], ['entrambi', 'Entrambi']] as const).map(([v, nome]) => (
                <SchedaScelta
                  key={v}
                  gruppo="colore"
                  titolo={nome}
                  selezionata={colore === v}
                  onSeleziona={() => { setColore(v); salva({ colore: v }); }}
                />
              ))}
            </div>
            <div class="pa-azioni">
              {colore === undefined && <p class="pa-motivo" id="pa-motivo-colore">Scegli un colore</p>}
              <Pulsante
                variante="primario"
                disabilitato={colore === undefined}
                inCorso={inAttesa}
                idMotivo="pa-motivo-colore"
                onClick={avantiDopoDecisione}
              >{inAttesa ? 'Un momento\u2026' : 'Continua'}</Pulsante>
              {piuTardi(avantiDopoDecisione)}
            </div>
          </section>
        )}

        {passo === 'motore' && (
          <section class="pa-passo">
            <Illustrazione nome="grafico" />
            {intestazione('Analisi più forte')}
            <p class="pa-testo">Per consigli più precisi, scarica il motore completo sul tuo dispositivo. Poi funziona anche senza internet.</p>
            <p class="pa-dettaglio" data-testid="pa-dettaglio-motore">
              {motore && motore.byteTotali > 0 ? `Circa ${formattaMb(motore.byteTotali)} MB. ` : ''}
              {reteAConsumo() ? 'Stai usando i dati del telefono: meglio aspettare il Wi-Fi.' : 'Meglio con il Wi-Fi.'}
            </p>
            <p class="pa-nota">Puoi continuare a usare l'app mentre si scarica.</p>
            <div class="pa-azioni">
              <Pulsante variante="primario" inCorso={occupato} onClick={scarica} data-testid="pa-scarica">Scarica il motore completo</Pulsante>
              {piuTardi()}
            </div>
          </section>
        )}

        {passo === 'installa' && (
          <section class="pa-passo">
            <Illustrazione nome="installa" />
            {intestazione('Installa l\'app')}
            <p class="pa-testo">Aggiungi l'app alla schermata Home per usarla offline.</p>
            <div class="pa-azioni">
              <Pulsante variante="primario" inCorso={occupato} onClick={installaApp}>Installa</Pulsante>
              {piuTardi()}
            </div>
          </section>
        )}

        {passo === 'persistenza' && (
          <section class="pa-passo">
            {intestazione('Conserva i tuoi progressi')}
            <p class="pa-testo">Evita che il browser cancelli i tuoi progressi se manca spazio.</p>
            <p class="pa-dettaglio" role="status" data-testid="pa-persistenza">
              {persistenza === 'verifica' && 'Controllo lo stato\u2026'}
              {persistenza === 'attiva' && 'Fatto: il browser conserverà i tuoi progressi.'}
              {persistenza === 'non-attiva' && 'Non ancora attivo.'}
              {persistenza === 'rifiutata' && 'Il browser non ha accettato. Potrai riprovare in Impostazioni.'}
              {persistenza === 'non-supportata' && 'Questo browser non offre questa opzione.'}
            </p>
            <div class="pa-azioni">
              {persistenza === 'non-attiva' ? (
                <>
                  <Pulsante variante="primario" onClick={() => { void consenti(); }}>Proteggi i progressi</Pulsante>
                  {piuTardi(onFine)}
                </>
              ) : (
                <Pulsante variante="primario" disabilitato={persistenza === 'verifica'} onClick={onFine}>Vai a Oggi</Pulsante>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
