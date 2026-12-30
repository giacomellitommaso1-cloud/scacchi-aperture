// Titolo di Oggi con «Personalizza» (DESIGN_V3 4.1). Sta nel pezzo iniziale: il titolo c'è subito e il fuoco non si perde
// quando arriva il resto della schermata. Il titolo è il giorno («Mercoledì 30»).
import { useEffect, useState } from 'preact/hooks';
import { linguaAttiva, testo, type Lingua } from '../../testi';
import { Icona } from '../../ui/Icona';
import { TitoloPagina } from '../../ui/Titoli';

export function giornoTitolo(adesso: Date, lingua: Lingua): string {
  const parti = new Intl.DateTimeFormat(lingua === 'it' ? 'it-IT' : 'en-GB', { weekday: 'long', day: 'numeric' }).formatToParts(adesso);
  const parte = (t: string) => parti.find((p) => p.type === t)?.value ?? '';
  const settimana = parte('weekday');
  return `${settimana.charAt(0).toUpperCase()}${settimana.slice(1)} ${parte('day')}`;
}

/** Cambia a mezzanotte e quando si torna nell'app. */
function useAdesso(): Date {
  const [adesso, setAdesso] = useState(() => new Date());
  useEffect(() => {
    let id = 0;
    const rifai = () => {
      clearTimeout(id);
      const ora = new Date();
      setAdesso(ora);
      id = window.setTimeout(rifai, new Date(ora.getFullYear(), ora.getMonth(), ora.getDate() + 1).getTime() - ora.getTime() + 1000);
    };
    rifai();
    document.addEventListener('visibilitychange', rifai);
    return () => { clearTimeout(id); document.removeEventListener('visibilitychange', rifai); };
  }, []);
  return adesso;
}

export function TestaOggi() {
  const personalizza = testo('oggi.personalizza');
  return (
    <TitoloPagina
      titolo={giornoTitolo(useAdesso(), linguaAttiva.value)}
      azione={<a class="pulsante-icona" href="#/personalizza" aria-label={personalizza} title={personalizza}><Icona nome="personalizza" /></a>}
    />
  );
}
