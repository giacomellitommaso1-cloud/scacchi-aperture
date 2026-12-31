// Fine sessione (DESIGN_V3 4.8): timbro, risultato, linee imparate, «Fatto». Mosse e nomi dai dati.
import type { ComponentChildren } from 'preact';
import { testo } from '../../testi';
import type { StatoSessione } from '../../trainer';
import { Pulsante } from '../../ui/Componenti';
import { Maestro } from '../../ui/maestri/Maestro';
import type { IdMaestro } from '../../ui/maestri/tipi';
import { Mossa } from '../../ui/Mossa';
import type { Notazione } from '../../ui/notazione';
import { Timbro } from '../../ui/Timbro';

type Finita = Extract<StatoSessione, { fase: 'fine' }>;

interface Props {
  s: Finita;
  chi: IdMaestro;
  notazione: Notazione;
  /** Nomi delle linee imparate, dai dati. */
  imparate: string[];
  prossimo: string | null;
  /** «Riprendi…» e l'avviso delle posizioni che non si allenano. */
  note: string[];
  onFatto: () => void;
  /** Al posto di «Niente da ripassare»: «Gioca l'apertura» senza nulla di studiato. */
  senzaDomande?: string;
  /** «Ancora 5 minuti», «Impara nuove posizioni». */
  altro: ComponentChildren;
}

export function Fine({ s, chi, notazione, imparate, prossimo, note, senzaDomande, onFatto, altro }: Props) {
  const r = s.riepilogo;
  const vuota = s.motivo === 'vuota';
  return (
    <>
      <div class="all-fine-testa">
        <Maestro chi={chi} espressione="approva" lato={96} />
        {!vuota && <Timbro tipo="giusto" parola={testo('comune.fatto')} grande />}
      </div>
      <h2 id="all-fine-titolo" tabIndex={-1}>
        {vuota && senzaDomande ? senzaDomande : testo(vuota ? 'all.niente' : s.motivo === 'fermata' ? 'all.fermato' : 'all.sessioneFinita')}
      </h2>
      {s.motivo === 'fermata' && <p>{testo('all.haiFatto', { fatte: r.posizioni, totale: r.totale })}</p>}
      {vuota && !senzaDomande && <p>{testo('all.perAdesso')}</p>}
      {note.map((n) => <p key={n} class="all-nota" role="status" data-testid="all-fine-nota">{n}</p>)}
      {!vuota && <p class="all-risultato" data-testid="all-risultato">{testo('all.risultato', { g: r.giusteAlPrimoColpo, t: r.posizioni })}</p>}
      {imparate.map((n) => <p key={n}>{testo('all.lineaImparataNome', { nome: n })}</p>)}
      {s.avviso && <p class="all-nota" role="alert">{s.avviso}</p>}
      {prossimo && <p data-testid="all-prossimo">{testo('all.prossimo', { quando: prossimo })}</p>}
      <div class="all-scelta-azioni">
        <Pulsante variante="primario" onClick={onFatto} data-testid="all-fatto">{testo('comune.fatto')}</Pulsante>
        {altro}
      </div>
      {r.errori.length > 0 && (
        <section aria-labelledby="all-errori-t">
          <h3 id="all-errori-t">{testo('all.daRivedere')}</h3>
          <ul class="all-errori">
            {r.errori.map((e) => {
              const fen = `${e.cardId.slice(2)} 0 1`;
              return (
                <li key={`${e.cardId} ${e.giocata}`} data-testid="all-errore">
                  {testo('all.erroreRiga')} <Mossa fen={fen} uci={e.giocata} notazione={notazione} />{testo('all.nelRepertorio')} <Mossa fen={fen} uci={e.giusta} notazione={notazione} />
                  {e.volte > 1 ? ` ${testo('all.volte', { n: e.volte })}` : ''}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
