// Il testo del maestro in allenamento. Nessun testo scacchistico proprio: la frase o il testo base arrivano dai dati.
import type { ComponentChildren } from 'preact';
import type { Explanation } from '../../core/model/types';
import { linguaAttiva, testo } from '../../testi';
import { MossaSan } from '../../ui/MossaSan';
import { descriviSan, type Notazione } from '../../ui/notazione';
import { parlaATu } from '../../ui/seconda-persona';
import { segmentiDaMarkup } from '../../ui/spiegazioni';

/**
 * La frase breve del maestro (V2-032). Senza, si mostra il testo base, fermo a 3 righe dal blocco del maestro e intero nel
 * foglio: non si accorcia né si riscrive. Le frasi brevi ci sono solo in italiano: in inglese resta il testo base.
 */
export const fraseBreve = (x: Explanation): string | undefined => (linguaAttiva.value === 'en' ? undefined : x.frase || undefined);

/** `null` = il testo manca o non è leggibile. */
export function testoSpiegazione(x: Explanation, notazione: Notazione): ComponentChildren {
  const breve = fraseBreve(x);
  const paragrafi = segmentiDaMarkup(breve ?? x.base, x.pos, x.move);
  if (!paragrafi) return null;
  return paragrafi.flatMap((p) => p.segmenti).map((s, i) => (s.tipo === 'testo' ? <span key={i}>{s.testo}</span> : (
    <span key={i} class="all-mossa">
      {s.mosse.map((m, j) => (
        <span key={j}>{j > 0 && ' '}<span aria-hidden="true"><MossaSan san={m.san} notazione={notazione} /></span><span class="solo-lettori">{descriviSan(m.san)}</span></span>
      ))}
    </span>
  )));
}

/** Chi è «tu», se il testo si rivolge a un colore diverso da quello che si studia. */
export function ChiTu({ x, colore }: { x: Explanation; colore: 'w' | 'b' }) {
  if (!x.you || x.you === colore || !parlaATu(fraseBreve(x) ?? x.base)) return null;
  return <span class="all-tu" data-testid="pannello-tu">{testo(x.you === 'w' ? 'all.tuBianco' : 'all.tuNero')}</span>;
}
