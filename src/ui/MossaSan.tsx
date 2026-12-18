import { segmentiSan, nomePezzo, type Notazione } from './notazione';

/** Una mossa (SAN) nella notazione scelta: simboli come icone SVG (mai caratteri Unicode), oppure lettere. Il nome accessibile lo dà chi la usa (`descriviSan`). */
export function MossaSan({ san, notazione }: { san: string; notazione: Notazione }) {
  return (
    <span class="mossa-san">
      {segmentiSan(san, notazione).map((s, i) =>
        s.tipo === 'testo' ? (
          <span key={i}>{s.testo}</span>
        ) : (
          <span key={i} class="pezzo-icona" data-pezzo={s.pezzo} role="img" aria-label={nomePezzo(s.pezzo)} />
        ),
      )}
    </span>
  );
}
