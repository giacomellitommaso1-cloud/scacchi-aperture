import { render } from 'preact';
import { linguaSalvata } from '../testi';
import { avviaIndietro } from '../ui/indietro';
import { proteggiTocchiRipetuti } from '../ui/tocco-ripetuto';
import { App } from './App';
import './stili.css';
import './primo-avvio.css';
import '../ui/componenti.css';
import { avviaInstallazione } from './installa';
import { avviaLingua } from './lingua-avvio';
import { avviaPwa } from './pwa';
import { avviaTema } from './tema';

const radice = document.getElementById('app')!;

// La lingua scelta si scarica subito e da sola, senza far aspettare il primo disegno: i testi arrivano da un segnale.
void avviaLingua(linguaSalvata());

// Pagine di sviluppo (es. `?dev=scacchiera`): attive solo con `npm run dev` o con VITE_DEV_PAGES=1 in fase di build
// (la usano i test e2e). Nella build di produzione questo ramo sparisce, pagina compresa.
const pagineDev = import.meta.env.DEV || import.meta.env.VITE_DEV_PAGES === '1';
const paginaDev = pagineDev ? new URLSearchParams(window.location.search).get('dev') : null;

if (paginaDev === 'scacchiera') {
  avviaTema();
  void import('./dev/PaginaScacchiera').then(({ PaginaScacchiera }) => {
    render(<PaginaScacchiera />, radice);
    performance.mark('app-pronta');
  });
} else if (paginaDev === 'motore') {
  avviaTema();
  void import('./dev/PaginaMotore').then(({ PaginaMotore }) => {
    render(<PaginaMotore />, radice);
    performance.mark('app-pronta');
  });
} else if (paginaDev === 'componenti') {
  avviaTema();
  proteggiTocchiRipetuti(); // la galleria prova anche i comandi con la protezione dell'app
  void import('./dev/PaginaComponenti').then(({ PaginaComponenti }) => {
    render(<PaginaComponenti />, radice);
    performance.mark('app-pronta');
  });
} else if (paginaDev === 'galleria') {
  avviaTema();
  void import('./dev/PaginaGalleria').then(({ PaginaGalleria, preparaGalleria }) => preparaGalleria().then(() => {
    render(<PaginaGalleria />, radice);
    performance.mark('app-pronta');
  }));
} else {
  // Prima di disegnare: la voce di cronologia rimasta da una ricarica con un foglio aperto si lascia subito. Gli effetti di
  // App partono dopo il primo disegno (tardi, su un telefono carico) e un «Indietro» premuto nel frattempo andrebbe perso.
  avviaIndietro();
  proteggiTocchiRipetuti();
  render(<App />, radice);
  performance.mark('app-pronta');
}

avviaInstallazione();
avviaPwa();
