// Pagina di prova del motore: SOLO sviluppo e test e2e (vedi main.tsx). Non è nella build di produzione.
// Indirizzo: /scacchi-aperture/?dev=motore  (facoltativi: &fen=<FEN con _ al posto degli spazi>,
// &totale=<ms> limite totale, &profondita=<n> profondità massima (0 non vuol dire «predefinita»: sotto la minima il motore dà «analisi non disponibile»),
// &minima=<n> profondità minima, &motore=auto per la scelta automatica completo/lite)
// In fondo ci sono i controlli del motore completo (V1-063): stato, scarica, annulla, rimuovi.
import { useEffect, useRef, useState } from 'preact/hooks';
import { creaMotore, formattaMb, MESSAGGI_ERRORE, MESSAGGI_NON_DISPONIBILE } from '../../engine';
import type { EsitoAnalisi, Motore, StatoMotoreCompleto } from '../../engine';
import { gestoreMotoreCompleto, motoreAutomatico } from '../motore-completo';

const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const SECONDARIO = { border: '1.5px solid var(--colore-bordo-controlli)', background: 'transparent', color: 'var(--colore-testo)' };

const MOTIVI: Record<string, string> = {
  'tempo-scaduto': 'tempo scaduto',
  'profondita-insufficiente': 'profondità insufficiente',
  annullata: 'annullata',
  'posizione-non-valida': 'posizione non valida',
  'senza-risultato': 'nessun risultato',
  errore: 'errore',
};

export function PaginaMotore() {
  const q = new URLSearchParams(window.location.search);
  const fen = (q.get('fen') ?? INIZIALE).replace(/_/g, ' ');
  const numero = (nome: string) => (q.has(nome) && Number.isFinite(Number(q.get(nome))) ? Number(q.get(nome)) : undefined);
  const motore = useRef<Motore | null>(null);
  const [stato, setStato] = useState<'ferma' | 'in corso'>('ferma');
  const [esito, setEsito] = useState<EsitoAnalisi | null>(null);
  const [durata, setDurata] = useState<number | null>(null);
  const [fotogrammi, setFotogrammi] = useState(0);
  const [pausaMax, setPausaMax] = useState(0);
  const [clic, setClic] = useState(0);
  const [completo, setCompleto] = useState<StatoMotoreCompleto | null>(null);
  const [esitoDownload, setEsitoDownload] = useState('');

  // Stato del motore completo: letto all'apertura e a ogni cambiamento.
  useEffect(() => {
    const g = gestoreMotoreCompleto();
    const smetti = g.osserva(setCompleto);
    void g.stato();
    return smetti;
  }, []);

  // Contatore di fotogrammi e pausa più lunga tra due fotogrammi: se il motore bloccasse l'interfaccia, salirebbe.
  useEffect(() => {
    let fermo = false;
    let ultimo = performance.now();
    let n = 0;
    let max = 0;
    const passo = (t: number) => {
      if (fermo) return;
      max = Math.max(max, t - ultimo);
      ultimo = t;
      n++;
      if (n % 5 === 0) {
        setFotogrammi(n);
        setPausaMax(Math.round(max));
      }
      requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    return () => {
      fermo = true;
      motore.current?.termina();
    };
  }, []);

  async function analizza() {
    motore.current ??= q.get('motore') === 'auto' ? motoreAutomatico({ avvioMaxMs: numero('avvio') }) : creaMotore();
    setStato('in corso');
    setEsito(null);
    const t0 = performance.now();
    const opzioni = { totaleMs: numero('totale'), maxDepth: numero('profondita'), minDepth: numero('minima') };
    const e = await motore.current.analizza(fen, Object.fromEntries(Object.entries(opzioni).filter(([, v]) => v !== undefined)));
    setDurata(Math.round(performance.now() - t0));
    setEsito(e);
    setStato('ferma');
  }

  const ev = esito?.tipo === 'ok' ? esito.evaluation : null;
  const linea = ev?.pvs[0];
  return (
    <main style={{ maxWidth: '640px', margin: '0 auto', padding: '0 16px 16px' }}>
      <h1 id="titolo-pagina" style={{ font: '700 20px/28px var(--font)', margin: '8px 0' }}>Prova del motore</h1>
      <p data-testid="fen" style={{ wordBreak: 'break-all' }}>{fen}</p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button type="button" class="pulsante" disabled={stato === 'in corso'} onClick={() => void analizza()}>Analizza</button>
        <button type="button" class="pulsante" style={SECONDARIO} onClick={() => motore.current?.annulla()}>Annulla</button>
        <button type="button" class="pulsante" style={SECONDARIO} onClick={() => setClic(clic + 1)}>Contatore: {clic}</button>
      </div>
      <p data-testid="stato">Stato: {stato}</p>
      <p data-testid="fotogrammi">Fotogrammi: {fotogrammi}</p>
      <p data-testid="pausa-max">Pausa massima: {pausaMax} ms</p>
      {esito && (
        <section aria-live="polite">
          {ev && linea ? (
            <>
              <p data-testid="esito">Analisi pronta</p>
              <p data-testid="profondita">Profondità: {ev.depth}</p>
              <p data-testid="punteggio">Punteggio (Bianco): {linea.cp !== undefined ? `cp ${linea.cp}` : `matto ${linea.mate}`}</p>
              <p data-testid="linea">Linea: {linea.moves.join(' ')}</p>
              <p data-testid="fonte">Motore: {ev.src}</p>
            </>
          ) : (
            <p data-testid="esito">
              Analisi non disponibile<span data-testid="motivo"> ({MOTIVI[esito.tipo === 'non-disponibile' ? esito.motivo : ''] ?? ''})</span>
            </p>
          )}
          <p data-testid="durata">Durata: {durata} ms</p>
        </section>
      )}
      <section aria-labelledby="titolo-completo" style={{ marginTop: '16px' }}>
        <h2 id="titolo-completo" style={{ font: '700 16px/24px var(--font)', margin: '8px 0' }}>Motore completo</h2>
        <p data-testid="completo-stato">Stato: {completo ? completo.stato : '...'}{completo?.inCorso ? ' (download attivo)' : ''}</p>
        <p data-testid="completo-disponibile">{completo ? (completo.disponibile ? 'Disponibile' : `Non disponibile (${completo.motivoNonDisponibile})`) : ''}</p>
        <p data-testid="completo-messaggio">
          {completo?.errore ? MESSAGGI_ERRORE[completo.errore] : completo?.motivoNonDisponibile ? MESSAGGI_NON_DISPONIBILE[completo.motivoNonDisponibile] : ''}
        </p>
        <p data-testid="completo-avanzamento">
          {completo && completo.byteTotali > 0 ? `${formattaMb(completo.byteScaricati)} di ${formattaMb(completo.byteTotali)} MB, pezzi ${completo.pezziPresenti.length} di ${completo.pezziTotali}` : ''}
        </p>
        <p data-testid="completo-esito">{completo?.errore ? `Errore: ${completo.errore}` : esitoDownload}</p>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" class="pulsante" onClick={() => { setEsitoDownload(''); void gestoreMotoreCompleto().avvia().then((e) => setEsitoDownload(e.tipo)); }}>Scarica motore completo</button>
          <button type="button" class="pulsante" style={SECONDARIO} onClick={() => gestoreMotoreCompleto().annulla()}>Annulla download</button>
          <button type="button" class="pulsante" style={SECONDARIO} onClick={() => { setEsitoDownload(''); void gestoreMotoreCompleto().rimuovi(); }}>Rimuovi motore completo</button>
        </div>
      </section>
    </main>
  );
}
