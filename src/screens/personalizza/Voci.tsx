// Ciò che Personalizza e Impostazioni hanno in comune: le voci di elenco (DESIGN_V3 3.6), la pagina interna dall'indirizzo
// e il salvataggio che dice quando non riesce.
import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef, useState } from 'preact/hooks';
import { cambia, type Impostazioni } from '../../app/impostazioni';
import { testo } from '../../testi';
import { Icona } from '../../ui/Icona';
import { mostraToast } from '../../ui/toast';
import './voci.css';

/** Il secondo pezzo dell'indirizzo (`#/impostazioni/crediti` -> `crediti`), vuoto nella pagina principale. */
const leggiSotto = (): string => window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[1]?.toLowerCase() ?? '';

/** La pagina interna aperta. Cambiandola il fuoco va al titolo e la pagina torna in cima. */
export function useSotto(): string {
  const [sotto, setSotto] = useState(leggiSotto);
  const primaVolta = useRef(true);
  useEffect(() => {
    const aggiorna = () => setSotto(leggiSotto());
    window.addEventListener('hashchange', aggiorna);
    aggiorna(); // l'indirizzo può essere cambiato tra il primo disegno e l'ascolto
    return () => window.removeEventListener('hashchange', aggiorna);
  }, []);
  useEffect(() => {
    const titolo = () => document.getElementById('titolo-pagina');
    if (primaVolta.current) {
      primaVolta.current = false;
      // Il titolo della pagina in caricamento è stato sostituito: se il fuoco era lì, passa a quello vero.
      if (document.activeElement === document.body || document.activeElement === null) titolo()?.focus({ preventScroll: true });
      return;
    }
    titolo()?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [sotto]);
  return sotto;
}

/**
 * Salva una modifica. Se non riesce lo dice, con un avviso e con una riga che resta finché un salvataggio non va a buon
 * fine. Con `conferma` dice anche quando è andato.
 */
export function useSalva(conferma = false): { fallito: boolean; salva: (patch: Partial<Impostazioni>) => void } {
  const [fallito, setFallito] = useState(false);
  const salva = (patch: Partial<Impostazioni>) => {
    void cambia(patch).then((ok) => {
      setFallito(!ok);
      if (!ok) mostraToast(testo('imp.nonSalvato'));
      else if (conferma) mostraToast(testo('comune.salvato'));
    });
  };
  return { fallito, salva };
}

export function NonSalvato({ fallito }: { fallito: boolean }) {
  return fallito ? <p class="voci-errore">{testo('imp.nonSalvato')}</p> : null;
}

/** Elenco di voci: righe separate da un filo. */
export function Voci({ children }: { children: ComponentChildren }) {
  return <ul class="voci">{children}</ul>;
}

/** Voce che porta a un'altra pagina. */
export function VoceLink({ nome, href }: { nome: string; href: string }) {
  return (
    <li>
      <a class="voce" href={href}>
        <span class="voce-nome">{nome}</span>
        <Icona nome="freccia" dimensione={20} />
      </a>
    </li>
  );
}

/** Voce che si apre sul posto: a destra il valore scelto (o la freccia), sotto i comandi. */
export function VoceApribile({ nome, valore, forzata = false, children }: { nome: string; valore?: string; forzata?: boolean; children: ComponentChildren }) {
  const [aperta, setAperta] = useState(false);
  const id = useId();
  const su = aperta || forzata;
  return (
    <li>
      <button type="button" class={`voce${su ? ' voce-aperta' : ''}`} aria-expanded={su} aria-controls={id} onClick={() => setAperta(!su)}>
        <span class="voce-nome">{nome}</span>
        {valore !== undefined ? <span class="voce-valore">{valore}</span> : <Icona nome="freccia" dimensione={20} />}
      </button>
      <div class="voce-corpo" id={id} hidden={!su}>{children}</div>
    </li>
  );
}

/** Voce sì/no: un interruttore, con il valore scritto. */
export function VoceSiNo({ nome, acceso, onCambia }: { nome: string; acceso: boolean; onCambia: (v: boolean) => void }) {
  const idNome = useId();
  return (
    <button type="button" role="switch" class="voce" aria-checked={acceso} aria-labelledby={idNome} onClick={() => onCambia(!acceso)}>
      <span class="voce-nome" id={idNome}>{nome}</span>
      <span class="voce-valore" aria-hidden="true">{testo(acceso ? 'comune.si' : 'comune.no')}</span>
    </button>
  );
}
