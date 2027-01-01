// L'ingresso di «Puzzle» (DESIGN_V3 4.10) e le due scelte senza punteggio: un tema, le mie aperture.
import { linguaAttiva, testo } from '../../testi';
import type { PuntoStoria, PunteggioAttuale } from '../../puzzles';
import { Pulsante } from '../../ui/Componenti';
import { Icona } from '../../ui/Icona';
import { Barra, TitoloPagina } from '../../ui/Titoli';

/** Quanti puzzle con punteggio entrano nel grafico. */
const PUNTI_GRAFICO = 40;

function Grafico({ storia }: { storia: readonly PuntoStoria[] }) {
  const y = storia.slice(-PUNTI_GRAFICO).map((p) => p.punteggio);
  if (y.length < 2) return null;
  const min = Math.min(...y);
  const largo = Math.max(1, Math.max(...y) - min);
  const punti = y.map((v, i) => `${(i / (y.length - 1)) * 100},${34 - ((v - min) / largo) * 32}`).join(' ');
  return (
    <svg class="pz-grafico" viewBox="0 0 100 36" preserveAspectRatio="none" role="img" aria-label={testo('riquadro.andamentoNome', { da: y[0]!, a: y.at(-1)! })}>
      <polyline points={punti} />
    </svg>
  );
}

/** La freccia, o «Carico…» mentre la voce lavora. */
const Coda = ({ inCorso }: { inCorso: boolean }) =>
  inCorso ? <span class="pz-nota" role="status">{testo('stato.caricamento')}</span> : <Icona nome="avanti" dimensione={20} />;

/** `carico`: il comando che sta caricando; intanto gli altri non rispondono. */
function Voce({ nome, dato, onClick, testid, carico }: { nome: string; dato?: number; onClick: () => void; testid: string; carico: string | null }) {
  return (
    <li>
      <button type="button" class="pz-voce" onClick={onClick} data-testid={testid} aria-busy={carico === testid || undefined} aria-disabled={carico !== null || undefined}>
        <span class="pz-voce-nome">{nome}</span>
        {dato !== undefined && <span class="pz-voce-dato">{dato}</span>}
        <Coda inCorso={carico === testid} />
      </button>
    </li>
  );
}

interface Props {
  punteggio: PunteggioAttuale;
  storia: readonly PuntoStoria[];
  /** Puzzle diversi risolti, compresi quelli di prima (che non hanno punteggio). */
  risolti: number;
  sbagliati: number;
  conAperture: boolean;
  carico: string | null;
  onRisolvi: () => void;
  onTema: () => void;
  onAperture: () => void;
  onSbagliati: () => void;
}

export function Ingresso(p: Props) {
  return (
    <>
      <TitoloPagina titolo={testo('nav.puzzle')} />
      <div class="pz-ingresso">
        <div class="pz-testa">
          <p class="pz-grande" data-testid="puz-punti"><b>{Math.round(p.punteggio.r)}</b> <span>{testo('puzzle.punti')}</span></p>
          {p.punteggio.provvisorio && <p class="pz-provvisorio">{testo('puzzle.provvisorio')}</p>}
          <Grafico storia={p.storia} />
          {p.risolti > 0 && <p class="pz-nota" data-testid="puz-statistiche">{testo('puzzle.risolti', { n: p.risolti })}</p>}
        </div>
        <Pulsante variante="primario" largo inCorso={p.carico !== null} onClick={p.onRisolvi} data-testid="puz-inizia">{testo(p.carico === 'puz-inizia' ? 'stato.caricamento' : 'puzzle.risolvi')}</Pulsante>
        <ul class="pz-voci">
          <Voce nome={testo('puzzle.tema')} carico={p.carico} onClick={p.onTema} testid="puz-tema" />
          {p.conAperture && <Voce nome={testo('puzzle.mieAperture')} carico={p.carico} onClick={p.onAperture} testid="puz-aperture" />}
          {p.sbagliati > 0 && <Voce nome={testo('puzzle.sbagliati')} dato={p.sbagliati} carico={p.carico} onClick={p.onSbagliati} testid="puz-sbagliati" />}
        </ul>
      </div>
    </>
  );
}

/** Le difficoltà di partenza proposte, ognuna con una parola per chi non conosce i numeri; «Non lo so» vale come 1000. */
const PARTENZE = [
  [600, 'puzzle.partenza600'], [1000, 'puzzle.partenza1000'], [1400, 'puzzle.partenza1400'], [1800, 'puzzle.partenza1800'],
] as const;

/** La sola domanda del primo «Risolvi» (V2-036). */
export function Partenza({ carico, onScegli, onIndietro }: { carico: string | null; onScegli: (partenza: number, voce: string) => void; onIndietro: () => void }) {
  const lingua = linguaAttiva.value === 'en' ? 'en-GB' : 'it-IT';
  const voce = (id: string, nome: string, partenza: number, parola?: string) => (
    <li key={id}>
      <button type="button" class="pz-voce" onClick={() => onScegli(partenza, id)} data-partenza={id} aria-busy={carico === id || undefined} aria-disabled={carico !== null || undefined}>
        <span class="pz-voce-nome">{nome}</span>
        {parola !== undefined && <>{' '}<span class="pz-voce-parola">{parola}</span></>}
        <Coda inCorso={carico === id} />
      </button>
    </li>
  );
  return (
    <>
      <Barra titolo={testo('puzzle.partenza')} onIndietro={onIndietro} />
      <ul class="pz-voci pz-scelte">
        {PARTENZE.map(([n, parola]) => voce(String(n), n.toLocaleString(lingua, { useGrouping: 'always' }), n, testo(parola)))}
        {voce('non-so', testo('puzzle.nonSo'), 1000)}
      </ul>
    </>
  );
}

interface PropsScelta {
  titolo: string;
  voci: readonly { id: string; nome: string; originale?: string }[];
  onScegli: (id: string) => void;
  onIndietro: () => void;
  carico: string | null;
}

export function Scelta({ titolo, voci, carico, onScegli, onIndietro }: PropsScelta) {
  return (
    <>
      <Barra titolo={titolo} onIndietro={onIndietro} />
      <ul class="pz-voci pz-scelte">
        {voci.map((v) => (
          <li key={v.id}>
            <button type="button" class="pz-voce" onClick={() => onScegli(v.id)} data-voce={v.id} aria-busy={carico === v.id || undefined} aria-disabled={carico !== null || undefined}>
              <span class="pz-voce-nome">{v.nome}{v.originale !== undefined && <span class="pz-originale" lang="en">{v.originale}</span>}</span>
              <Coda inCorso={carico === v.id} />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
