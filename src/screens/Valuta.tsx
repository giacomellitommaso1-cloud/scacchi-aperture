// «Valuta la posizione» (DESIGN_V3 4.17): `#/valuta`. Regole, dati e punteggio sono di `src/giochi`.
// Prima della risposta non c'è niente che la riveli: né valutazione, né linea, né freccia.
import { useEffect, useState } from 'preact/hooks';
import type { ClasseValuta } from '../core/model/types';
import { dati } from '../data';
import { caricaValuta } from '../giochi/carica';
import { avviaValuta, type DomandaValuta, type EsitoValuta } from '../giochi/valuta';
import { testo, type ChiaveTesto } from '../testi';
import { BarraValutazione } from '../ui/BarraValutazione';
import { Pulsante } from '../ui/Componenti';
import { pannelloAperto } from '../ui/pila';
import { Timbro, type TipoTimbro } from '../ui/Timbro';
import { testoValutazione } from '../ui/valutazione';
import { Campo, SchermataGioco, type PropsVista } from './giochi/Comune';
import { famiglieItaliane, nomeMostrato, testoNome } from './nomi-aperture';

const RISPOSTE: readonly [ClasseValuta, ChiaveTesto][] = [['bianco', 'valuta.bianco'], ['pari', 'valuta.pari'], ['nero', 'valuta.nero']];
const TIMBRI: Record<EsitoValuta['risultato'], TipoTimbro> = { giusta: 'giusto', vicina: 'avviso', sbagliata: 'errore' };

export function Valuta() {
  return (
    <SchermataGioco<DomandaValuta, ClasseValuta, EsitoValuta>
      nome="pal.valuta"
      info={['valuta.regole', 'valuta.spiega']}
      avvia={async (o) => {
        const file = await caricaValuta();
        return file && avviaValuta({ ...o, file, dati: dati() });
      }}
      fine={(r) => [r.giuste, testo('valuta.risultato', { t: r.risposte })]}
      Vista={Vista}
    />
  );
}

/** Il nome dell'apertura, se il record ce l'ha e l'elenco si legge. */
function useApertura(id: string | null): string | null {
  const [letta, setLetta] = useState<{ id: string; nome: string } | null>(null);
  useEffect(() => {
    if (!id) return;
    let vivo = true;
    dati().aperture().then((tutte) => {
      const a = tutte.find((x) => x.id === id);
      if (vivo && a) setLetta({ id, nome: testoNome(nomeMostrato(a, famiglieItaliane(tutte))) });
    }).catch(() => undefined);
    return () => { vivo = false; };
  }, [id]);
  return letta && letta.id === id ? letta.nome : null;
}

function Vista({ s, gioco, barra }: PropsVista<DomandaValuta, ClasseValuta, EsitoValuta>) {
  const esito = s.fase === 'esito' ? s.esito : null;
  const analisi = esito?.analisi;
  const uci = analisi?.linea[0];
  const apertura = analisi?.apertura ?? null;
  const nome = useApertura(apertura);
  const muove = testo(s.domanda.tocca === 'w' ? 'colore.muoveBianco' : 'colore.muoveNero');

  // Tastiera (DESIGN_V3 4.28): 1, 2, 3.
  useEffect(() => {
    const giu = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || pannelloAperto()) return;
      const scelta = RISPOSTE[['1', '2', '3'].indexOf(e.key)];
      if (scelta) gioco.rispondi(scelta[0]);
    };
    window.addEventListener('keydown', giu);
    return () => window.removeEventListener('keydown', giu);
  }, [gioco]);

  const valore = esito ? testoValutazione({ cp: esito.cp }) : '';
  // La frase per chi legge lo schermo segue la classe del gioco: +0,2 qui è «pari».
  const detta = esito
    ? esito.giusta === 'pari'
      ? testo('valutazione.pari', { valore })
      : testo('valutazione.nome', { valore, colore: testo(esito.giusta === 'bianco' ? 'colore.bianco' : 'colore.nero') })
    : '';
  const annuncio = esito ? `${testo(esito.chiave)}. ${detta}.` : '';

  return (
    <>
      {barra()}
      <Campo
        fen={s.domanda.fen} turno={`${muove}.`}
        frecce={uci ? [{ da: uci.slice(0, 2), a: uci.slice(2, 4), tipo: 'maestro' }] : []}
      />
      <div class="gioco-sotto">
        {!esito ? (
          <>
            <p class="gioco-turno" data-testid="valuta-turno"><span class={`gioco-colore gioco-colore-${s.domanda.tocca}`} aria-hidden="true" />{muove}</p>
            <h2 class="gioco-domanda">{testo('valuta.domanda')}</h2>
            <div class="valuta-scelte" role="group" aria-label={testo('valuta.domanda')}>
              {RISPOSTE.map(([classe, chiave], i) => (
                <button key={classe} type="button" aria-keyshortcuts={String(i + 1)} onClick={() => gioco.rispondi(classe)} data-testid={`valuta-${classe}`}>
                  <span class={`gioco-colore gioco-colore-${classe}`} aria-hidden="true" />
                  {testo(chiave)}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div class="valuta-esito" data-testid="valuta-esito">
              <Timbro tipo={TIMBRI[esito.risultato]} parola={testo(esito.chiave)} />
              <p class="valuta-numero" aria-hidden="true">{valore}</p>
              <div class="valuta-barra" aria-hidden="true">
                <BarraValutazione valutazione={{ cp: esito.cp }} direzione="orizzontale" sottile numero={false} />
              </div>
              <p class="gioco-nota" role="status" data-testid="valuta-nota">
                {analisi === null ? testo('stato.analisiMancante') : analisi === undefined ? testo('stato.caricamento') : ''}
              </p>
            </div>
            <div class="valuta-azioni">
              {nome && <Pulsante variante="testuale" href={`#/esplora/${apertura}`}>{testo('valuta.apri', { nome })}</Pulsante>}
              <Pulsante variante="primario" largo onClick={() => gioco.avanti()} data-principale="">{testo('comune.avanti')}</Pulsante>
            </div>
          </>
        )}
        <p class="solo-lettori" role="status" data-testid="gioco-annuncio">{annuncio}</p>
      </div>
    </>
  );
}
