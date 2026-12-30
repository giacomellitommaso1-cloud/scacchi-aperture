// La lingua scelta, all'avvio. Se il suo pezzo non arriva (rete caduta, versione nuova pubblicata) l'app resta in italiano
// e riprova: un `import()` fallito può restare fallito fino alla ricarica, quindi se ne fa una, una sola per sessione.
import { caricaLingua, type Lingua } from '../testi';

export const CHIAVE_RICARICA = 'scacchi-aperture:ricarica-lingua';

/** Vero la prima volta che lo si chiede in questa sessione. Senza `sessionStorage` mai: non si potrebbe contare. */
function ricaricaConcessa(): boolean {
  try {
    if (sessionStorage.getItem(CHIAVE_RICARICA)) return false;
    sessionStorage.setItem(CHIAVE_RICARICA, '1');
    return true;
  } catch {
    return false;
  }
}

export async function avviaLingua(lingua: Lingua, carica = caricaLingua, ricarica = () => window.location.reload()): Promise<void> {
  if (await carica(lingua)) {
    try { sessionStorage.removeItem(CHIAVE_RICARICA); } catch { /* niente da togliere */ }
    return;
  }
  if (!navigator.onLine) {
    // Al ritorno della rete si riprova senza ricaricare: a quel punto l'app è già in uso.
    window.addEventListener('online', () => void carica(lingua), { once: true });
  } else if (ricaricaConcessa()) {
    ricarica();
  }
}
