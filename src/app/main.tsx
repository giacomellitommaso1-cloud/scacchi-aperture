import { render } from 'preact';
import { App } from './App';
import './stili.css';
import './primo-avvio.css';
import '../ui/componenti.css';
import { avviaInstallazione } from './installa';
import { avviaPwa } from './pwa';
import { avviaTema } from './tema';

const radice = document.getElementById('app')!;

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
  void import('./dev/PaginaComponenti').then(({ PaginaComponenti }) => {
    render(<PaginaComponenti />, radice);
    performance.mark('app-pronta');
  });
} else {
  render(<App />, radice);
  performance.mark('app-pronta');
}

avviaInstallazione();
avviaPwa();
