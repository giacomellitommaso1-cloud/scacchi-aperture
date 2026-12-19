// Indicatore globale del download del motore completo (DESIGN 3.1): cerchio di 24 px, tocco di 44 px, in alto a destra.
// Al tocco apre un foglio (telefono) o un dialogo (tablet e PC) con barra, MB e «Annulla» (oppure «Riprendi»).
import { useEffect, useState } from 'preact/hooks';
import { formattaMb, MESSAGGI_ERRORE } from '../engine';
import type { StatoMotoreCompleto } from '../engine';
import { Pulsante } from '../ui/Componenti';
import { Dialogo, FoglioInferiore } from '../ui/Sovrapposti';
import { annuncioLettori, mostraToast } from '../ui/toast';
import { indicatoreVisibile, osservaAvvisiMotore, percentuale, soglia } from './motore-avvisi';
import { gestoreMotoreCompleto } from './motore-completo';

function useStatoMotore(): StatoMotoreCompleto {
  const g = gestoreMotoreCompleto();
  const [stato, setStato] = useState<StatoMotoreCompleto>(g.statoCorrente());
  useEffect(() => {
    const stop = g.osserva(setStato);
    const stopAvvisi = osservaAvvisiMotore(g, (t) => mostraToast(t));
    // Legge lo stato salvato (ripresa dopo una ricarica). Il manifest del motore non è in precache: senza rete non si chiede,
    // così non resta nessun errore in console; lo stato si legge appena torna la connessione.
    const leggi = () => { void g.stato().catch(() => undefined); };
    if (navigator.onLine !== false) leggi();
    window.addEventListener('online', leggi);
    return () => { stop(); stopAvvisi(); window.removeEventListener('online', leggi); };
  }, []);
  return stato;
}

// Il MediaQueryList si crea una sola volta (non a ogni disegno) e si ascolta `change`.
let mqLargo: MediaQueryList | null = null;
function schermoLargo(): MediaQueryList | null {
  if (!mqLargo && typeof window !== 'undefined' && window.matchMedia) mqLargo = window.matchMedia('(min-width: 600px)');
  return mqLargo;
}

function useSchermoLargo(): boolean {
  const [largo, setLargo] = useState(() => !!schermoLargo()?.matches);
  useEffect(() => {
    const mq = schermoLargo();
    if (!mq) return;
    const cambia = () => setLargo(mq.matches);
    cambia();
    mq.addEventListener('change', cambia);
    return () => mq.removeEventListener('change', cambia);
  }, []);
  return largo;
}

const R = 10;
const CIRCONFERENZA = 2 * Math.PI * R;

function Barra({ stato }: { stato: StatoMotoreCompleto }) {
  const p = percentuale(stato);
  const testo = stato.byteTotali > 0 ? `${formattaMb(stato.byteScaricati)} di ${formattaMb(stato.byteTotali)} MB` : 'Dimensione non nota';
  return (
    <div class="motore-barra-blocco">
      <div class="motore-barra" role="progressbar" aria-label="Avanzamento del download" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-valuetext={`${p}%`}>
        <div class="motore-barra-piena" style={{ width: `${p}%` }} />
      </div>
      <p class="motore-barra-testo" data-testid="motore-mb">{testo} ({p}%)</p>
    </div>
  );
}

export function IndicatoreMotore() {
  const stato = useStatoMotore();
  const largo = useSchermoLargo();
  const [aperto, setAperto] = useState(false);
  const p = percentuale(stato);
  const s = soglia(p);
  // Per i lettori di schermo: solo 25, 50, 75 e 100 (non ogni percento).
  const annuncio = stato.inCorso && s > 0 ? `Download al ${s}%` : '';

  const visibile = indicatoreVisibile(stato);
  useEffect(() => { if (!visibile) setAperto(false); }, [visibile]);
  // Una sola regione live nella pagina (quella dei toast): l'annuncio passa da lì.
  useEffect(() => { annuncioLettori.value = visibile ? annuncio : ''; }, [visibile, annuncio]);
  useEffect(() => () => { annuncioLettori.value = ''; }, []);

  const g = gestoreMotoreCompleto();
  const fermo = !stato.inCorso;
  const azione = () => {
    if (fermo) void g.avvia();
    else { g.annulla(); setAperto(false); }
  };
  const frase = stato.errore ? MESSAGGI_ERRORE[stato.errore] : fermo ? 'Il download è fermo. Puoi riprenderlo da dove era arrivato.' : 'Puoi continuare a usare l\u2019app mentre si scarica.';

  return (
    <>
      {visibile && (
        <button
          type="button"
          class="indicatore-motore"
          aria-label={fermo ? `Analisi più forte: download fermo al ${p}%` : `Analisi più forte: download al ${p}%`}
          aria-haspopup="dialog"
          onClick={() => setAperto(true)}
          data-testid="indicatore-motore"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r={R} class="indicatore-fondo" />
            <circle
              cx="12" cy="12" r={R}
              class="indicatore-arco"
              stroke-dasharray={`${(CIRCONFERENZA * p) / 100} ${CIRCONFERENZA}`}
              transform="rotate(-90 12 12)"
            />
          </svg>
        </button>
      )}
      {largo ? (
        <Dialogo
          aperto={aperto && visibile}
          titolo="Analisi più forte"
          frase={frase}
          etichettaConferma={fermo ? 'Riprendi' : 'Annulla download'}
          etichettaAnnulla="Chiudi"
          primarioAnnulla={!fermo}
          onConferma={azione}
          onAnnulla={() => setAperto(false)}
        >
          <Barra stato={stato} />
        </Dialogo>
      ) : (
        <FoglioInferiore aperto={aperto && visibile} titolo="Analisi più forte" onChiudi={() => setAperto(false)}>
          <Barra stato={stato} />
          <p class="motore-frase">{frase}</p>
          <Pulsante variante={fermo ? 'primario' : 'secondario'} onClick={azione}>{fermo ? 'Riprendi' : 'Annulla download'}</Pulsante>
        </FoglioInferiore>
      )}
    </>
  );
}
