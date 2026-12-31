// Le righe del programma e il pulsante. Ogni riga da fare porta alla sua sessione; «Inizia» alla prima.
import { testo } from '../../testi';
import { Pulsante } from '../../ui/Componenti';
import { Icona } from '../../ui/Icona';
import type { FontePiano } from './fonti';
import { cominciato, destinazione, destinazioneContinua, destinazioneInizia, NOMI } from './programma';

export function Programma({ piano }: { piano: FontePiano }) {
  const { righe } = piano;
  const corrente = righe.findIndex((r) => !r.finita);
  const inizia = destinazioneInizia(righe);
  const fatte = righe.filter((r) => r.finita).length;
  return (
    <section class="og-programma" data-testid="oggi-piano" aria-label={testo('riquadro.programma')}>
      <ul class="programma" aria-label={testo('oggi.programma', { fatte, totale: righe.length })}>
        {righe.map((r, i) => {
          const dentro = (
            <>
              <span class="riga-casella" role="img" aria-label={testo(r.finita ? 'oggi.fatta' : 'oggi.daFare')}>
                {r.finita && <Icona nome="spunta" dimensione={20} />}
              </span>
              <span class="riga-nome">{testo(NOMI[r.voce])}</span>
              <span class="riga-minuti">
                <span aria-hidden="true">{testo('comune.minuti', { n: r.minuti })}</span>
                <span class="solo-lettori">{testo('comune.min', { n: r.minuti })}</span>
              </span>
            </>
          );
          const stato = r.finita ? 'fatta' : i === corrente ? 'corrente' : 'daFare';
          return (
            <li key={r.voce} class={`riga-programma riga-${stato} og-riga`} data-voce={r.voce} aria-current={i === corrente ? 'step' : undefined}>
              {r.finita ? <span class="og-riga-dentro">{dentro}</span> : <a class="og-riga-dentro" href={destinazione(r.voce)}>{dentro}</a>}
            </li>
          );
        })}
      </ul>
      {inizia
        ? <Pulsante variante="primario" class="og-inizia" href={inizia}>{testo(cominciato(righe) ? 'oggi.continua' : 'comune.inizia')}</Pulsante>
        : <Pulsante class="og-inizia" href={destinazioneContinua(piano)}>{testo('oggi.continua')}</Pulsante>}
      {piano.errori > 0 && (
        <a class="og-errori" href="#/errori-miei" data-testid="oggi-errori">
          <span class="riga-nome">{testo('errori.titolo')}</span>
          <span class="riga-minuti">
            <span aria-hidden="true">{piano.errori}</span>
            <span class="solo-lettori">{testo('errori.oggi', { n: piano.errori })}</span>
          </span>
        </a>
      )}
      {piano.stato !== 'pronto' && (
        <a class="pulsante pulsante-testuale og-scegli" href="#/repertorio" data-testid="oggi-vuoto">{testo('riquadro.scegliApertura')}</a>
      )}
      {/* La frase lunga sta dietro un tocco: in vista, poche parole. */}
      {piano.avviso && (
        <details class="og-avviso" data-testid="oggi-avviso">
          <summary>{testo('oggi.avviso')}</summary>
          <p>{piano.avviso}</p>
        </details>
      )}
    </section>
  );
}
