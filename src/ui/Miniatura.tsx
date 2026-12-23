// Miniatura di una posizione: solo immagine, senza chessground (negli elenchi ce ne sono molte).
import './miniatura.css';

interface Props {
  fen: string;
  orientamento: 'bianco' | 'nero';
  /** Stile della scacchiera delle Impostazioni. */
  stile: string;
  etichetta: string;
}

/** I pezzi della FEN con riga e colonna come si vedono (0,0 = in alto a sinistra). */
export function pezziDaFen(fen: string, orientamento: 'bianco' | 'nero'): { pezzo: string; riga: number; colonna: number }[] {
  return fen.split(' ')[0]!.split('/').flatMap((righe, r) => {
    let c = 0;
    return [...righe].flatMap((x) => {
      if (/[1-8]/.test(x)) { c += Number(x); return []; }
      const colonna = c++;
      const pezzo = `${x === x.toUpperCase() ? 'w' : 'b'}${x.toUpperCase()}`;
      return [orientamento === 'bianco' ? { pezzo, riga: r, colonna } : { pezzo, riga: 7 - r, colonna: 7 - colonna }];
    });
  });
}

export function Miniatura({ fen, orientamento, stile, etichetta }: Props) {
  return (
    <span class="miniatura-posizione" data-stile={stile} role="img" aria-label={etichetta}>
      {pezziDaFen(fen, orientamento).map((p) => (
        <i key={`${p.riga}${p.colonna}`} data-pezzo={p.pezzo} style={`top:${p.riga * 12.5}%;left:${p.colonna * 12.5}%`} />
      ))}
    </span>
  );
}
