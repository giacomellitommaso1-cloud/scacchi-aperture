// Pannello con i tasti (H40, DESIGN_V3 4.28), aperto con «?» o dalle Impostazioni. Non pesa sul primo caricamento.
// Elenca solo tasti che funzionano davvero nell'app.
import { testo, type ChiaveTesto } from '../testi';
import { FoglioInferiore } from './Sovrapposti';
import './scorciatoie.css';

/** Ogni riga: i tasti (più combinazioni separate da «/») e che cosa fanno. */
const RIGHE: readonly [string, ChiaveTesto][] = [
  ['← / →', 'tasti.indietroAvanti'],
  ['F', 'tasti.gira'],
  ['Invio', 'tasti.avanti'],
  ['Esc', 'tasti.chiudi'],
  ['S', 'tasti.aiuto'],
  ['B / A', 'tasti.spiegazione'],
  ['/', 'tasti.digita'],
  ['P', 'tasti.pausa'],
  ['?', 'tasti.elenco'],
];

/** «G» poi la lettera della sezione: le voci del menù (`app/navigazione`) e i tasti in più di `app/App`. */
const SEZIONI: readonly [string, ChiaveTesto][] = [
  ['O', 'nav.oggi'], ['A', 'nav.aperture'], ['P', 'nav.puzzle'], ['L', 'nav.palestra'], ['T', 'nav.partite'],
  ['E', 'esplora.titolo'], ['S', 'stat.titolo'],
];

/** « / » separa due tasti; il tasto «/» da solo resta intero. */
const Tasti = ({ tasti }: { tasti: string }) => <>{tasti.split(' / ').map((t) => <kbd key={t}>{t}</kbd>)}</>;

export function Scorciatoie({ onChiudi }: { onChiudi: () => void }) {
  return (
    <FoglioInferiore aperto titolo={testo('tasti.titolo')} onChiudi={onChiudi}>
      <dl class="tasti" data-testid="scorciatoie">
        {RIGHE.map(([tasti, cosa]) => (
          <div key={cosa}><dt><Tasti tasti={tasti} /></dt><dd>{testo(cosa)}</dd></div>
        ))}
      </dl>
      <h3 class="tasti-titolo">{testo('tasti.vai')}</h3>
      <dl class="tasti">
        {SEZIONI.map(([tasto, cosa]) => (
          <div key={cosa}><dt><kbd>G</kbd> <kbd>{tasto}</kbd></dt><dd>{testo(cosa)}</dd></div>
        ))}
      </dl>
      <p class="tasti-nota">{testo('tasti.casella')}</p>
    </FoglioInferiore>
  );
}
