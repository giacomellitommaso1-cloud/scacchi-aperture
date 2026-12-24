// Riga della scheda «Obiettivo e piani» per il fatto che manca: l'arrocco non calcolabile dai dati (scheda parziale).
import type { PlanRecord } from '../core/model/types';

export function NotaArrocco({ piano }: { piano: Pick<PlanRecord, 'castling'> }) {
  return piano.castling === null ? <p data-testid="piano-senza-arrocco">Arrocco: dato non disponibile</p> : null;
}
