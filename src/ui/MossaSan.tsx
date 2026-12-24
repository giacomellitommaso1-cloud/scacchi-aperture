import { segmentiSan, nomePezzo, type Notazione, type PezzoSan } from './notazione';

/** Unisce i pezzi di testo vicini («xe7» e «+» diventano «xe7+»): nessuno spazio, né visibile né nel testo letto. */
function unisci(parti: PezzoSan[]): PezzoSan[] {
  const out: PezzoSan[] = [];
  for (const p of parti) {
    const ultimo = out[out.length - 1];
    if (p.tipo === 'testo' && ultimo?.tipo === 'testo') out[out.length - 1] = { tipo: 'testo', testo: ultimo.testo + p.testo };
    else out.push(p);
  }
  return out;
}

/** Una mossa (SAN) nella notazione scelta: simboli come icone SVG (mai caratteri Unicode), oppure lettere. Il nome accessibile lo dà chi la usa (`descriviSan`). */
export function MossaSan({ san, notazione }: { san: string; notazione: Notazione }) {
  return (
    <span class="mossa-san">
      {unisci(segmentiSan(san, notazione)).map((s, i) =>
        s.tipo === 'testo' ? (
          <span key={i}>{s.testo}</span>
        ) : (
          <span key={i} class="pezzo-icona" data-pezzo={s.pezzo} role="img" aria-label={nomePezzo(s.pezzo)} />
        ),
      )}
    </span>
  );
}
