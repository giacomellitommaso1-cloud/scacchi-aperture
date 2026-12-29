// V14b, completezza delle confutazioni (V2-020 a.2): ogni mossa che i dati pubblicati fanno attendere in `conf/` deve avere la
// sua voce. Separato da V14 perché non genera spiegazioni: è veloce, e V14 controlla le voci che ci sono.
// Attese (solo dati pubblicati): una mia posizione degli alberi (per fascia e uniti) o di un'altra fascia pubblicata in `pos/`;
// una mossa giocata almeno all'1% e in 10 partite in quella fascia; l'analisi di P e quella di dopo la mossa pubblicate
// (profondità sufficiente); la perdita della mossa sopra la tolleranza. Una cartella `conf/` senza insiemi con alberi
// pubblicati non passa mai. Le mosse la cui analisi di dopo la mossa non è pubblicata non si possono verificare: si contano.
import { applicaUci, positionKey } from '../../../src/core/chess';
import type { Evaluation, Level, RefutationSet } from '../../../src/core/model';
import { MIN_EVAL_DEPTH, MIN_TOLERANCE_CP, WRONG_MOVE_MIN_FREQ } from '../../../src/core/params';
import { indiceDi } from './indice';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';

const RE_CONF = /^public\/data\/conf\/[0-9a-f]{2}\.json\.gz$/;

/** Punteggio di una linea dal punto di vista di chi muove in `pos` (i punteggi dei dati sono dal punto di vista del Bianco). */
function puntiDi(pos: string, pv: { cp?: number; mate?: number } | undefined): number | undefined {
  const segno = pos.split(' ')[1] === 'w' ? 1 : -1;
  if (pv && typeof pv.cp === 'number') return segno * pv.cp;
  if (pv && typeof pv.mate === 'number' && pv.mate !== 0) return segno * Math.sign(pv.mate) * (100_000 - 100 * Math.abs(pv.mate));
  return undefined;
}

/** Il punteggio di una linea c'è: centipedoni finiti, o matto con segno (come `lineScore`, riscritto qui). */
const puntoValido = (pv: { cp?: number; mate?: number } | undefined): boolean =>
  !!pv && ((typeof pv.cp === 'number' && Number.isFinite(pv.cp)) || (typeof pv.mate === 'number' && Number.isInteger(pv.mate) && pv.mate !== 0));

/** Analisi utilizzabile: profondità minima e una prima linea con punteggio (come `usableEval`, riscritto qui). */
const utilizzabile = (e: Evaluation | undefined): e is Evaluation =>
  !!e && typeof e.depth === 'number' && e.depth >= MIN_EVAL_DEPTH && Array.isArray(e.pvs) && e.pvs.length > 0 && puntoValido(e.pvs[0]);

/** La linea che inizia con `uci` nell'analisi, se ha un punteggio (come `findLine`, riscritto qui). */
const lineaDi = (e: Evaluation, uci: string) => e.pvs.find((pv) => pv.moves[0] === uci && puntoValido(pv));

/** Chiave della posizione dopo la mossa `w` da `p`. */
const dopoMossa = (p: string, w: string): string => positionKey(applicaUci(`${p} 0 1`, w));

export const v14Completezza: Controllo = {
  id: 'V14b',
  nome: 'Confutazioni: completezza',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    const idx = indiceDi(ctx);
    const alberiPubblicati = idx.alberi.size + idx.alberiUniti.size;
    const file = ctx.file.filter((f) => RE_CONF.test(f));

    // Insiemi letti per chiave (più file: stessa chiave, mosse unite).
    const letti = new Map<string, Map<string, Evaluation>>();
    let insiemiTotali = 0;
    for (const rel of file) {
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      for (const set of (l.valore as { sets?: RefutationSet[] }).sets ?? []) {
        insiemiTotali++;
        const m = letti.get(set.key) ?? new Map<string, Evaluation>();
        for (const [w, e] of Object.entries(set.byMove ?? {})) m.set(w, e as Evaluation);
        letti.set(set.key, m);
      }
    }
    if (alberiPubblicati > 0 && insiemiTotali === 0) {
      scarti.push({ file: 'public/data/conf/', id: 'conf', tipo: 'repertorio', motivo: 'conf/ senza nessuna confutazione con alberi pubblicati' });
    }

    // Le mie posizioni: per ognuna, le fasce e le mie mosse (alberi per fascia, alberi uniti, altre fasce di `pos/`).
    const mie = new Map<string, { level: Level; mia: string }[]>();
    const aggiungi = (key: string, level: Level, mia: string): void => { mie.set(key, [...(mie.get(key) ?? []), { level, mia }]); };
    for (const t of idx.alberi.values()) for (const n of t.nodes) if (n.my) aggiungi(n.key, t.level, n.my.uci);
    for (const t of idx.alberiUniti.values()) for (const n of t.nodes ?? []) if (n.my) for (const f of n.fasce ?? []) aggiungi(n.key, f, n.my.uci);
    for (const [key, lst] of mie) {
      const altre = Object.keys(idx.posizioni.get(key)?.stats ?? {}).map((x) => Number(x) as Level);
      const mosse = [...new Set(lst.map((s) => s.mia))];
      for (const level of altre) for (const mia of mosse) if (!lst.some((s) => s.level === level && s.mia === mia)) lst.push({ level, mia });
    }

    let nonVerificabili = 0;
    let attese = 0;
    for (const [key, lst] of mie) {
      const record = idx.posizioni.get(key);
      const eP = record?.eval;
      if (!utilizzabile(eP)) continue;
      const prima = puntiDi(key, eP.pvs[0]);
      // Mosse giocate sopra la soglia in una fascia in cui la posizione è mia (diverse dalla mia mossa di quella fascia).
      const candidate = new Set<string>();
      for (const s of lst) {
        const st = record?.stats?.[s.level];
        if (!st) continue;
        for (const m of st.moves) {
          if (m.uci !== s.mia && m.games >= WRONG_MOVE_MIN_FREQ.games && m.games * 100 >= WRONG_MOVE_MIN_FREQ.percent * st.games) candidate.add(m.uci);
        }
      }
      for (const w of [...candidate].sort()) {
        const eQ = idx.posizioni.get(dopoMossa(key, w))?.eval;
        if (!utilizzabile(eQ)) { nonVerificabili++; continue; }
        // La stessa perdita di V14 (linea di P per la mossa, altrimenti quella di dopo la mossa).
        const linea = lineaDi(eP, w) ?? eQ.pvs[0];
        const punti = puntiDi(key, linea);
        if (prima === undefined || punti === undefined) continue;
        const perdita = prima - punti;
        if (!(perdita > MIN_TOLERANCE_CP)) continue;
        attese++;
        if (letti.get(key)?.has(w)) continue;
        scarti.push({ file: 'public/data/conf/', id: `${key} ${w}`, tipo: 'repertorio', motivo: `mossa attesa e assente da conf/ (perdita ${perdita} cp, analisi di P e di dopo la mossa pubblicate)` });
      }
    }
    if (nonVerificabili > 0) avvisi.push(`completezza: ${nonVerificabili} mosse attese senza analisi pubblicata dopo la mossa: non verificabili da qui`);
    return { id: 'V14b', nome: 'Confutazioni: completezza', controllati: attese, scarti, avvisi };
  },
};
