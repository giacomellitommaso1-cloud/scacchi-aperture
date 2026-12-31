// Il riepilogo, dietro un tocco (DESIGN_V3 4.24): precisione, conteggi delle mie mosse, dove sono uscito dal repertorio
// e «Allena gli errori». Non scrive mai in `cards` o `reviews`: gli esercizi nascono solo dal pulsante.
import { useEffect, useMemo, useState } from 'preact/hooks';
import { impostazioni } from '../../app/impostazioni';
import { apriStorage } from '../../app/archivio';
import type { PartitaValutata, PosizioneAnalizzata } from '../../core/analisi';
import { uciToSan } from '../../core/chess';
import type { ImportedGame, Mistake } from '../../core/model/types';
import { dati } from '../../data';
import { creaEsercizi, erroriDaProporre } from '../../partite/errori';
import { testo, type ChiaveTesto } from '../../testi';
import type { UscitaRepertorio } from '../../trainer/uscita';
import { Pulsante } from '../../ui/Componenti';
import { MossaSan } from '../../ui/MossaSan';
import { descriviSan, type Notazione } from '../../ui/notazione';
import { aperturaDi, caricaAperture } from '../partite/dati';
import { eErrore, nomeGiudizio } from './vista-dati';

/** Una frase con la mossa al posto di `{mossa}`, disegnata nella notazione scelta. */
export function ConMossa({ chiave, fen, uci, notazione }: { chiave: ChiaveTesto; fen: string; uci: string; notazione: Notazione }) {
  const [prima, dopo] = testo(chiave, { mossa: '\u0000' }).split('\u0000');
  const san = uciToSan(fen, uci);
  return <>{prima}<span aria-hidden="true"><MossaSan san={san} notazione={notazione} /></span><span class="solo-lettori">{descriviSan(san)}</span>{dopo}</>;
}

interface Props {
  partita: ImportedGame;
  valutata: PartitaValutata;
  positions: readonly PosizioneAnalizzata[];
  completa: boolean;
  uscita: { u: UscitaRepertorio; repertorio: string | undefined } | null;
  onGira: () => void;
}

/** La posizione dopo la mossa dell'avversario: si apre in Esplora, con la linea della partita nella cronologia. */
function VediPosizione({ partita, u }: { partita: ImportedGame; u: Extract<UscitaRepertorio, { tipo: 'avversario' }> }) {
  const [apertura, setApertura] = useState<string | null | undefined>(undefined);
  const mosse = useMemo(() => partita.moves.slice(0, u.ply + 1), [partita, u]);
  useEffect(() => {
    let vivo = true;
    (async () => {
      const [record, aperture] = await Promise.all([dati().posizione(u.dopo.key), caricaAperture()]);
      const a = record ? aperturaDi(mosse, aperture.perChiave) : undefined;
      if (vivo) setApertura(a?.id ?? null);
    })().catch(() => { if (vivo) setApertura(null); });
    return () => { vivo = false; };
  }, [u]);
  if (apertura === undefined) return null;
  if (apertura === null) return <p class="ana-nota">{testo('stato.analisiMancante')}</p>;
  const indirizzo = `#/esplora/${apertura}/posizione`;
  return (
    <Pulsante
      onClick={() => {
        // `replace` lascia la voce del foglio a Posizione; lo stato dice a quale linea aprirsi.
        window.location.replace(indirizzo);
        window.history.replaceState({ posizione: { mosse, i: mosse.length } }, '');
      }}
    >
      {testo('analisi.vediPosizione')}
    </Pulsante>
  );
}

export function Riepilogo({ partita, valutata, positions, completa, uscita, onGira }: Props) {
  const notazione = impostazioni.value.notazione;
  const [archivio, setArchivio] = useState<{ esercizi: Mistake[]; schede: Set<string> } | null>(null);
  const [creo, setCreo] = useState(false);
  const [fallito, setFallito] = useState(false);
  useEffect(() => {
    let vivo = true;
    (async () => {
      const storage = await apriStorage();
      const [esercizi, schede] = await Promise.all([storage.mistakes.list(), storage.cards.list()]);
      if (vivo) setArchivio({ esercizi, schede: new Set(schede.filter((c) => !c.deleted).map((c) => c.id)) });
    })().catch(() => { if (vivo) setFallito(true); });
    return () => { vivo = false; };
  }, []);

  const proposti = useMemo(
    () => (archivio
      ? erroriDaProporre(partita, { gameId: partita.id, formatVersion: 1, engine: '', analyzedAt: '', complete: completa, positions: [...positions] }, archivio.esercizi)
      : []),
    [archivio, positions],
  );
  const giaCreati = archivio?.esercizi.some((m) => !m.deleted && m.gameId === partita.id) ?? false;
  const mie = valutata.mosse.filter((m) => m.chi === partita.myColor);
  // Conteggi per nome: gli errori non certi stanno nella loro riga.
  const conteggi = (['analisi.grave', 'analisi.errore', 'analisi.erroreProvvisorio', 'analisi.daControllare', 'analisi.imprecisione'] as const)
    .map((k) => ({ k, n: mie.filter((m) => nomeGiudizio(m) === k).length }))
    .filter((x) => x.n > 0);
  const precisione = valutata.precisione[partita.myColor];
  const u = uscita?.u;

  const allena = async () => {
    if (creo) return;
    setCreo(true);
    setFallito(false);
    try {
      if (proposti.length) await creaEsercizi(await apriStorage(), proposti);
      window.location.replace('#/errori-miei');
    } catch {
      setFallito(true);
      setCreo(false);
    }
  };

  return (
    <div class="ana-riepilogo" data-testid="ana-riepilogo">
      <dl class="ana-conti">
        <div class="ana-precisione">
          <dt>{testo('analisi.precisione')}</dt>
          <dd data-testid="ana-precisione">{precisione === null ? '—' : testo('analisi.circa', { n: Math.round(precisione) })}</dd>
        </div>
        {conteggi.map(({ k, n }) => <div key={k}><dt>{testo(k)}</dt><dd>{n}</dd></div>)}
      </dl>
      {completa && !mie.some(eErrore) && <p data-testid="ana-nessun-errore">{testo('analisi.nessunErrore')}</p>}

      {u && u.tipo !== 'partita-finita' && (
        <section class="ana-uscita" data-testid="ana-uscita">
          {u.tipo !== 'linea-finita' && <p class="ana-nota">{testo('analisi.allaMossa', { n: u.mossa })}</p>}
          {u.tipo === 'mia' && (
            <>
              <p><ConMossa chiave="analisi.fuoriMia" fen={u.fen} uci={u.attesa} notazione={notazione} /></p>
              {archivio && (archivio.schede.has(u.cardId)
                ? <Pulsante href={`#/allenamento?modo=ripassa&scheda=${encodeURIComponent(u.cardId)}`}>{testo('analisi.allenaPosizione')}</Pulsante>
                : uscita!.repertorio && <Pulsante href={`#/allenamento?repertorio=${encodeURIComponent(uscita!.repertorio)}&modo=impara`}>{testo('scheda.impara')}</Pulsante>)}
            </>
          )}
          {u.tipo === 'avversario' && (
            <>
              <p><ConMossa chiave="analisi.fuoriAvversario" fen={u.fen} uci={u.giocata} notazione={notazione} /></p>
              <VediPosizione partita={partita} u={u} />
            </>
          )}
          {u.tipo === 'linea-finita' && <p>{testo('analisi.fineLinea')}</p>}
        </section>
      )}

      {fallito && <p class="ana-guasto" role="alert">{testo('stato.nonSalvato')}</p>}
      {(proposti.length > 0 || giaCreati) && (
        <Pulsante variante="primario" inCorso={creo} onClick={() => { void allena(); }} data-testid="ana-allena">{testo('analisi.allenaErrori')}</Pulsante>
      )}
      <div class="ana-riepilogo-fondo">
        <Pulsante variante="testuale" onClick={onGira}>{testo('comune.giraScacchiera')}</Pulsante>
      </div>
      {mie.some((m) => m.giudizio === 'ottima' || m.giudizio === 'buona') && <p class="ana-nota">{testo('analisi.nota')}</p>}
    </div>
  );
}
