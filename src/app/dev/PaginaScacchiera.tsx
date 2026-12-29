// Pagina di prova della scacchiera: SOLO sviluppo e test e2e (vedi main.tsx). Non è nella build di produzione.
// Indirizzo: /scacchi-aperture/?dev=scacchiera  (facoltativi: &fen=<FEN con _ al posto degli spazi>&lato=nero&stile=classico)
import { useState } from 'preact/hooks';
import { Scacchiera } from '../../ui/Scacchiera';
import type { CerchioScacchiera, EsitoLinea, FrecciaScacchiera, MossaUtente, Orientamento, StileScacchiera } from '../../board';
import { latoAlTratto } from '../../board/logica';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const STILI: StileScacchiera[] = ['prato', 'classico', 'contrasto'];
const NOMI_STILI: Record<StileScacchiera, string> = { prato: 'Prato', classico: 'Classico', contrasto: 'Alto contrasto' };

const SECONDARIO = { border: '1.5px solid var(--colore-bordo-controlli)', background: 'transparent', color: 'var(--colore-testo)' };

function leggi() {
  const q = new URLSearchParams(window.location.search);
  const fen = (q.get('fen') ?? INIZIALE).replace(/_/g, ' ');
  const lato: Orientamento = q.get('lato') === 'nero' ? 'nero' : 'bianco';
  const stile = (STILI as string[]).includes(q.get('stile') ?? '') ? (q.get('stile') as StileScacchiera) : 'prato';
  return { fen, lato, stile };
}

// Segni di prova (solo sviluppo): dalla posizione iniziale.
const FRECCE_PROVA: FrecciaScacchiera[] = [
  { da: 'e2', a: 'e4', tipo: 'giusta' },
  { da: 'd2', a: 'd4', tipo: 'errore' },
  { da: 'g1', a: 'f3', tipo: 'alternativa' },
];
const CERCHI_PROVA: CerchioScacchiera[] = [
  { casa: 'e5', tipo: 'giusta' },
  { casa: 'c6', tipo: 'errore' },
  { casa: 'f6', tipo: 'alternativa' },
];
const LINEA_PROVA = ['e2e4', 'e7e5', 'g1f3', 'b8c6'];

export function PaginaScacchiera() {
  const iniziale = leggi();
  const [fen, setFen] = useState(iniziale.fen);
  const [lato, setLato] = useState<Orientamento>(iniziale.lato);
  const [stile, setStile] = useState<StileScacchiera>(iniziale.stile);
  const [bloccata, setBloccata] = useState(() => new URLSearchParams(window.location.search).get('bloccata') === '1');
  const [mossa, setMossa] = useState<MossaUtente | null>(null);
  const [mostra, setMostra] = useState<string | undefined>(undefined);
  const q = new URLSearchParams(window.location.search);
  const [segni, setSegni] = useState(q.get('segni') === '1');
  const [suoni, setSuoni] = useState(q.get('suoni') === '1');
  const [disegna, setDisegna] = useState(q.get('disegna') === '1');
  const [linea, setLinea] = useState<{ id: number; mosse: string[] } | undefined>(undefined);
  const [passi, setPassi] = useState(0);
  const [esito, setEsito] = useState<EsitoLinea | 'in corso' | 'nessuna'>('nessuna');

  const due = q.get('due') === '1';
  const seguiPassi = q.get('segui') === '1'; // prova: il genitore segue i passi e aggiorna `fen`

  return (
    <main class="dev-scacchiera" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 0 16px' }}>
      <h1 id="titolo-pagina" style={{ font: '700 20px/28px var(--font)', margin: '8px 16px' }}>Prova della scacchiera</h1>
      <Scacchiera
        fen={fen}
        orientamento={lato}
        bloccata={bloccata}
        modoDisegna={disegna}
        stile={stile}
        ultimaMossa={mossa?.uci}
        mossaDaMostrare={mostra}
        frecce={segni ? FRECCE_PROVA : undefined}
        cerchi={segni ? CERCHI_PROVA : undefined}
        lineaDaMostrare={linea}
        onPassoLinea={(i, _uci, f) => {
          setPassi(i + 1);
          if (seguiPassi) setFen(f);
        }}
        onLineaFinita={(e, n) => {
          setEsito(e);
          setPassi(n);
        }}
        suoni={suoni}
        onMossa={(m) => {
          if (new URLSearchParams(window.location.search).has('rifiuta')) return false; // prova: chi usa la scacchiera non accetta la mossa
          setMossa(m);
          setFen(m.fenDopo);
        }}
      />
      {due && <Scacchiera fen={INIZIALE} orientamento="bianco" etichetta="Seconda scacchiera" />}
      <div style={{ padding: '0 16px', display: 'grid', gap: '8px', marginTop: '12px' }}>
        <p data-testid="tratto" style={{ margin: 0 }}>Al tratto: {latoAlTratto(fen)}</p>
        <p data-testid="ultima" style={{ margin: 0 }}>
          Mossa giocata: <span data-testid="san">{mossa ? mossa.san : 'nessuna'}</span>
          {mossa && <span data-testid="uci"> ({mossa.uci})</span>}
        </p>
        <p data-testid="linea-stato" style={{ margin: 0 }}>
          Linea: {esito}, passi {passi}
        </p>
        <p data-testid="fen" style={{ margin: 0, fontSize: '14px', wordBreak: 'break-all' }}>{fen}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" class="pulsante" style={SECONDARIO} onClick={() => setLato(lato === 'bianco' ? 'nero' : 'bianco')}>
            Gira la scacchiera
          </button>
          <button type="button" class="pulsante" style={SECONDARIO} aria-pressed={bloccata} onClick={() => setBloccata(!bloccata)}>
            {bloccata ? 'Sblocca' : 'Blocca'}
          </button>
          <button
            type="button"
            class="pulsante" style={SECONDARIO}
            onClick={() => {
              // Prova: blocco e cambio posizione nello stesso aggiornamento (dopo 1.e4).
              setBloccata(true);
              setMossa(null);
              setFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1');
            }}
          >
            Blocca e cambia posizione
          </button>
          <button
            type="button"
            class="pulsante" style={SECONDARIO}
            onClick={() => {
              setFen(iniziale.fen);
              setMossa(null);
              setMostra(undefined);
            }}
          >
            Ricomincia
          </button>
          <button
            type="button"
            class="pulsante" style={SECONDARIO}
            onClick={() => {
              setMostra('e2e4');
            }}
          >
            Mostra e2e4
          </button>
          <button type="button" class="pulsante" style={SECONDARIO} aria-pressed={segni} onClick={() => setSegni(!segni)}>
            Frecce e cerchi
          </button>
          <button type="button" class="pulsante" style={SECONDARIO} aria-pressed={disegna} onClick={() => setDisegna(!disegna)}>
            Disegna
          </button>
          <button
            type="button"
            class="pulsante" style={SECONDARIO}
            onClick={() => {
              setPassi(0);
              setEsito('in corso');
              setLinea({ id: (linea?.id ?? 0) + 1, mosse: LINEA_PROVA });
            }}
          >
            Anima linea
          </button>
          <button
            type="button"
            class="pulsante" style={SECONDARIO}
            onClick={() => {
              setPassi(0);
              setEsito('in corso');
              setLinea({ id: (linea?.id ?? 0) + 1, mosse: ['e2e4', 'e2e4'] });
            }}
          >
            Linea con mossa illegale
          </button>
          <button type="button" class="pulsante" style={SECONDARIO} onClick={() => setLinea(undefined)}>
            Ferma linea
          </button>
          <label style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', minHeight: '44px' }}>
            <input type="checkbox" checked={suoni} onChange={(e) => setSuoni(e.currentTarget.checked)} />
            Suoni
          </label>
          <label style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
            Stile
            <select value={stile} onChange={(e) => setStile(e.currentTarget.value as StileScacchiera)} style={{ minHeight: '44px' }}>
              {STILI.map((s) => (
                <option key={s} value={s}>{NOMI_STILI[s]}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </main>
  );
}
