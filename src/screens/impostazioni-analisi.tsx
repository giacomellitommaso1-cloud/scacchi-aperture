// Impostazioni, sezione «Analisi più forte» (DESIGN 3.11, P9): stato del motore completo, scarica, riprendi, annulla, rimuovi.
// Usa solo l'API pubblica del gestore (`gestoreMotoreCompleto`). Nell'interfaccia non compare il nome del motore.
import { useEffect, useState } from 'preact/hooks';
import { gestoreMotoreCompleto } from '../app/motore-completo';
import { percentuale } from '../app/motore-avvisi';
import { formattaMb, MESSAGGI_ERRORE, MESSAGGI_NON_DISPONIBILE } from '../engine';
import type { StatoMotoreCompleto } from '../engine';
import { Pulsante, Scheda } from '../ui/Componenti';
import { Icona } from '../ui/Icona';
import { Dialogo } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';

type Vista = 'assente' | 'corso' | 'pronto' | 'non-disponibile';

export function vistaDi(s: StatoMotoreCompleto): Vista {
  if (s.stato === 'pronto') return 'pronto';
  if ((s.stato === 'non-disponibile' || !s.disponibile) && s.motivoNonDisponibile) return 'non-disponibile';
  if (s.inCorso || s.stato === 'in-corso') return 'corso';
  return 'assente';
}

function useStatoMotore(): StatoMotoreCompleto {
  const g = gestoreMotoreCompleto();
  const [stato, setStato] = useState<StatoMotoreCompleto>(g.statoCorrente());
  useEffect(() => {
    const stop = g.osserva(setStato);
    // Lo stato si legge sempre (anche offline: con il motore pronto non serve la rete) e di nuovo quando torna la connessione.
    const leggi = () => { void g.stato().catch(() => undefined); };
    leggi();
    window.addEventListener('online', leggi);
    return () => { stop(); window.removeEventListener('online', leggi); };
  }, []);
  return stato;
}

export function SezioneAnalisi() {
  const s = useStatoMotore();
  const g = gestoreMotoreCompleto();
  const [rimuovi, setRimuovi] = useState(false);
  const vista = vistaDi(s);
  const mb = s.byteTotali > 0 ? formattaMb(s.byteTotali) : null;
  const p = percentuale(s);
  const fermo = !s.inCorso;
  const riprova = async () => { await g.rimuovi(); void g.avvia(); };

  return (
    <section class="impo-gruppo" id="impo-analisi" aria-labelledby="impo-analisi-t">
      <h2 class="impo-titolo-sezione" id="impo-analisi-t">Analisi più forte</h2>
      <Scheda class="impo-scheda">
        <p class="scheda-desc">Consigli più precisi, anche senza internet.{mb ? ` Circa ${mb} MB: meglio con il Wi-Fi.` : ' Meglio con il Wi-Fi.'}</p>

        {vista === 'assente' && (
          <>
            <Pulsante variante="primario" onClick={() => { void g.avvia(); }} data-testid="analisi-scarica">Scarica il motore completo</Pulsante>
            <p class="impo-stato" data-testid="analisi-stato">Per ora uso l'analisi di base.</p>
          </>
        )}

        {vista === 'corso' && (
          <>
            <div class="motore-barra-blocco">
              <div class="motore-barra" role="progressbar" aria-label="Avanzamento del download" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} aria-valuetext={`${p}%`}>
                <div class="motore-barra-piena" style={{ width: `${p}%` }} />
              </div>
              <p class="motore-barra-testo" data-testid="analisi-mb">
                {s.byteTotali > 0 ? `${formattaMb(s.byteScaricati)} di ${formattaMb(s.byteTotali)} MB (${p}%)` : 'Dimensione non nota'}
              </p>
            </div>
            <p class="impo-stato" data-testid="analisi-stato">
              {s.errore ? MESSAGGI_ERRORE[s.errore] : fermo ? 'Il download è fermo. Puoi riprenderlo da dove era arrivato. Per ora uso l\u2019analisi di base.' : 'Puoi continuare a usare l\u2019app mentre si scarica. Per ora uso l\u2019analisi di base.'}
            </p>
            {fermo
              ? <Pulsante variante="primario" onClick={() => { void g.avvia(); }}>Riprendi</Pulsante>
              : <Pulsante variante="secondario" onClick={() => g.annulla()}>Annulla</Pulsante>}
          </>
        )}

        {vista === 'pronto' && (
          <>
            <p class="impo-pronto" data-testid="analisi-stato"><Icona nome="spunta" dimensione={20} />Analisi più forte attiva</p>
            <Pulsante variante="testuale" onClick={() => setRimuovi(true)}>Rimuovi dal dispositivo</Pulsante>
          </>
        )}

        {vista === 'non-disponibile' && (
          <>
            <p class="impo-nd" data-testid="analisi-stato"><Icona nome="info" dimensione={20} /><span>{MESSAGGI_NON_DISPONIBILE[s.motivoNonDisponibile!]}</span></p>
            {s.motivoNonDisponibile === 'avvio-fallito' && <Pulsante variante="secondario" onClick={() => { void riprova(); }}>Rimuovi e riprova</Pulsante>}
            {s.motivoNonDisponibile === 'spazio-insufficiente' && <Pulsante variante="secondario" onClick={() => { void g.avvia(); }}>Riprova</Pulsante>}
          </>
        )}
      </Scheda>
      <Dialogo
        aperto={rimuovi}
        titolo="Rimuovere il motore completo?"
        frase={`${mb ? `Libererai circa ${mb} MB. ` : 'Libererai spazio sul dispositivo. '}Userò l'analisi di base. Potrai scaricarlo di nuovo quando vuoi.`}
        etichettaConferma="Rimuovi"
        pericolo
        onConferma={() => { setRimuovi(false); void g.rimuovi().then(() => mostraToast('Motore rimosso')); }}
        onAnnulla={() => setRimuovi(false)}
      />
    </section>
  );
}
