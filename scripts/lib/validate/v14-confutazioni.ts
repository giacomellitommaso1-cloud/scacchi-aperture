// V14: confutazioni precalcolate (`conf/`, SPEC 3.10.1 e 6; la SPEC lo chiama V12, numero già usato dai crediti). V1-076.
// Per ogni voce: la posizione è una mia posizione di un albero pubblicato; la mossa è legale, diversa dalla mia e giocata
// almeno nell'1% e in 10 partite (in una fascia dell'albero o in un'altra pubblicata); l'analisi ha profondità sufficiente e una linea; la perdita supera la tolleranza minima.
// Poi la spiegazione si rigenera con lo stesso codice dell'allenamento e si ricontrolla (V6): fatti veri, effetti con le regole
// riscritte a parte, parole sul distacco coerenti con la perdita ricalcolata qui.
// Coerenza (V2-020 a.2): la perdita dichiarata (quella di `data:confutazioni` e del testo) e quella della linea mostrata stanno dallo
// stesso lato della soglia e di SOUND_LOSS_CP. La completezza (le mosse attese che mancano) è in V14b (`v14-completezza.ts`).

import { Chess } from 'chess.js';
import { spiegaConfutazione, verifyExplanation, loadLexicon, fattiConfutazione } from '../../../src/core/explain';
import type { Evaluation, Level, RefutationSet, RepertoireTree } from '../../../src/core/model';
import { GAP_MINIMAL_CP, MAX_PV_PLIES, MIN_EVAL_DEPTH, MIN_TOLERANCE_CP, SOUND_LOSS_CP, WRONG_MOVE_MIN_FREQ } from '../../../src/core/params';
import { controllaEffetti } from './effetti-indipendente';
import { controllaFraseConfutazione } from './frase-indipendente';
import { indiceDi } from './indice';
import { controllaMateriale } from './materiale-indipendente';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { LESSICO_FILE, fontiNelTesto } from './v6-spiegazioni';

const RE_CONF = /^public\/data\/conf\/[0-9a-f]{2}\.json\.gz$/;

/** Punteggio di una linea dal punto di vista di chi muove in `pos` (i punteggi sono dal punto di vista del Bianco). Riscritto a parte. */
function punti(pos: string, pv: { cp?: number; mate?: number } | undefined): number | undefined {
  const segno = pos.split(' ')[1] === 'w' ? 1 : -1;
  if (pv && typeof pv.cp === 'number') return segno * pv.cp;
  if (pv && typeof pv.mate === 'number' && pv.mate !== 0) return segno * Math.sign(pv.mate) * (100_000 - 100 * Math.abs(pv.mate));
  return undefined;
}

/** Le parole sul distacco dicono il vero rispetto alla perdita ricalcolata. */
function controllaParole(testo: string, perdita: number): string | undefined {
  if (/quasi allo stesso livello|quasi la stessa cosa/i.test(testo) && !(perdita <= GAP_MINIMAL_CP)) return `«quasi la stessa cosa» con una perdita di ${perdita}`;
  if (/di poco indietro|è piccola/i.test(testo) && !(perdita > GAP_MINIMAL_CP && perdita <= SOUND_LOSS_CP)) return `differenza «piccola» con una perdita di ${perdita}`;
  if (/è sensibile|più indietro/i.test(testo) && !(perdita > SOUND_LOSS_CP)) return `differenza «sensibile» con una perdita di ${perdita}`;
  return undefined;
}

export const v14Confutazioni: Controllo = {
  id: 'V14',
  nome: 'Confutazioni',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const file = ctx.file.filter((f) => RE_CONF.test(f));
    if (file.length === 0) {
      // Con alberi pubblicati le confutazioni devono esserci (`data:confutazioni`): senza, ogni errore dipende dal motore del telefono.
      // Gli alberi sono quelli per fascia (`rep/1…5`) e quelli uniti (`rep/<id>`): basta che ce ne sia uno.
      if (indiceDi(ctx).alberi.size + indiceDi(ctx).alberiUniti.size === 0) return { id: 'V14', nome: 'Confutazioni', controllati: 0, scarti, avvisi: ['nessun albero pubblicato e nessun file in public/data/conf/'] };
      scarti.push({ file: 'public/data/conf/', id: 'conf', tipo: 'repertorio', motivo: 'cartella mancante o vuota con alberi pubblicati' });
      return { id: 'V14', nome: 'Confutazioni', controllati: 0, scarti, avvisi: [] };
    }
    const lettura = ctx.leggiJson(LESSICO_FILE);
    let lessico: ReturnType<typeof loadLexicon>;
    try {
      if (!lettura.ok) throw new Error(lettura.motivo);
      lessico = loadLexicon(lettura.valore, { sources: ctx.registro });
    } catch (e) {
      scarti.push({ file: LESSICO_FILE, id: 'lessico', tipo: 'spiegazione', motivo: `lessico non utilizzabile: ${(e as Error).message.slice(0, 120)}` });
      return { id: 'V14', nome: 'Confutazioni', controllati: 0, scarti, avvisi: [] };
    }
    const idx = indiceDi(ctx);
    // Le mie posizioni degli alberi pubblicati: per ognuna, livello e mossa mia.
    const mie = new Map<string, { level: Level; mia: string }[]>();
    for (const t of idx.alberi.values() as Iterable<RepertoireTree>) {
      for (const n of t.nodes) {
        if (n.my) mie.set(n.key, [...(mie.get(n.key) ?? []), { level: t.level, mia: n.my.uci }]);
      }
    }
    // Alberi uniti: la mossa vale in ogni fascia il cui albero contiene il nodo (anche quelle che stanno solo lì).
    for (const t of idx.alberiUniti.values()) {
      for (const n of t.nodes ?? []) {
        if (n.my) mie.set(n.key, [...(mie.get(n.key) ?? []), ...(n.fasce ?? []).map((level) => ({ level, mia: n.my!.uci }))]);
      }
    }
    for (const [key, l] of mie) {
      l.sort((a, b) => a.level - b.level || (a.mia < b.mia ? -1 : 1));
      // SPEC_UNICA 5: valgono anche le altre fasce pubblicate in `pos/` per la stessa posizione; vengono dopo quelle dell'albero.
      const altre = Object.keys(idx.posizioni.get(key)?.stats ?? {}).map((x) => Number(x) as Level).sort((a, b) => a - b);
      const mosse = [...new Set(l.map((s) => s.mia))];
      l.push(...altre.flatMap((level) => mosse.filter((mia) => !l.some((s) => s.level === level && s.mia === mia)).map((mia) => ({ level, mia }))));
    }

    const avvisi: string[] = [];
    let controllati = 0;
    let conFrase = 0, senzaFrase = 0;
    let numeriDiversi = 0;
    const diffCp: number[] = [];
    for (const rel of file) {
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      const insiemi = (l.valore as { sets?: RefutationSet[] }).sets ?? [];
      for (const set of insiemi) {
        const scarta = (w: string, tipo: string, motivo: string): void => void scarti.push({ file: rel, id: `${set.key} ${w}`, tipo, motivo });
        const scelte = mie.get(set.key);
        const record = idx.posizioni.get(set.key);
        for (const [w, valutazione] of Object.entries(set.byMove ?? {}) as [string, Evaluation][]) {
          controllati++;
          try {
            if (!scelte) { scarta(w, 'repertorio', 'la posizione non è una mia posizione di un albero pubblicato'); continue; }
            const g = new Chess(`${set.key} 0 1`);
            g.move({ from: w.slice(0, 2), to: w.slice(2, 4), promotion: w[4] });
            const scelta = scelte.find((s) => {
              const st = record?.stats?.[s.level];
              const m = st?.moves.find((x) => x.uci === w);
              return s.mia !== w && !!st && !!m && m.games >= WRONG_MOVE_MIN_FREQ.games && m.games * 100 >= WRONG_MOVE_MIN_FREQ.percent * st.games;
            });
            if (!scelta) { scarta(w, 'repertorio', 'mossa uguale alla mia, o giocata meno di 1% e 10 partite in ogni fascia pubblicata della posizione'); continue; }
            const pv = valutazione.pvs[0];
            if (!(valutazione.depth >= MIN_EVAL_DEPTH) || valutazione.pvs.length !== 1 || !pv || pv.moves.length === 0 || pv.moves.length > MAX_PV_PLIES) {
              scarta(w, 'valutazione', 'profondità insufficiente o forma non ammessa (una linea di al più 12 mosse)');
              continue;
            }
            // Come `data:confutazioni`: la perdita si calcola solo con l'analisi della posizione alla profondità minima.
            const prima = record?.eval && record.eval.depth >= MIN_EVAL_DEPTH ? punti(set.key, record.eval.pvs[0]) : undefined;
            const poi = punti(set.key, record?.eval?.pvs.find((x) => x.moves[0] === w) ?? pv);
            const perdita = prima === undefined || poi === undefined ? undefined : prima - poi;
            if (perdita === undefined || !(perdita > MIN_TOLERANCE_CP)) { scarta(w, 'valutazione', `la mossa non perde più di ${MIN_TOLERANCE_CP} (ricalcolo: ${perdita ?? 'non calcolabile'})`); continue; }
            // Coerenza: la perdita dichiarata e quella della linea mostrata (la prima linea della voce) stanno dallo stesso lato.
            const mostrata = prima === undefined || poi === undefined ? undefined : prima - punti(set.key, pv)!;
            if (mostrata === undefined) { scarta(w, 'valutazione', 'perdita della linea mostrata non calcolabile'); continue; }
            if (mostrata !== perdita) { numeriDiversi++; diffCp.push(Math.abs(mostrata - perdita)); }
            const discordi: string[] = [];
            if ((perdita > MIN_TOLERANCE_CP) !== (mostrata > MIN_TOLERANCE_CP)) discordi.push(`sopra o sotto la soglia di ${MIN_TOLERANCE_CP} cp`);
            if ((perdita > SOUND_LOSS_CP) !== (mostrata > SOUND_LOSS_CP)) discordi.push(`errore o no con la soglia di ${SOUND_LOSS_CP} cp`);
            if (discordi.length > 0) { scarta(w, 'valutazione', `la perdita dichiarata (${perdita} cp) e quella della linea mostrata (${mostrata} cp) non concordano: ${discordi.join('; ')}`); continue; }

            const ingresso = { p: set.key, uci: w, level: scelta.level, giusta: scelta.mia, valutazioneQ: valutazione, ...(record ? { recordP: record } : {}) };
            const r = spiegaConfutazione(ingresso, lessico);
            if (!r.ok) { scarta(w, 'spiegazione', `la spiegazione non si genera: ${r.motivo.slice(0, 160)}`); continue; }
            const x = r.spiegazione;
            const motivi: string[] = [];
            const v = verifyExplanation(x, fattiConfutazione(ingresso).data, lessico);
            if (!v.ok) motivi.push(...v.issues.map((i) => `${i.path}: ${i.reason}`));
            motivi.push(...controllaEffetti(x));
            // Stessa fonte del testo: se la linea di questa mossa è nell'analisi della posizione, vale quella.
            const inP = record?.eval && record.eval.depth >= MIN_EVAL_DEPTH ? record.eval.pvs.find((y) => y.moves[0] === w && y.moves.length > 1) : undefined;
            const linea = inP ? inP.moves.slice(1) : pv.moves;
            const migliore = record?.eval && record.eval.depth >= MIN_EVAL_DEPTH ? record.eval.pvs[0]?.moves : undefined;
            motivi.push(...controllaMateriale(x.facts as { type: string }[], { pos: set.key, move: w, daP: migliore, daQ: linea }));
            const parole = controllaParole(`${x.base} ${x.deep}`, perdita);
            if (parole) motivi.push(parole);
            const nomi = fontiNelTesto(x);
            if (nomi.length > 0) motivi.push(`nome di fonte nel testo: ${nomi.join(', ')}`);
            if (x.frase === undefined) senzaFrase++;
            else {
              conFrase++;
              const matto = inP ? inP.mate : pv.mate;
              const io = set.key.split(' ')[1] === 'w' ? 1 : -1;
              motivi.push(...controllaFraseConfutazione(x.frase, {
                pos: set.key, move: w, giusta: scelta.mia, linea, migliore, perdita,
                ...(typeof matto === 'number' && Math.sign(matto) === -io ? { mattoContro: Math.abs(matto) } : {}),
                ...(record?.eval?.pvs[0]?.moves[0] ? { prima: record.eval.pvs[0].moves[0] } : {}),
              }));
            }
            if (motivi.length > 0) scarta(w, 'spiegazione', motivi.slice(0, 3).join('; '));
          } catch (e) {
            scarta(w, 'legalita', `voce non leggibile: ${(e as Error).message.slice(0, 120)}`);
          }
        }
      }
    }
    if (numeriDiversi > 0) {
      diffCp.sort((a, b) => a - b);
      avvisi.push(`coerenza: ${numeriDiversi} voci con perdita dichiarata e linea mostrata diverse di qualche centipedone (mediana ${diffCp[Math.floor(diffCp.length / 2)]} cp, massimo ${diffCp.at(-1)} cp)`);
    }
    avvisi.push(`frase del maestro: ${conFrase} confutazioni ce l'hanno, ${senzaFrase} no`);
    return { id: 'V14', nome: 'Confutazioni', controllati, scarti, avvisi };
  },
};
