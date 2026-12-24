// Fatti della scheda «Obiettivo e piani» sotto il testo (SPEC 3.7), per Esplora e Repertorio. Si mostra solo ciò che è nel
// record: nessuna intenzione né consiglio. I pesi sono limiti inferiori (troncati): per case e spinte non si mostrano
// percentuali né si promette un ordine. Un gruppo vuoto non si vede; l'arrocco non calcolabile, o su poche partite, si dice.
import type { ComponentChildren } from 'preact';
import { useMemo } from 'preact/hooks';
import { applicaUci, caricaPosizione } from '../core/chess';
import type { Color, PlanRecord } from '../core/model/types';
import { PLANS, PLAN_CARD } from '../core/params';
import type { CerchioScacchiera, FrecciaScacchiera } from '../board';
import { Chip } from '../ui/Componenti';
import { MossaSan } from '../ui/MossaSan';
import { etichettaMosse, type Notazione } from '../ui/notazione';
import { fenDaChiave } from '../ui/spiegazioni';
import './fatti-piano.css';

export type FattiDelPiano = Pick<PlanRecord, 'key' | 'mainLine' | 'castling' | 'pieceSquares' | 'pawnPushes' | 'structure'> & {
  /** Quota (0..1, limite inferiore) delle partite coperte dai rami su cui poggia `castling`. Assente nei dati vecchi. */
  castlingReach?: number;
};

/** Ciò che la voce toccata accende sulla scacchiera. */
export interface Evidenza {
  id: string;
  cerchi?: CerchioScacchiera[];
  frecce?: FrecciaScacchiera[];
}

export interface Voce {
  id: string;
  /** SAN con lettere internazionali: la presentazione segue la notazione scelta. */
  san: string;
  evidenza: Evidenza;
}

type PerColore<T> = Record<Color, T[]>;
const COLORI: readonly Color[] = ['w', 'b'];
const NOME: Record<Color, string> = { w: 'Bianco', b: 'Nero' };

/** Case di arrivo più frequenti di cavalli e alfieri, per colore. Un record senza colore non si mostra: non si indovina. */
export function casePezzi(pieceSquares: FattiDelPiano['pieceSquares']): PerColore<Voce> {
  const di = (colore: Color): Voce[] => pieceSquares
    .filter((p) => p.color === colore && p.weight >= PLAN_CARD.minSquareWeight)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, PLAN_CARD.pieceSquaresPerColor)
    .map((p) => {
      const id = `${colore}${p.piece}${p.square}`;
      return { id, san: `${p.piece}${p.square}`, evidenza: { id, cerchi: [{ casa: p.square, tipo: 'alternativa' }] } };
    });
  return { w: di('w'), b: di('b') };
}

/** Spinte e catture di pedone più frequenti. Il colore è la direzione della mossa: il Bianco sale di traversa. */
export function spinte(pawnPushes: FattiDelPiano['pawnPushes']): PerColore<Voce> {
  const out: PerColore<Voce> = { w: [], b: [] };
  for (const { uci } of [...pawnPushes].sort((a, b) => b.weight - a.weight)) {
    const da = uci.slice(0, 2);
    const a = uci.slice(2, 4);
    const colore: Color = Number(a[1]) > Number(da[1]) ? 'w' : 'b';
    if (out[colore].length >= PLAN_CARD.pawnPushesPerColor) continue;
    // SAN di una mossa di pedone: si legge tutta dall'UCI.
    const promozione = uci[4] ? `=${uci[4].toUpperCase()}` : '';
    const san = `${da[0] === a[0] ? '' : `${da[0]}x`}${a}${promozione}`;
    out[colore].push({ id: uci, san, evidenza: { id: uci, frecce: [{ da, a, tipo: 'alternativa' }] } });
  }
  return out;
}

export interface RigaStruttura {
  id: string;
  nome: string;
  valore: string;
  spiegazione: string;
}

/** Struttura alla fine della linea più giocata. Il colore di ogni pedone si legge dalla posizione, applicando la linea. */
export function righeStruttura(piano: Pick<FattiDelPiano, 'key' | 'mainLine' | 'structure'>): RigaStruttura[] {
  const s = piano.structure;
  const righe: RigaStruttura[] = [];
  const colonne = (l: string[]) => l.join(', ');
  if (s.openFiles.length > 0) {
    righe.push({ id: 'aperte', nome: 'Colonne aperte', valore: colonne(s.openFiles), spiegazione: 'Colonne senza pedoni.' });
  }
  const semi = COLORI.map((c) => ({ c, l: s.halfOpenFiles.filter((x) => x.startsWith(`${c}:`)).map((x) => x.slice(2)) })).filter((x) => x.l.length > 0);
  if (semi.length > 0) {
    righe.push({
      id: 'semiaperte',
      nome: 'Colonne semiaperte',
      valore: semi.map(({ c, l }) => `per il ${NOME[c]}: ${colonne(l)}`).join('; '),
      spiegazione: 'Il colore indicato non ha pedoni su quella colonna, l’avversario sì.',
    });
  }
  if (s.isolated.length + s.doubled.length + s.passed.length === 0) return righe;
  const g = caricaPosizione(piano.mainLine.reduce((fen, uci) => applicaUci(fen, uci), fenDaChiave(piano.key)));
  const perColore = (case_: string[]): string => COLORI.map((c) => {
    const l = case_.filter((casa) => {
      const p = g.get(casa as never) as { type: string; color: string } | undefined;
      return p?.type === 'p' && p.color === c;
    });
    return l.length > 0 ? `${NOME[c]} ${l.join(', ')}` : '';
  }).filter(Boolean).join('; ');
  for (const [id, nome, case_, spiegazione] of [
    ['isolati', 'Pedoni isolati', s.isolated, 'Senza pedoni dello stesso colore sulle colonne vicine.'],
    ['doppiati', 'Pedoni doppiati', s.doubled, 'Due o più pedoni dello stesso colore sulla stessa colonna.'],
    ['passati', 'Pedoni passati', s.passed, 'Nessun pedone avversario davanti, sulla stessa colonna o su quelle vicine.'],
  ] as const) {
    const valore = perColore(case_);
    if (valore) righe.push({ id, nome, valore, spiegazione });
  }
  return righe;
}

/** La quota a parole, senza percentuali: vale solo sui rami che arrivano in fondo, che possono essere pochi. */
export function quotaAParole(q: number): string {
  return q >= 0.95 ? 'quasi sempre' : q >= 0.7 ? 'molto spesso' : q > 0.5 ? 'più di una volta su due'
    : q >= 0.3 ? 'a volte' : q >= 0.05 ? 'di rado' : 'quasi mai';
}

interface Props {
  piano: FattiDelPiano;
  notazione: Notazione;
  /** Voce accesa sulla scacchiera. */
  evidenza: Evidenza | null;
  /** Tocco su una voce (`null`: si spegne). */
  onEvidenzia: (e: Evidenza | null) => void;
}

function PerColori({ voci, notazione, evidenza, onEvidenzia }: { voci: PerColore<Voce> } & Omit<Props, 'piano'>) {
  return (
    <>
      {COLORI.filter((c) => voci[c].length > 0).map((c) => (
        <div key={c} class="fatti-riga" data-colore={c}>
          <span class="fatti-colore">{NOME[c]}</span>
          <ul class="fatti-voci" aria-label={NOME[c]}>
            {voci[c].map((v) => (
              <li key={v.id}>
                <Chip
                  selezionato={evidenza?.id === v.id}
                  etichetta={`${NOME[c]}: ${etichettaMosse([v.san], notazione)}. Mostra sulla scacchiera`}
                  onClick={() => onEvidenzia(evidenza?.id === v.id ? null : v.evidenza)}
                >
                  <MossaSan san={v.san} notazione={notazione} />
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function Gruppo({ id, titolo, nota, children }: { id: string; titolo: string; nota?: string; children: ComponentChildren }) {
  return (
    <div class="fatti-gruppo" data-testid={`fatti-${id}`}>
      <h3>{titolo}</h3>
      {nota && <p class="fatti-nota">{nota}</p>}
      {children}
    </div>
  );
}

export function FattiPiano({ piano, notazione, evidenza, onEvidenzia }: Props) {
  const pezzi = useMemo(() => casePezzi(piano.pieceSquares), [piano]);
  const pedoni = useMemo(() => spinte(piano.pawnPushes), [piano]);
  const struttura = useMemo(() => righeStruttura(piano), [piano]);
  const comuni = { notazione, evidenza, onEvidenzia };
  // Senza copertura (dati vecchi) o con una copertura troppo piccola la quota dell'arrocco non si mostra.
  const coperte = piano.castlingReach;
  const arrocco = coperte !== undefined && coperte >= PLAN_CARD.minCastlingReach ? piano.castling : null;
  const pieno = (v: PerColore<Voce>) => v.w.length + v.b.length > 0;
  return (
    <section class="fatti-piano" aria-labelledby="fatti-piano-t" data-testid="piano-fatti">
      <h2 id="fatti-piano-t">Nelle partite dei maestri, dopo questa apertura</h2>

      {arrocco === null ? (
        <p data-testid="piano-senza-arrocco">Arrocco: dato non disponibile</p>
      ) : (
        <Gruppo id="arrocco" titolo="Arrocco" nota={`Nelle linee più giocate, dopo altre ${PLANS.maxPlies / 2} mosse per parte il re è già arroccato:`}>
          <ul class="fatti-elenco">
            {COLORI.map((c) => <li key={c}>{NOME[c]}: {quotaAParole(arrocco[c])}</li>)}
          </ul>
          {/* Per difetto: è un limite inferiore («almeno»). Il margine assorbe l'errore dei decimali (0,29 × 100). */}
          <p class="fatti-nota">Il dato si basa su linee che coprono almeno {Math.floor(coperte! * 100 + 1e-9)} partite su 100.</p>
        </Gruppo>
      )}

      {pieno(pezzi) && (
        <Gruppo id="pezzi" titolo="Cavalli e alfieri" nota="Le case dove arrivano tra le linee più giocate. Tocca una voce per vederla sulla scacchiera.">
          <PerColori voci={pezzi} {...comuni} />
        </Gruppo>
      )}

      {pieno(pedoni) && (
        <Gruppo id="pedoni" titolo="Spinte e catture di pedone" nota="Le mosse di pedone che prendono o attaccano un pedone, tra le linee più giocate. Arrivano più avanti nella partita: una freccia può partire da una casa ora vuota.">
          <PerColori voci={pedoni} {...comuni} />
        </Gruppo>
      )}

      {struttura.length > 0 && (
        <Gruppo id="struttura" titolo={piano.mainLine.length > 0 ? 'Pedoni alla fine della linea più giocata' : 'Pedoni in questa posizione'}>
          <dl class="fatti-struttura">
            {struttura.map((r) => (
              <div key={r.id}>
                <dt>{r.nome}: <span>{r.valore}</span></dt>
                <dd class="fatti-nota">{r.spiegazione}</dd>
              </div>
            ))}
          </dl>
        </Gruppo>
      )}
    </section>
  );
}
