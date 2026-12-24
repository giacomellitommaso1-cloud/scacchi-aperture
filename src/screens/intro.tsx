// Intestazione fissa degli elenchi di Esplora e Repertorio: titolo e una frase che spiega la pagina. Sta nel pezzo iniziale,
// così si vede subito, prima del codice della schermata e dei dati, e resta allo stesso posto quando arrivano.
export const INTRO = {
  esplora: 'Cerca un’apertura per nome o scegli la prima mossa, poi guarda come si gioca, una mossa alla volta.',
  repertorio: 'Il repertorio sono le aperture che hai scelto di studiare: una con il Bianco e le risposte con il Nero. Scegline una, poi la impari mossa per mossa.',
};

export type PaginaConIntro = keyof typeof INTRO;

export const Intro = ({ pagina }: { pagina: PaginaConIntro }) => <p class="intro">{INTRO[pagina]}</p>;

/** Titolo (alto quanto la riga con la fascia del livello, che arriva dopo) e frase, mentre il resto si carica. */
export function TestaInAttesa({ pagina, titolo }: { pagina: PaginaConIntro; titolo: string }) {
  return (
    <>
      <div class="testa-attesa"><h1 id="titolo-pagina" tabIndex={-1}>{titolo}</h1></div>
      <Intro pagina={pagina} />
    </>
  );
}
