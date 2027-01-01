// Impostazioni (DESIGN_V3 4.5): un elenco di voci con il valore a destra; ogni modifica vale subito e si salva nel profilo.
// Colori, tema, maestro e notazione stanno in Personalizza > Aspetto. «Backup», «Analisi più forte» (dentro «Avanzate») e
// «Crediti» hanno la loro pagina. Nessuna fonte nominata qui: stanno solo in «Crediti e licenze».
import { useEffect, useState } from 'preact/hooks';
import { version } from '../../package.json';
import { impostazioni, impostazioniPronte, ripristinaAvanzate } from '../app/impostazioni';
import type { Impostazioni as Imp } from '../app/impostazioni';
import { rifaiPrimoAvvio } from '../app/primo-avvio';
import { statoOffline } from '../app/pwa';
import { tornaA } from '../app/router';
import { DAILY_NEW, DAILY_REVIEWS, MAX_MOVES, TETTO, TOLERANCE_CP } from '../core/params';
import { caricaLingua, linguaAttiva, testo } from '../testi';
import { Pulsante, Segmentato, StatoCaricamento, Stepper } from '../ui/Componenti';
import { FoglioInferiore } from '../ui/Sovrapposti';
import { Barra } from '../ui/Titoli';
import { mostraToast } from '../ui/toast';
import { Crediti } from './Crediti';
import { SezioneAnalisi } from './impostazioni-analisi';
import { SezioneBackup } from './impostazioni-backup';
import { NonSalvato, useSalva, useSotto, VoceApribile, VoceLink, Voci, VoceSiNo } from './personalizza/Voci';
import './impostazioni.css';

type Salva = (patch: Partial<Imp>) => void;

function Lingua({ i, salva }: { i: Imp; salva: Salva }) {
  // Prima si controlla che i testi ci siano: senza rete resta la lingua di prima, e lo si dice.
  const scegli = async (lingua: Imp['lingua']) => {
    if (await caricaLingua(lingua)) salva({ lingua });
    else mostraToast(testo('stato.senzaRete'));
  };
  const nomi = { it: testo('imp.italiano'), en: testo('imp.inglese') };
  return (
    <VoceApribile nome={testo('imp.lingua')} valore={nomi[i.lingua]}>
      <Segmentato
        etichetta={testo('imp.lingua')} valore={i.lingua} onCambia={(l) => { void scegli(l); }}
        opzioni={[{ valore: 'it', etichetta: nomi.it }, { valore: 'en', etichetta: nomi.en }]}
      />
    </VoceApribile>
  );
}

function Piano({ i, salva }: { i: Imp; salva: Salva }) {
  return (
    <VoceApribile nome={testo('imp.minuti')} valore={String(i.minuti)}>
      <Segmentato
        etichetta={testo('imp.minuti')} valore={String(i.minuti)} onCambia={(v) => salva({ minuti: Number(v) as Imp['minuti'] })}
        opzioni={TETTO.minuti.map((m) => ({ valore: String(m), etichetta: String(m) }))}
      />
      <div class="impo-riga">
        <span class="impo-riga-nome">{testo('imp.nuove')}</span>
        <Stepper etichetta={testo('imp.nuove')} valore={i.nuoveAlGiorno} min={DAILY_NEW.min} max={DAILY_NEW.max} passo={DAILY_NEW.step} onCambia={(nuoveAlGiorno) => salva({ nuoveAlGiorno })} />
      </div>
      <div class="impo-riga">
        <span class="impo-riga-nome">{testo('imp.ripassiGiorno')}</span>
        <Stepper etichetta={testo('imp.ripassiGiorno')} valore={i.ripassiAlGiorno} min={DAILY_REVIEWS.min} max={DAILY_REVIEWS.max} passo={DAILY_REVIEWS.step} onCambia={(ripassiAlGiorno) => salva({ ripassiAlGiorno })} />
      </div>
      <p class="scheda-desc">{testo('imp.proposta')}</p>
    </VoceApribile>
  );
}

function Suoni({ i, salva }: { i: Imp; salva: Salva }) {
  const [vol, setVol] = useState(Math.round(i.volume * 100));
  useEffect(() => { setVol(Math.round(i.volume * 100)); }, [i.volume]);
  return (
    <li>
      <VoceSiNo nome={testo('imp.suoni')} acceso={i.suoni} onCambia={(suoni) => salva({ suoni })} />
      {i.suoni && (
        <label class="impo-volume">
          <span class="scheda-desc">{testo('imp.volume')}</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={vol}
            aria-valuetext={`${vol}%`}
            onInput={(e) => setVol(Number((e.currentTarget as HTMLInputElement).value))}
            onChange={(e) => salva({ volume: Number((e.currentTarget as HTMLInputElement).value) / 100 })}
          />
          <output class="impo-volume-valore">{vol}%</output>
        </label>
      )}
    </li>
  );
}

const pedoni = (cp: number): string => testo('imp.pedoni', { n: (cp / 100).toLocaleString(linguaAttiva.value === 'it' ? 'it-IT' : 'en-GB') });

function Avanzate({ i, salva }: { i: Imp; salva: Salva }) {
  return (
    <VoceApribile nome={testo('imp.avanzate')}>
      <p class="scheda-desc">{testo('imp.avanzateDesc')}</p>
      <div class="impo-riga">
        <div class="impo-riga-testo">
          <span class="impo-riga-nome">{testo('imp.tolleranza')}</span>
          <span class="scheda-desc">{testo('imp.tolleranzaDesc')}</span>
        </div>
        <Stepper etichetta={testo('imp.tolleranza')} valore={i.tolleranzaCp} min={TOLERANCE_CP.min} max={TOLERANCE_CP.max} passo={TOLERANCE_CP.step} formato={pedoni} onCambia={(tolleranzaCp) => salva({ tolleranzaCp })} />
      </div>
      <div class="impo-riga">
        <div class="impo-riga-testo">
          <span class="impo-riga-nome">{testo('imp.profondita')}</span>
          <span class="scheda-desc">{testo('imp.profonditaDesc')}</span>
        </div>
        <Stepper etichetta={testo('imp.profondita')} valore={i.maxMosse} min={MAX_MOVES.min} max={MAX_MOVES.max} passo={MAX_MOVES.step} formato={(n) => testo('imp.mosse', { n })} onCambia={(maxMosse) => salva({ maxMosse })} />
      </div>
      <Pulsante variante="testuale" icona="ripristina" onClick={() => { void ripristinaAvanzate().then((ok) => mostraToast(testo(ok ? 'imp.ripristinati' : 'imp.riprovaSalva'))); }}>{testo('imp.predefiniti')}</Pulsante>
      <Voci>
        <VoceLink nome={testo('imp.analisi')} href="#/impostazioni/analisi" />
        <li><button type="button" class="voce" onClick={rifaiPrimoAvvio}><span class="voce-nome">{testo('imp.primoAvvio')}</span></button></li>
      </Voci>
    </VoceApribile>
  );
}

/** Il foglio sta fuori dalla voce (che il CSS mostra solo su PC): stringendo la finestra non sparisce da aperto. */
function Scorciatoie({ aperto, onChiudi }: { aperto: boolean; onChiudi: () => void }) {
  return (
    <FoglioInferiore aperto={aperto} titolo={testo('imp.scorciatoieTitolo')} onChiudi={onChiudi}>
      <div class="impo-tasti-riquadro">
        <dl class="impo-tasti">
          <dt>{testo('imp.tastiSezioni')}</dt><dd>{testo('imp.tastiSezioniDesc')}</dd>
          <dt>B / A</dt><dd>{testo('imp.tastiSpiegazione')}</dd>
          <dt>/</dt><dd>{testo('imp.tastiMossa')}</dd>
          <dt>Esc</dt><dd>{testo('imp.tastiChiudi')}</dd>
        </dl>
      </div>
    </FoglioInferiore>
  );
}

/** Stato del funzionamento senza internet (si scrive solo se non è ancora pronto) e versione. */
function Piede() {
  const stato = statoOffline.value;
  return (
    <div class="impo-piede">
      {stato !== 'non-disponibile' && (
        // Quando è tutto a posto la frase resta solo per chi usa il lettore di schermo.
        <p class={stato === 'pronta' ? 'solo-lettori' : undefined} role="status" data-testid="impo-offline">
          {testo(stato === 'pronta' ? 'imp.senzaInternetPronta' : stato === 'non-riuscita' ? 'imp.senzaInternetErrore' : 'imp.senzaInternetAttesa')}
        </p>
      )}
      <p>{testo('imp.versione')} <span data-testid="versione">{version}</span></p>
    </div>
  );
}

function Pagina({ titolo, indietro, children }: { titolo: string; indietro: 'personalizza' | 'impostazioni'; children: preact.ComponentChildren }) {
  return (
    <div class="impo">
      <Barra titolo={titolo} href={`#/${indietro}`} onIndietro={(e) => tornaA(e, indietro)} />
      {children}
    </div>
  );
}

export function Impostazioni() {
  const sotto = useSotto();
  const { fallito, salva } = useSalva(true);
  const i = impostazioni.value;
  const pronte = impostazioniPronte.value;
  const [tasti, setTasti] = useState(false);

  const titolo = testo(sotto === 'crediti' ? 'crediti.titolo' : sotto === 'backup' ? 'imp.backup' : sotto === 'analisi' ? 'imp.analisi' : 'imp.titolo');
  useEffect(() => { document.title = `${titolo} · Scacchi Aperture`; }, [titolo]);

  if (sotto === 'crediti') return <Crediti />;
  if (sotto === 'backup') return <Pagina titolo={titolo} indietro="impostazioni"><SezioneBackup /></Pagina>;
  if (sotto === 'analisi') return <Pagina titolo={titolo} indietro="impostazioni"><SezioneAnalisi /></Pagina>;

  // Prima che il profilo sia letto «+» e «-» partirebbero dai valori predefiniti e coprirebbero le scelte salvate.
  if (!pronte) return <Pagina titolo={titolo} indietro="personalizza"><StatoCaricamento /></Pagina>;

  const colori = { w: testo('imp.bianco'), b: testo('imp.nero'), entrambi: testo('imp.entrambi') };
  const ripassi = { linea: testo('imp.ripassiLinea'), posizione: testo('imp.ripassiPosizione') };
  const spiegazioni = { base: testo('imp.base'), approfondita: testo('imp.approfondita') };
  return (
    <Pagina titolo={titolo} indietro="personalizza">
      <NonSalvato fallito={fallito} />
      <Voci>
        <Lingua i={i} salva={salva} />
        <Piano i={i} salva={salva} />
        <Suoni i={i} salva={salva} />
        <li><VoceSiNo nome={testo('imp.movimento')} acceso={i.riduciAnimazioni} onCambia={(riduciAnimazioni) => salva({ riduciAnimazioni })} /></li>
        {/* Senza valore a destra: con questa voce l'elenco sta nel tetto di 25 parole (DESIGN_V3 4.5). */}
        <VoceApribile nome={testo('imp.ripassi')}>
          <Segmentato
            etichetta={testo('imp.ripassi')} valore={i.ripassi} onCambia={(v) => salva({ ripassi: v })}
            opzioni={(['linea', 'posizione'] as const).map((valore) => ({ valore, etichetta: ripassi[valore] }))}
          />
        </VoceApribile>
        <VoceApribile nome={testo('imp.colore')} valore={colori[i.colore]}>
          <Segmentato
            etichetta={testo('imp.coloreStudio')} valore={i.colore} onCambia={(colore) => salva({ colore })}
            opzioni={(['w', 'b', 'entrambi'] as const).map((valore) => ({ valore, etichetta: colori[valore] }))}
          />
        </VoceApribile>
        <VoceApribile nome={testo('imp.spiegazioni')} valore={spiegazioni[i.spiegazione]}>
          <Segmentato
            etichetta={testo('imp.spiegazione')} valore={i.spiegazione} onCambia={(spiegazione) => salva({ spiegazione })}
            opzioni={(['base', 'approfondita'] as const).map((valore) => ({ valore, etichetta: spiegazioni[valore] }))}
          />
        </VoceApribile>
        <VoceLink nome={testo('imp.daDoveParti')} href="#/da-dove-parti" />
        <VoceLink nome={testo('imp.backup')} href="#/impostazioni/backup" />
        <Avanzate i={i} salva={salva} />
        <VoceLink nome={testo('imp.crediti')} href="#/impostazioni/crediti" />
        <li class="solo-pc">
          <button type="button" class="voce" aria-label={testo('imp.scorciatoieTitolo')} onClick={() => setTasti(true)}>
            <span class="voce-nome">{testo('imp.scorciatoie')}</span>
          </button>
        </li>
      </Voci>
      <Scorciatoie aperto={tasti} onChiudi={() => setTasti(false)} />
      <Piede />
    </Pagina>
  );
}

export default Impostazioni;
