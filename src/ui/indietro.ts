// Il tasto Indietro (di Android o del browser) chiude prima ciò che è aperto sopra la pagina (anteprima di una linea,
// scelta della promozione). Ogni strato aggiunge una voce alla cronologia con lo stesso indirizzo.

const aperti = new Set<string>();
let contatore = 0;
let inAscolto = false;

const stratoCorrente = (): string | undefined => (window.history.state as { strato?: string } | null)?.strato;

/** Una voce rimasta da uno strato già chiuso (es. si è cambiata pagina con l'anteprima aperta): la si salta. */
function saltaMorte(): void {
  const s = stratoCorrente();
  if (s !== undefined && !aperti.has(s)) window.history.back();
}

/** Apre uno strato: `chiudi` parte se si preme Indietro. Restituisce la funzione da chiamare se lo si chiude in altro modo. */
export function apriStrato(chiudi: () => void): () => void {
  if (!inAscolto) {
    inAscolto = true;
    window.addEventListener('popstate', saltaMorte);
  }
  const id = `${Date.now()}-${++contatore}`;
  aperti.add(id);
  window.history.pushState({ ...(window.history.state as object | null), strato: id }, '');
  const fine = () => {
    aperti.delete(id);
    window.removeEventListener('popstate', suIndietro);
  };
  function suIndietro() {
    if (stratoCorrente() === id) return;
    fine();
    chiudi();
  }
  window.addEventListener('popstate', suIndietro);
  return () => {
    if (!aperti.has(id)) return;
    fine();
    if (stratoCorrente() === id) window.history.back();
  };
}
