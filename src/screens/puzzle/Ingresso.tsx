// L'ingresso di «Puzzle» (DESIGN_V3 4.10) e le due scelte senza punteggio: un tema, le mie aperture.
import { testo } from '../../testi';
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

function Voce({ nome, dato, onClick, testid }: { nome: string; dato?: number; onClick: () => void; testid?: string }) {
  return (
    <li>
      <button type="button" class="pz-voce" onClick={onClick} data-testid={testid}>
        <span class="pz-voce-nome">{nome}</span>
        {dato !== undefined && <span class="pz-voce-dato">{dato}</span>}
        <Icona nome="avanti" dimensione={20} />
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
  carico: boolean;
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
        <Pulsante variante="primario" largo inCorso={p.carico} onClick={p.onRisolvi} data-testid="puz-inizia">{testo('puzzle.risolvi')}</Pulsante>
        <ul class="pz-voci">
          <Voce nome={testo('puzzle.tema')} onClick={p.onTema} testid="puz-tema" />
          {p.conAperture && <Voce nome={testo('puzzle.mieAperture')} onClick={p.onAperture} testid="puz-aperture" />}
          {p.sbagliati > 0 && <Voce nome={testo('puzzle.sbagliati')} dato={p.sbagliati} onClick={p.onSbagliati} testid="puz-sbagliati" />}
        </ul>
      </div>
    </>
  );
}

interface PropsScelta {
  titolo: string;
  voci: readonly { id: string; nome: string; originale?: string }[];
  onScegli: (id: string) => void;
  onIndietro: () => void;
}

export function Scelta({ titolo, voci, onScegli, onIndietro }: PropsScelta) {
  return (
    <>
      <Barra titolo={titolo} onIndietro={onIndietro} />
      <ul class="pz-voci pz-scelte">
        {voci.map((v) => (
          <li key={v.id}>
            <button type="button" class="pz-voce" onClick={() => onScegli(v.id)} data-voce={v.id}>
              <span class="pz-voce-nome">{v.nome}{v.originale !== undefined && <span class="pz-originale" lang="en">{v.originale}</span>}</span>
              <Icona nome="avanti" dimensione={20} />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
