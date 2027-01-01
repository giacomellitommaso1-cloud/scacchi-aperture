// Dove si è con la sfida di un giorno, letto dall'archivio (SPEC_HUB 5). Sta a parte perché serve anche alla Palestra, che
// non deve scaricare la logica del gioco. Il giorno è nella parte finale di `ref` ("A:2027-01-01"), uguale in `answers` e in
// `runs`: così un cambio di edizione nella stessa data non regala un secondo tentativo.
import type { ExtraAnswer, Run } from '../core/model/types';

export const delGiorno = (ref: string | undefined, giorno: string): boolean => ref?.endsWith(`:${giorno}`) ?? false;

/** Il risultato di quel giorno; con due (dati importati) vale il primo. */
export function risultatoDel(runs: readonly Run[], giorno: string): Run | undefined {
  return runs.filter((r) => r.game === 'giorno' && delGiorno(r.ref, giorno))
    .sort((a, b) => (a.ts < b.ts ? -1 : a.ts > b.ts ? 1 : 0))[0];
}

/** `a-meta` = almeno una risposta data e nessun risultato salvato. */
export function statoBreveGiorno(runs: readonly Run[], answers: readonly ExtraAnswer[], giorno: string): 'nuova' | 'a-meta' | 'fatta' {
  if (risultatoDel(runs, giorno)) return 'fatta';
  return answers.some((a) => a.kind === 'giorno' && delGiorno(a.ref, giorno)) ? 'a-meta' : 'nuova';
}
