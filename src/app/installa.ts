// Invito a installare l'app: il browser manda `beforeinstallprompt` una volta, spesso prima che la schermata sia pronta.
// Lo si raccoglie all'avvio e lo si tiene qui finché serve.
import { signal } from '@preact/signals';

interface EventoInstallazione extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let evento: EventoInstallazione | null = null;

/** Vero se il browser ha offerto l'installazione e non è ancora stata usata. */
export const installabile = signal(false);

export function avviaInstallazione(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // l'invito lo mostriamo noi, al momento giusto
    evento = e as EventoInstallazione;
    installabile.value = true;
  });
  window.addEventListener('appinstalled', () => {
    evento = null;
    installabile.value = false;
  });
}

/** Mostra la finestra del browser. Ritorna `true` se l'utente accetta. */
export async function installa(): Promise<boolean> {
  const e = evento;
  if (!e) return false;
  evento = null;
  installabile.value = false;
  try {
    await e.prompt();
    return (await e.userChoice).outcome === 'accepted';
  } catch {
    return false;
  }
}
