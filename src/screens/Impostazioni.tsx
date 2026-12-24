// Impostazioni (DESIGN 3.11): ogni modifica vale subito, si salva nel profilo e resta dopo una ricarica.
// Sezioni nell'ordine del design; «Analisi più forte» e «Backup» sono in file propri. Nessuna fonte nominata qui:
// stanno solo in «Crediti e licenze».
import { useEffect, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { version } from '../../package.json';
import { cambia, impostazioni, impostazioniPronte, ripristinaAvanzate, STILI } from '../app/impostazioni';
import { statoOffline } from '../app/pwa';
import type { Impostazioni as Imp } from '../app/impostazioni';
import { schedeLivello } from '../app/primo-avvio';
import type { StileScacchiera } from '../board/tipi';
import { DAILY_NEW, DAILY_REVIEWS, MAX_MOVES, TOLERANCE_CP } from '../core/params';
import type { Level } from '../core/model/types';
import { Pulsante, Scheda, SchedaLink, SchedaScelta, Segmentato, Stepper } from '../ui/Componenti';
import { Comprimibile, Interruttore } from '../ui/Controlli';
import { MossaSan } from '../ui/MossaSan';
import { useDoppioTocco } from '../ui/doppio-tocco';
import { descriviSan } from '../ui/notazione';
import { Dialogo, FoglioInferiore } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';
import { SezioneAnalisi } from './impostazioni-analisi';
import { SezioneBackup } from './impostazioni-backup';
import { Crediti } from './Crediti';
import './impostazioni.css';

const SCHEDE = schedeLivello();

/** La parte dopo il punto centrale: «Livello 2 · 1000-1399» -> «1000-1399». */
const fascia = (l: Level): string => SCHEDE.find((s) => s.livello === l)!.titolo.split(' · ')[1]!;

/** Salva e dice «Salvato» (oppure che non è riuscito: la modifica resta valida per questa visita). */
async function salva(patch: Partial<Imp>): Promise<void> {
  mostraToast((await cambia(patch)) ? 'Salvato' : 'Non sono riuscito a salvare. La modifica vale solo finché l\u2019app resta aperta.');
}

function Gruppo({ id, titolo, senzaScheda, children }: { id: string; titolo: string; senzaScheda?: boolean; children: ComponentChildren }) {
  return (
    <section class="impo-gruppo" id={`impo-${id}`} aria-labelledby={`impo-${id}-t`}>
      <h2 class="impo-titolo-sezione" id={`impo-${id}-t`}>{titolo}</h2>
      {senzaScheda ? children : <Scheda class="impo-scheda">{children}</Scheda>}
    </section>
  );
}

function Riga({ nome, children, descrizione }: { nome: string; descrizione?: string; children: ComponentChildren }) {
  return (
    <div class="impo-riga">
      <div class="impo-riga-testo">
        <span class="impo-riga-nome">{nome}</span>
        {descrizione && <span class="scheda-desc">{descrizione}</span>}
      </div>
      {children}
    </div>
  );
}

// ---- Livello e colore -------------------------------------------------------------------------

function SezioneLivello({ i }: { i: Imp }) {
  const [scelto, setScelto] = useState<Level | null>(null);
  const chiuso = useDoppioTocco(400); // chiusura del dialogo: il secondo tocco di un doppio clic va ignorato
  const [versione, setVersione] = useState(0); // rimonta i pulsanti di scelta se si annulla (la scelta nativa tornerebbe indietro a mano)
  return (
    <Gruppo id="livello" titolo="Livello e colore" senzaScheda>
      <p class="scheda-desc impo-intro">Le fasce sono rating di un sito online. I rating degli altri siti sono diversi: scegli quella che ti sembra più vicina.</p>
      <div class="elenco-schede" role="radiogroup" aria-label="Livello" key={versione}>
        {SCHEDE.map((s) => (
          <SchedaScelta
            key={s.livello}
            gruppo="impo-livello"
            titolo={s.titolo}
            descrizione={s.descrizione}
            selezionata={i.livello === s.livello}
            onSeleziona={() => {
              if (s.livello === i.livello) return;
              if (!chiuso.troppoPresto(window.event)) setScelto(s.livello);
              else setVersione((v) => v + 1); // secondo tocco di un doppio clic: ignorato, e la scelta nativa torna com'era
            }}
          />
        ))}
      </div>
      <Scheda class="impo-scheda">
        <Riga nome="Colore da studiare">
          <Segmentato
            etichetta="Colore da studiare"
            valore={i.colore}
            onCambia={(colore) => { void salva({ colore }); }}
            opzioni={[{ valore: 'w', etichetta: 'Bianco' }, { valore: 'b', etichetta: 'Nero' }, { valore: 'entrambi', etichetta: 'Entrambi' }]}
          />
        </Riga>
      </Scheda>
      <Dialogo
        aperto={scelto !== null}
        titolo="Cambiare livello?"
        frase={scelto === null ? '' : `Le nuove linee useranno la fascia ${fascia(scelto)}; i tuoi progressi restano. Se passi un repertorio alle nuove linee, le mosse che avevi cambiato vengono azzerate.`}
        etichettaConferma="Cambia livello"
        onConferma={() => { const l = scelto; chiuso.blocca(); setScelto(null); if (l !== null) { setVersione((v) => v + 1); void salva({ livello: l }); } }}
        onAnnulla={() => { chiuso.blocca(); setScelto(null); setVersione((v) => v + 1); }}
      />
    </Gruppo>
  );
}

// ---- Notazione, tema e stile ------------------------------------------------------------------

function SezioneNotazione({ i }: { i: Imp }) {
  return (
    <Gruppo id="notazione" titolo="Notazione delle mosse">
      <Segmentato
        etichetta="Notazione delle mosse"
        valore={i.notazione}
        onCambia={(notazione) => { void salva({ notazione }); }}
        opzioni={[{ valore: 'simboli', etichetta: 'Simboli' }, { valore: 'lettere', etichetta: 'Lettere' }]}
      />
      <p class="impo-esempio" data-testid="impo-esempio">
        <span class="scheda-desc">Esempio di forma: </span>
        <span class="impo-esempio-mossa" role="img" aria-label={descriviSan('Nf3')}><MossaSan san="Nf3" notazione={i.notazione} /></span>
      </p>
    </Gruppo>
  );
}

const NOMI_STILE: Record<StileScacchiera, string> = { prato: 'Prato', classico: 'Classico', contrasto: 'Alto contrasto' };

function SezioneAspetto({ i }: { i: Imp }) {
  return (
    <Gruppo id="aspetto" titolo="Aspetto">
      <Riga nome="Tema">
        <Segmentato
          etichetta="Tema"
          valore={i.tema}
          onCambia={(tema) => { void salva({ tema }); }}
          opzioni={[{ valore: 'chiaro', etichetta: 'Chiaro' }, { valore: 'scuro', etichetta: 'Scuro' }, { valore: 'automatico', etichetta: 'Automatico' }]}
        />
      </Riga>
      <div class="impo-riga impo-riga-colonna" role="radiogroup" aria-label="Stile della scacchiera">
        <span class="impo-riga-nome" aria-hidden="true">Stile della scacchiera</span>
        <div class="impo-stili">
          {STILI.map((s) => (
            <label key={s} class={`impo-stile${i.stile === s ? ' impo-stile-scelto' : ''}`}>
              <input type="radio" class="scheda-scelta-input" name="impo-stile" checked={i.stile === s} onChange={() => { void salva({ stile: s }); }} />
              <span class="miniatura" data-stile={s} aria-hidden="true"><i /><i /><i /><i /></span>
              <span class="impo-stile-nome">{NOMI_STILE[s]}</span>
            </label>
          ))}
        </div>
      </div>
      <Interruttore acceso={i.riduciAnimazioni} etichetta="Riduci animazioni" descrizione="Meno movimento sullo schermo. Se il tuo telefono lo chiede già, l'app lo rispetta." onCambia={(riduciAnimazioni) => { void salva({ riduciAnimazioni }); }} />
    </Gruppo>
  );
}

// ---- Spiegazioni, suoni, piano ----------------------------------------------------------------

function SezioneSpiegazioni({ i }: { i: Imp }) {
  return (
    <Gruppo id="spiegazioni" titolo="Spiegazioni">
      <Riga nome="Spiegazione predefinita">
        <Segmentato
          etichetta="Spiegazione predefinita"
          valore={i.spiegazione}
          onCambia={(spiegazione) => { void salva({ spiegazione }); }}
          opzioni={[{ valore: 'base', etichetta: 'Base' }, { valore: 'approfondita', etichetta: 'Approfondita' }]}
        />
      </Riga>
    </Gruppo>
  );
}

function SezioneSuoni({ i }: { i: Imp }) {
  const [vol, setVol] = useState(Math.round(i.volume * 100));
  useEffect(() => { setVol(Math.round(i.volume * 100)); }, [i.volume]);
  return (
    <Gruppo id="suoni" titolo="Suoni">
      <Interruttore acceso={i.suoni} etichetta="Suoni" onCambia={(suoni) => { void salva({ suoni }); }} />
      {i.suoni && (
        <label class="impo-volume">
          <span class="impo-riga-nome">Volume</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={vol}
            aria-valuetext={`${vol}%`}
            onInput={(e) => setVol(Number((e.currentTarget as HTMLInputElement).value))}
            onChange={(e) => { void salva({ volume: Number((e.currentTarget as HTMLInputElement).value) / 100 }); }}
          />
          <output class="impo-volume-valore">{vol}%</output>
        </label>
      )}
    </Gruppo>
  );
}

function SezionePiano({ i }: { i: Imp }) {
  return (
    <Gruppo id="piano" titolo="Piano di studio">
      <Riga nome="Posizioni nuove al giorno">
        <Stepper etichetta="Posizioni nuove al giorno" valore={i.nuoveAlGiorno} min={DAILY_NEW.min} max={DAILY_NEW.max} passo={DAILY_NEW.step} onCambia={(nuoveAlGiorno) => { void salva({ nuoveAlGiorno }); }} />
      </Riga>
      <Riga nome="Ripassi al giorno">
        <Stepper etichetta="Ripassi al giorno" valore={i.ripassiAlGiorno} min={DAILY_REVIEWS.min} max={DAILY_REVIEWS.max} passo={DAILY_REVIEWS.step} onCambia={(ripassiAlGiorno) => { void salva({ ripassiAlGiorno }); }} />
      </Riga>
      <p class="scheda-desc">È una proposta: puoi sempre fare di più o di meno.</p>
    </Gruppo>
  );
}

// ---- Avanzate (chiusa per la sessione) --------------------------------------------------------

let avanzateAperte = false;

const pedoni = (cp: number): string => `${(cp / 100).toLocaleString('it-IT')} pedoni`;

function SezioneAvanzate({ i }: { i: Imp }) {
  return (
    <section class="impo-gruppo" id="impo-avanzate" aria-label="Avanzate">
      <Comprimibile titolo="Avanzate (per esperti)" livello={2} apertaIniziale={avanzateAperte} onCambia={(a) => { avanzateAperte = a; }}>
        <div class="scheda impo-scheda">
          <p class="scheda-desc">Cambiare questi valori ricalcola le linee del tuo repertorio.</p>
          <Riga nome="Soglia di tolleranza" descrizione="Quanto può costare una mossa rispetto alla migliore.">
            <Stepper etichetta="Soglia di tolleranza" valore={i.tolleranzaCp} min={TOLERANCE_CP.min} max={TOLERANCE_CP.max} passo={TOLERANCE_CP.step} formato={pedoni} onCambia={(tolleranzaCp) => { void salva({ tolleranzaCp }); }} />
          </Riga>
          <Riga nome="Profondità massima delle linee" descrizione="Numero massimo di mosse di ogni linea.">
            <Stepper etichetta="Profondità massima delle linee" valore={i.maxMosse} min={MAX_MOVES.min} max={MAX_MOVES.max} passo={MAX_MOVES.step} formato={(v) => `${v} mosse`} onCambia={(maxMosse) => { void salva({ maxMosse }); }} />
          </Riga>
          <Pulsante variante="testuale" icona="ripristina" onClick={() => { void ripristinaAvanzate().then((ok) => mostraToast(ok ? 'Valori predefiniti ripristinati' : 'Non sono riuscito a salvare. Riprova.')); }}>Ripristina i valori predefiniti</Pulsante>
        </div>
      </Comprimibile>
    </section>
  );
}

// ---- Informazioni -----------------------------------------------------------------------------

function SezioneInformazioni() {
  const [tasti, setTasti] = useState(false);
  return (
    <Gruppo id="informazioni" titolo="Informazioni" senzaScheda>
      <div class="elenco-schede">
        <SchedaLink titolo="Crediti e licenze" href="#/impostazioni/crediti" />
        {statoOffline.value !== 'non-disponibile' && (
          <div class="scheda impo-versione">
            <span class="impo-riga-nome">Senza internet</span>
            <span role="status" data-testid="impo-offline">
              {statoOffline.value === 'pronta' ? 'Pronta: l\u2019app funziona anche senza internet.'
                : statoOffline.value === 'non-riuscita' ? 'Non riuscita. Chiudi e riapri l\u2019app con la connessione; se succede ancora, libera un po\u2019 di spazio.'
                  : 'In preparazione: tieni la connessione ancora per un momento.'}
            </span>
          </div>
        )}
        <div class="scheda impo-versione"><span class="impo-riga-nome">Versione</span><span data-testid="versione">{version}</span></div>
        <div class="solo-pc">
          <SchedaLink titolo="Scorciatoie da tastiera" onClick={() => setTasti(true)} />
        </div>
      </div>
      <FoglioInferiore aperto={tasti} titolo="Scorciatoie da tastiera" onChiudi={() => setTasti(false)}>
        <div class="impo-tasti-riquadro">
          <dl class="impo-tasti">
            <dt>G poi O, E, R, P, S</dt><dd>Vai a Oggi, Esplora, Repertorio, Puzzle, Statistiche</dd>
            <dt>B / A</dt><dd>Spiegazione Base / Approfondita</dd>
            <dt>/</dt><dd>Scrivi una mossa sulla scacchiera</dd>
            <dt>Esc</dt><dd>Chiude un pannello o un dialogo</dd>
          </dl>
        </div>
      </FoglioInferiore>
    </Gruppo>
  );
}

// ---- Pagina -----------------------------------------------------------------------------------

const INDICE: readonly [string, string][] = [
  ['livello', 'Livello e colore'], ['notazione', 'Notazione'], ['aspetto', 'Aspetto'], ['spiegazioni', 'Spiegazioni'], ['suoni', 'Suoni'],
  ['piano', 'Piano di studio'], ['backup', 'Backup'], ['analisi', 'Analisi più forte'], ['avanzate', 'Avanzate'], ['informazioni', 'Informazioni'],
];

/** La parte dopo `#/impostazioni/`: vuota nell'elenco, `crediti` nella pagina dei crediti. */
function sottoPagina(): string {
  return window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[1]?.toLowerCase() ?? '';
}

export function Impostazioni() {
  const [sotto, setSotto] = useState(sottoPagina);
  const primaVolta = useRef(true);
  useEffect(() => {
    const aggiorna = () => setSotto(sottoPagina());
    window.addEventListener('hashchange', aggiorna);
    return () => window.removeEventListener('hashchange', aggiorna);
  }, []);
  useEffect(() => {
    document.title = `${sotto === 'crediti' ? 'Crediti e licenze' : 'Impostazioni'} · Scacchi Aperture`;
    if (primaVolta.current) {
      primaVolta.current = false;
      // Il titolo segnaposto della pagina in caricamento è stato sostituito: se il fuoco era lì, passa al titolo vero.
      if (document.activeElement === document.body || document.activeElement === null) document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
      return;
    }
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [sotto]);

  const i = impostazioni.value;
  void impostazioniPronte.value; // si ridisegna quando il profilo è stato letto
  if (sotto === 'crediti') return <Crediti />;
  const vai = (id: string) => {
    const el = document.getElementById(`impo-${id}-t`) ?? document.getElementById(`impo-${id}`);
    el?.scrollIntoView?.({ block: 'start' });
  };
  return (
    <>
      <h1 id="titolo-pagina" tabIndex={-1}>Impostazioni</h1>
      <div class="impo">
        <nav class="impo-indice" aria-label="Sezioni delle impostazioni">
          <ul>{INDICE.map(([id, nome]) => <li key={id}><button type="button" class="impo-indice-voce" onClick={() => vai(id)}>{nome}</button></li>)}</ul>
        </nav>
        <div class="impo-colonna">
          <SezioneLivello i={i} />
          <SezioneNotazione i={i} />
          <SezioneAspetto i={i} />
          <SezioneSpiegazioni i={i} />
          <SezioneSuoni i={i} />
          <SezionePiano i={i} />
          <SezioneBackup />
          <SezioneAnalisi />
          <SezioneAvanzate i={i} />
          <SezioneInformazioni />
        </div>
      </div>
    </>
  );
}

export default Impostazioni;
