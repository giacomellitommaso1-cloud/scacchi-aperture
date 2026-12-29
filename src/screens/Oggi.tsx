// Oggi (DESIGN 3.2, V1-044): che cosa fare adesso, senza pressione. Il titolo «Oggi» è di `Sezione`.
import { useState } from 'preact/hooks';
import { cambia, impostazioni, impostazioniPronte, promemoriaBackup } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { DAILY_NEW, DAILY_REVIEWS } from '../core/params';
import { minutiPiano } from '../core/srs';
import { dati } from '../data';
import { Pulsante, Scheda, SchedaLink, StatoCaricamento, StatoErrore, Stepper } from '../ui/Componenti';
import { Casella } from '../ui/Controlli';
import { Icona } from '../ui/Icona';
import { FoglioInferiore } from '../ui/Sovrapposti';
import { StatoVuoto } from '../ui/StatoVuoto';
import { hashAllenamento } from './allenamento-dati';
import { caricaOggi, minutiScelti, modoScelto, oggiLocale, stimaPersonale, type DatiOggi, type Selezione } from './progressi-dati';
import { useDati } from './usa-dati';
import './progressi.css';

/** «Più tardi» sul promemoria: fino a domani. */
const CHIAVE_DOPO = 'scacchi-aperture:backup-dopo';
const leggiDopo = (): string => { try { return localStorage.getItem(CHIAVE_DOPO) ?? ''; } catch { return ''; } };

export function Oggi() {
  const i = impostazioni.value;
  const pronte = impostazioniPronte.value;
  const { esito, riprova } = useDati<DatiOggi | null>(
    async () => (pronte ? caricaOggi(await apriStorage(), dati(), impostazioni.value) : null),
    [pronte, i.nuoveAlGiorno, i.ripassiAlGiorno, i.minuti],
  );
  const [dopo, setDopo] = useState(leggiDopo);
  const [foglio, setFoglio] = useState(false);

  if (esito.stato === 'errore') return <StatoErrore frase={esito.testo} onRiprova={riprova} tornaA={null} />;
  if (esito.stato === 'carico' || !esito.dati) return <StatoCaricamento etichetta="Preparo il piano di oggi" />;
  const d = esito.dati;

  if (d.stato !== 'pronto') {
    return (
      <div class="oggi" data-testid="oggi-vuoto">
        <p class="pro-saluto">Ciao!</p>
        <section class="scheda pro-centro" aria-labelledby="oggi-vuoto-t">
          <h2 id="oggi-vuoto-t">{d.stato === 'senza-repertorio' ? 'Costruisci il tuo repertorio' : 'Le linee di questo repertorio non ci sono più'}</h2>
          <StatoVuoto
            illustrazione="scacchiera"
            frase={d.stato === 'senza-repertorio'
              ? 'Scegli le aperture che vuoi giocare: qui troverai che cosa studiare ogni giorno.'
              : 'Scegline un altro: i tuoi progressi restano salvati.'}
            azione={<a class="pulsante pulsante-primario" href="#/repertorio">Scegli un repertorio</a>}
          />
        </section>
        <Altro />
      </div>
    );
  }

  const chiudiBackup = () => {
    const g = oggiLocale();
    try { localStorage.setItem(CHIAVE_DOPO, g); } catch { /* vale solo per questa visita */ }
    setDopo(g);
    document.getElementById('titolo-pagina')?.focus({ preventScroll: true });
  };

  return (
    <div class="oggi oggi-pieno">
      <p class="pro-saluto">Ciao!</p>
      {d.avviso && <p class="pro-nota" role="status" data-testid="oggi-avviso">{d.avviso}</p>}
      <div class="oggi-piano">
        {d.ripassi + d.nuove > 0 ? <Piano d={d} onCambia={() => setFoglio(true)} /> : <Finito d={d} onCambia={() => setFoglio(true)} />}
        {/* Fuori dalle due schede: azzerando il piano il foglio resta aperto. */}
        <CambiaPiano aperto={foglio} onChiudi={() => setFoglio(false)} />
      </div>
      <div class="oggi-lato">
        {d.statistiche && <Progressi d={d} />}
        {d.backup && promemoriaBackup.value && dopo !== oggiLocale() && (
          <Scheda titolo="Metti al sicuro i progressi" livello={2}>
            <div data-testid="oggi-backup" class="pro-colonna">
              <p>{d.maiSalvato ? 'Non hai ancora salvato una copia dei tuoi progressi.' : 'È da almeno una settimana che non salvi una copia dei tuoi progressi.'}</p>
              <div class="pro-azioni">
                <Pulsante href="#/impostazioni">Vai al backup</Pulsante>
                <Pulsante variante="testuale" onClick={chiudiBackup}>Più tardi</Pulsante>
              </div>
            </div>
          </Scheda>
        )}
        <Altro />
      </div>
    </div>
  );
}

function Altro() {
  return (
    <ul class="pro-piccole">
      <li><SchedaLink titolo="Puzzle" icona="puzzle" href="#/puzzle" /></li>
      <li><SchedaLink titolo="Corso" icona="corso" href="#/corso" /></li>
    </ul>
  );
}

function Piano({ d, onCambia }: { d: DatiOggi; onCambia: () => void }) {
  const [sel, setSel] = useState<Selezione>({ ripassi: true, nuove: true });
  const modo = modoScelto(d, sel);
  const scelti = { ripassi: sel.ripassi && d.ripassi > 0, nuove: sel.nuove && d.nuove > 0 };
  const parte = (quale: keyof Selezione, testo: string, n: number) => (
    <Casella selezionata={scelti[quale]} disabilitata={n === 0} onCambia={(v: boolean) => setSel({ ...sel, [quale]: v })}>
      <span class="pro-riga">
        <span>{testo}: <strong>{n}</strong></span>
        {n > 0 && <span class="pro-nota">circa {minutiPiano(d.ripassi, d.nuove, d.tempi)[quale]} min</span>}
      </span>
    </Casella>
  );
  return (
    <section class="scheda pro-colonna" aria-labelledby="oggi-piano-t" data-testid="oggi-piano">
      <h2 id="oggi-piano-t">Piano di oggi</h2>
      <p data-testid="oggi-sintesi">
        {d.ripassi} ripassi · {d.nuove} posizioni nuove · circa {minutiScelti(d, scelti)} min
      </p>
      {parte('ripassi', 'Ripassi in scadenza', d.ripassi)}
      {parte('nuove', 'Posizioni nuove', d.nuove)}
      {(scelti.ripassi || scelti.nuove) && (
        <p class="pro-nota" data-testid="oggi-fuori">
          Una possibile mossa dell’avversario fuori repertorio: circa {minutiPiano(d.ripassi, d.nuove, d.tempi).fuori} min
        </p>
      )}
      <p class="pro-nota" data-testid="oggi-stima">
        {stimaPersonale(d.tempi) ? 'I minuti sono stimati sui tuoi tempi.' : 'I minuti sono una stima indicativa: si adatta ai tuoi tempi mentre ti alleni.'}
      </p>
      {d.altriRipassi > 0 && (
        <p data-testid="oggi-tetto">Hai {d.ripassi + d.altriRipassi} ripassi. Oggi ne propongo {d.ripassi}; gli altri restano in coda.</p>
      )}
      {modo
        ? (
          <Pulsante variante="primario" href={hashAllenamento({ modo })}>
            {modo === 'piano' ? 'Inizia il piano' : modo === 'ripassa' ? 'Inizia i ripassi' : 'Inizia le nuove'}
          </Pulsante>
        )
        : (
          <>
            <Pulsante variante="primario" disabilitato idMotivo="oggi-motivo">Inizia il piano</Pulsante>
            <p id="oggi-motivo" class="pro-nota">Scegli almeno una delle due parti.</p>
          </>
        )}
      <p class="pro-nota">È una proposta: in allenamento puoi fermarti quando vuoi.</p>
      <Pulsante variante="testuale" onClick={onCambia}>Cambia piano</Pulsante>
    </section>
  );
}

function CambiaPiano({ aperto, onChiudi }: { aperto: boolean; onChiudi: () => void }) {
  const i = impostazioni.value;
  return (
    <FoglioInferiore aperto={aperto} titolo="Cambia piano" onChiudi={onChiudi}>
      <div class="pro-colonna">
        <p id="oggi-nuove-t">Posizioni nuove al giorno</p>
        <Stepper etichetta="Posizioni nuove al giorno" valore={i.nuoveAlGiorno} min={DAILY_NEW.min} max={DAILY_NEW.max} passo={DAILY_NEW.step} onCambia={(nuoveAlGiorno) => { void cambia({ nuoveAlGiorno }); }} />
        <p>Ripassi al giorno</p>
        <Stepper etichetta="Ripassi al giorno" valore={i.ripassiAlGiorno} min={DAILY_REVIEWS.min} max={DAILY_REVIEWS.max} passo={DAILY_REVIEWS.step} onCambia={(ripassiAlGiorno) => { void cambia({ ripassiAlGiorno }); }} />
        <p class="pro-nota">È una proposta: puoi sempre fare di più o di meno.</p>
        <Pulsante variante="primario" onClick={onChiudi}>Fatto</Pulsante>
      </div>
    </FoglioInferiore>
  );
}

function Finito({ d, onCambia }: { d: DatiOggi; onCambia: () => void }) {
  const altro = d.altriRipassi + d.altreNuove > 0;
  return (
    <section class="scheda pro-colonna" aria-labelledby="oggi-fine-t" data-testid="oggi-finito">
      <h2 id="oggi-fine-t" class="pro-fine">
        {d.fattoOggi && <Icona nome="spunta" dimensione={24} />}
        {d.fattoOggi ? 'Hai finito per oggi' : 'Oggi non c’è niente in programma'}
      </h2>
      {d.prossimo && <p data-testid="oggi-prossimo">Prossimo ripasso: {d.prossimo}.</p>}
      {d.altreNuove > 0
        ? <Pulsante variante="primario" href={hashAllenamento({ modo: 'impara', ancora: true })}>Impara nuove linee</Pulsante>
        : <p class="pro-nota">Non ci sono altre posizioni nuove nel tuo repertorio.</p>}
      {altro && <Pulsante href={hashAllenamento({ modo: 'piano', ancora: true })}>Ancora 5 minuti</Pulsante>}
      <Pulsante variante="testuale" onClick={onCambia}>Cambia piano</Pulsante>
    </section>
  );
}

function Progressi({ d }: { d: DatiOggi }) {
  const s = d.statistiche!;
  const quota = s.lineeTotali > 0 ? s.lineeImparate / s.lineeTotali : 0;
  return (
    <Scheda titolo="Progressi" livello={2}>
      <div class="pro-progressi" data-testid="oggi-progressi">
        <svg class="pro-anello" viewBox="0 0 36 36" width="64" height="64" aria-hidden="true">
          <circle cx="18" cy="18" r="15.9" class="pro-anello-fondo" />
          {quota > 0 && <circle cx="18" cy="18" r="15.9" class="pro-anello-pieno" stroke-dasharray={`${quota * 100} 100`} transform="rotate(-90 18 18)" />}
        </svg>
        <p><strong>{s.lineeImparate}</strong> di {s.lineeTotali} linee imparate</p>
      </div>
      <Pulsante variante="testuale" href="#/statistiche">Vedi le statistiche</Pulsante>
    </Scheda>
  );
}
