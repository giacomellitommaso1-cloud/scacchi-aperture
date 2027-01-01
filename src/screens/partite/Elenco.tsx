// Le partite salvate sul dispositivo. Dei giocatori non si salva il nome (SPEC_ANALISI 6.3): l'avversario è il punteggio.
import type { ComponentChildren } from 'preact';
import { useMemo, useState } from 'preact/hooks';
import { impostazioni } from '../../app/impostazioni';
import { apriStorage } from '../../app/archivio';
import type { GameAnalysis, ImportedGame } from '../../core/model/types';
import { testo, type ChiaveTesto } from '../../testi';
import { Pulsante, PulsanteIcona, StatoCaricamento, StatoErrore } from '../../ui/Componenti';
import { Icona } from '../../ui/Icona';
import { Dialogo } from '../../ui/Sovrapposti';
import { StatoVuoto } from '../../ui/StatoVuoto';
import { TitoloPagina } from '../../ui/Titoli';
import { mostraToast } from '../../ui/toast';
import { famiglieItaliane, Nome, nomeMostrato } from '../nomi-aperture';
import { useDati } from '../usa-dati';
import { aperturaDi, cadenzaDi, caricaAperture, dataDi, esitoDi, indirizzoAnalisi, statoAnalisi, type Aperture } from './dati';
import { dimenticaRicerche, Importa } from './Importa';

/** Righe disegnate alla volta: apertura e precisione si calcolano solo per queste. */
const A_VOLTA = 30;
/** Quante se ne vedevano: tornando dall'analisi l'elenco è lungo come prima. */
let mostrateUltime = A_VOLTA;

type FiltroEsito = 'tutti' | 'vinta' | 'persa' | 'patta';
type FiltroColore = 'tutti' | 'w' | 'b';
const ESITI: readonly [FiltroEsito, ChiaveTesto][] = [
  ['tutti', 'partite.tuttiRisultati'], ['vinta', 'partite.vinte'], ['persa', 'partite.perse'], ['patta', 'partite.patte'],
];
const COLORI: readonly [FiltroColore, ChiaveTesto][] = [['tutti', 'partite.colori'], ['w', 'colore.bianco'], ['b', 'colore.nero']];

const quando = (g: ImportedGame): string => g.playedAt ?? g.createdAt;

async function carica() {
  const storage = await apriStorage();
  const [partite, analisi, meta] = await Promise.all([storage.games.list(), storage.analyses.list(), storage.meta.get()]);
  return {
    partite: partite.filter((g) => !g.deleted).sort((a, b) => quando(b).localeCompare(quando(a))),
    analisi: new Map(analisi.map((a) => [a.gameId, a])),
    nomi: Object.keys(meta.accounts ?? {}).length > 0,
    aperture: await caricaAperture(),
  };
}

function Riga({ g, analisi, aperture, onTogli }: { g: ImportedGame; analisi: GameAnalysis | undefined; aperture: Aperture; onTogli: () => void }) {
  const apertura = useMemo(() => aperturaDi(g.moves, aperture.perChiave), [g, aperture]);
  const stato = useMemo(() => statoAnalisi(g, analisi), [g, analisi, testo('partite.titolo')]);
  const esito = esitoDi(g);
  const cadenza = cadenzaDi(g);
  return (
    <li class="partita">
      <a class="partita-apri" href={indirizzoAnalisi(g.id)}>
        <span class="partita-testa">
          <span class={`partita-esito partita-${esito}`}>
            {esito === 'senzaEsito' ? <><span aria-hidden="true">–</span><span class="solo-lettori">{testo('partite.senzaEsito')}</span></> : testo(`partite.${esito}`)}
          </span>
          <span class={`partita-colore partita-colore-${g.myColor}`} title={testo(g.myColor === 'w' ? 'partite.conBianco' : 'partite.conNero')}>
            <span class="solo-lettori">{testo(g.myColor === 'w' ? 'partite.conBianco' : 'partite.conNero')}</span>
          </span>
          <span class="partita-avversario">{g.oppElo ? testo('partite.avversario', { elo: g.oppElo }) : testo('partite.avversarioSenza')}</span>
        </span>
        {apertura && <span class="partita-apertura" data-dato><Nome n={nomeMostrato(apertura, famiglieItaliane(aperture.elenco))} /></span>}
        <span class="partita-coda">
          {g.playedAt && <span data-dato>{dataDi(g.playedAt)}</span>}
          {cadenza && <span data-dato>{cadenza}</span>}
          <span>{stato}</span>
        </span>
      </a>
      <PulsanteIcona icona="chiudi" etichetta={testo('partite.togli')} onClick={onTogli} />
    </li>
  );
}

export function Elenco({ pc }: { pc: boolean }) {
  const { esito, riprova } = useDati(carica, []);
  const [filtroEsito, setFiltroEsito] = useState<FiltroEsito>('tutti');
  const [filtroColore, setFiltroColore] = useState<FiltroColore>('tutti');
  const [mostrate, setMostrate] = useState(mostrateUltime);
  const [daTogliere, setDaTogliere] = useState<ImportedGame | 'tutto' | null>(null);
  const [fallito, setFallito] = useState(false);
  /** Cambia quando si toglie qualcosa: l'importazione accanto rilegge che cosa è già salvato. */
  const [versione, setVersione] = useState(0);
  const titolo = testo('partite.titolo');
  const testa = (
    <TitoloPagina
      titolo={titolo}
      // Sul PC l'importazione è già lì accanto.
      azione={pc ? undefined : <a class="pulsante-icona" href="#/partite/importa" aria-label={testo('partite.importa')} title={testo('partite.importa')}><Icona nome="importa" /></a>}
    />
  );
  // Sul PC la pagina ha sempre la stessa forma, così l'importazione non riparte da capo mentre l'elenco si carica.
  const accanto = (lista: ComponentChildren) => (
    <div class="partite partite-pc">
      {testa}
      <Importa accanto versione={versione} />
      <div class="partite-lista">{lista}</div>
    </div>
  );
  if (esito.stato !== 'pronto') {
    const attesa = esito.stato === 'carico' ? <StatoCaricamento /> : <StatoErrore frase={esito.testo} onRiprova={riprova} />;
    return pc ? accanto(attesa) : <>{testa}{attesa}</>;
  }
  const { partite, analisi, aperture, nomi } = esito.dati;
  const filtrate = partite.filter((g) =>
    (filtroEsito === 'tutti' || esitoDi(g) === filtroEsito) && (filtroColore === 'tutti' || g.myColor === filtroColore));

  const conferma = async () => {
    const cosa = daTogliere;
    setDaTogliere(null);
    if (!cosa) return;
    try {
      const storage = await apriStorage();
      if (cosa === 'tutto') {
        await storage.games.deleteAll();
        dimenticaRicerche();
      } else await storage.games.delete(cosa.id);
      setFallito(false);
      setVersione((v) => v + 1);
      mostraToast(testo(cosa === 'tutto' ? 'partite.eliminate' : 'partite.tolta'));
      riprova();
      // La riga col fuoco sparisce: il fuoco va al titolo.
      requestAnimationFrame(() => document.getElementById('titolo-pagina')?.focus({ preventScroll: true }));
    } catch {
      setFallito(true);
    }
  };
  const cambiaMostrate = (n: number) => { mostrateUltime = n; setMostrate(n); };

  const corpo = (
    <>
      {fallito && <p class="partite-avviso" role="alert">{testo('stato.nonSalvato')}</p>}
      {!partite.length ? (
        <StatoVuoto
          maestro={impostazioni.value.maestro} frase={testo('partite.vuoto')}
          azione={pc ? undefined : <Pulsante variante="primario" href="#/partite/importa">{testo('partite.importa')}</Pulsante>}
        />
      ) : (
        <>
          {partite.length > 1 && (
            <div class="partite-filtri">
              <select aria-label={testo('partite.risultato')} value={filtroEsito} onChange={(e) => { setFiltroEsito(e.currentTarget.value as FiltroEsito); cambiaMostrate(A_VOLTA); }}>
                {ESITI.map(([v, k]) => <option key={v} value={v}>{testo(k)}</option>)}
              </select>
              <select aria-label={testo('imp.colore')} value={filtroColore} onChange={(e) => { setFiltroColore(e.currentTarget.value as FiltroColore); cambiaMostrate(A_VOLTA); }}>
                {COLORI.map(([v, k]) => <option key={v} value={v}>{testo(k)}</option>)}
              </select>
            </div>
          )}
          <p class="solo-lettori" role="status">{filtroEsito !== 'tutti' || filtroColore !== 'tutti' ? testo('partite.trovate', { n: filtrate.length }) : ''}</p>
          {!filtrate.length && <p>{testo('partite.nessunaFiltro')}</p>}
          <ul class="elenco-partite">
            {filtrate.slice(0, mostrate).map((g) => (
              <Riga key={g.id} g={g} analisi={analisi.get(g.id)} aperture={aperture} onTogli={() => setDaTogliere(g)} />
            ))}
          </ul>
          {filtrate.length > mostrate && <Pulsante onClick={() => cambiaMostrate(mostrate + A_VOLTA)}>{testo('partite.mostra')}</Pulsante>}
        </>
      )}
      {(partite.length > 0 || nomi) && (
        <p class="partite-fondo"><Pulsante variante="testuale" onClick={() => setDaTogliere('tutto')}>{testo('partite.eliminaTutto')}</Pulsante></p>
      )}
      <Dialogo
        aperto={daTogliere !== null}
        titolo={testo(daTogliere === 'tutto' ? 'partite.eliminaTitolo' : 'partite.togliTitolo')}
        frase={testo(daTogliere === 'tutto' ? 'partite.eliminaFrase' : 'partite.togliFrase')}
        etichettaConferma={testo(daTogliere === 'tutto' ? 'partite.elimina' : 'aperture.togli')}
        etichettaAnnulla={testo('comune.annulla')}
        pericolo
        onConferma={() => { void conferma(); }}
        onAnnulla={() => setDaTogliere(null)}
      />
    </>
  );
  return pc ? accanto(corpo) : <div class="partite">{testa}{corpo}</div>;
}
