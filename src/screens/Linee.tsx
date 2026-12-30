// Elenco delle linee di un repertorio scelto, con avanzamento (DESIGN_V3 4.7, SPEC_MEMORIA 7): «Gioca l'apertura» e, per la
// linea scelta, «Impara questa linea». Nomi e mosse vengono dai dati.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import type { Card, Opening, Review } from '../core/model/types';
import { testo } from '../testi';
import { Pulsante } from '../ui/Componenti';
import { Icona } from '../ui/Icona';
import { MossaSan } from '../ui/MossaSan';
import { hashAllenamento } from './allenamento-dati';
import { MosseCompatte } from './esplora-comune';
import { elencoLinee, type LineaElenco, type StatoLinea } from './linee-dati';
import { Nome } from './nomi-aperture';
import { studio, type Scelto } from './repertorio-dati';
import './scheda-comune.css';

/** Con «x di y mosse» scritto su ogni riga lo schermo si riempie di parole: la riga ha i numeri, il resto sta in quella scelta. */
const PASSO = 5;
const STATI = { daIniziare: 'scheda.daIniziare', inCorso: 'scheda.inCorso', imparata: 'scheda.imparata' } as const satisfies Record<StatoLinea, string>;

interface Props {
  scelto: Scelto;
  /** Tutti i repertori scelti: servono a `studio`. */
  scelti: readonly Scelto[];
  aperture: readonly Opening[];
  /** Mosse dell'apertura della pagina: le linee che ci passano vengono prima. */
  inizio?: readonly string[];
}

export function Linee({ scelto, scelti, aperture, inizio }: Props) {
  const [letti, setLetti] = useState<{ schede: Card[]; ripassi: Review[] } | 'errore' | null>(null);
  const [scelta, setScelta] = useState<string | null>(null);
  const [quante, setQuante] = useState(PASSO);
  const nuova = useRef<number | null>(null);
  const lista = useRef<HTMLUListElement>(null);
  useEffect(() => {
    let vivo = true;
    apriStorage().then((s) => Promise.all([s.cards.list(), s.reviews.list()])).then(
      ([schede, ripassi]) => { if (vivo) setLetti({ schede, ripassi }); },
      () => { if (vivo) setLetti('errore'); },
    );
    return () => { vivo = false; };
  }, [scelto]);
  const { alberi, avviso } = useMemo(() => studio(scelti, [scelto]), [scelti, scelto]);
  const albero = alberi[0];
  const linee = useMemo(() => {
    if (!albero || !letti || letti === 'errore') return null;
    const passa = (l: LineaElenco) => Number(!!inizio?.every((m, i) => l.mosse[i] === m));
    return elencoLinee(albero, letti.schede, letti.ripassi, aperture).sort((a, b) => passa(b) - passa(a));
  }, [albero, letti, aperture, testo('scheda.linee')]);
  useEffect(() => {
    if (nuova.current === null) return;
    lista.current?.querySelectorAll<HTMLElement>('.linea-voce')[nuova.current]?.focus();
    nuova.current = null;
  }, [quante]);

  // Predefinita: la prima ancora da imparare.
  const corrente = linee?.find((l) => l.id === scelta) ?? linee?.find((l) => l.stato !== 'imparata') ?? linee?.[0];
  const qualcosa = linee?.some((l) => l.stato !== 'daIniziare');
  const repertorio = scelto.record.id;

  return (
    <section class="linee" aria-labelledby="linee-t" data-testid="linee">
      {avviso && <p class="linee-avviso" role="status" data-testid="linee-avviso">{avviso}</p>}
      {/* «Gioca l'apertura» ripete ciò che si è già studiato: senza niente di studiato non c'è. */}
      {qualcosa && <Pulsante href={hashAllenamento({ repertorio, modo: 'gioca' })} data-testid="linee-gioca">{testo('scheda.giocaApertura')}</Pulsante>}
      <h2 id="linee-t">{testo('scheda.linee')}</h2>
      {letti === 'errore' && <p class="linee-avviso" role="status">{testo('scheda.progressiGuasti')}</p>}
      {linee && (
        <ul class="linee-elenco" ref={lista}>
          {linee.slice(0, quante).map((l) => (
            <li key={l.id}>
              <Voce linea={l} scelta={l.id === corrente?.id} onScegli={() => setScelta(l.id)} />
              {l.id === corrente?.id && (
                <div class="linea-dettaglio" data-testid="linea-dettaglio">
                  <p>{testo('scheda.mosse', { fatte: l.fatte, totale: l.totale })} · {testo(STATI[l.stato])}</p>
                  <MosseCompatte uci={l.mosse} notazione={impostazioni.value.notazione} />
                  {l.stato !== 'imparata' && (
                    <Pulsante variante="primario" href={`${hashAllenamento({ repertorio, modo: 'impara' })}&linea=${encodeURIComponent(l.id)}`} data-testid="linea-impara">
                      {testo('scheda.impara')}
                    </Pulsante>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {linee && linee.length > quante && (
        <Pulsante variante="testuale" onClick={() => { nuova.current = quante; setQuante(quante + 4 * PASSO); }} data-testid="linee-altre">{testo('esplora.mostraAltre')}</Pulsante>
      )}
    </section>
  );
}

function Voce({ linea: l, scelta, onScegli }: { linea: LineaElenco; scelta: boolean; onScegli: () => void }) {
  return (
    <button type="button" class="linea-voce" data-linea={l.id} data-stato={l.stato} aria-expanded={scelta} onClick={onScegli}>
      <span class="linea-nome">
        <Nome n={l.nome} />
        {l.distintiva && <> · {l.distintiva.numero} <MossaSan san={l.distintiva.san} notazione={impostazioni.value.notazione} /></>}
      </span>
      <span class="linea-quanto">
        <span aria-hidden="true">{l.fatte}/{l.totale}</span>
        <span class="solo-lettori">{testo('scheda.mosse', { fatte: l.fatte, totale: l.totale })}, {testo(STATI[l.stato])}</span>
        <span class={`linea-segno linea-segno-${l.stato}`} aria-hidden="true">{l.stato === 'imparata' && <Icona nome="spunta" dimensione={14} />}</span>
      </span>
    </button>
  );
}
