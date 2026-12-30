// «Come conta la serie» (DESIGN_V3 4.3). Il promemoria nel calendario è di H45.
import { tornaA } from '../../app/router';
import { impostazioni, impostazioniPronte, cambia } from '../../app/impostazioni';
import { apriStorage } from '../../app/motore-completo';
import { PREFERENZE } from '../../core/params';
import { dati } from '../../data';
import { testo } from '../../testi';
import { Pulsante } from '../../ui/Componenti';
import { CasellaGiorno, type StatoGiorno } from '../../ui/Settimana';
import { Barra } from '../../ui/Titoli';
import { useDati } from '../usa-dati';
import { leggiFonti } from './fonti';
import './oggi.css';

/** Una settimana di esempio: due riposi, e i riposi non contano come giorni fatti. */
const ESEMPIO: readonly StatoGiorno[] = ['vale', 'vale', 'riposo', 'vale', 'riposo', 'vale', 'futuro'];

export function Regole() {
  const pronte = impostazioniPronte.value;
  const { esito } = useDati(async () => {
    if (!pronte) return null;
    const { serie } = await leggiFonti(['serie'], { storage: await apriStorage(), dati: dati(), limiti: impostazioni.value });
    return serie?.ok ? serie.valore : null;
  }, [pronte]);
  const serie = esito.stato === 'pronto' ? esito.dati : null;
  const momento = impostazioni.value.momento;
  const sezione = (titolo: string, frase: string) => <><h2>{titolo}</h2><p>{frase}</p></>;
  return (
    <div class="og-regole">
      <Barra titolo={testo('serie.titolo')} href="#/oggi" onIndietro={(e) => tornaA(e, 'oggi')} />
      {sezione(testo('serie.valeTitolo'), testo('serie.vale'))}
      {sezione(testo('serie.riposoTitolo'), testo('serie.riposo'))}
      <div class="og-esempio" aria-hidden="true">{ESEMPIO.map((s, i) => <CasellaGiorno key={i} stato={s} />)}</div>
      {sezione(testo('serie.oltreTitolo'), testo('serie.oltre'))}
      {serie && (
        <dl class="og-numeri">
          <div><dt>{testo('serie.attuale')}</dt><dd>{serie.serie}</dd></div>
          <div><dt>{testo('serie.totale')}</dt><dd>{serie.totale}</dd></div>
        </dl>
      )}
      <fieldset class="og-momento">
        <legend>{testo('serie.quando')}</legend>
        {PREFERENZE.momento.valori.map((m) => (
          <label key={m}>
            <input type="radio" name="momento" checked={momento === m} disabled={!pronte} onChange={() => { void cambia({ momento: m }); }} />
            <span>{testo(`serie.${m}`)}</span>
          </label>
        ))}
      </fieldset>
      <Pulsante variante="primario" class="og-inizia" href="#/oggi" onClick={(e) => tornaA(e, 'oggi')}>{testo('serie.capito')}</Pulsante>
    </div>
  );
}
