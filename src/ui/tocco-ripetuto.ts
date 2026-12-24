// Doppio tocco, protezione unica per tutte le schermate: il secondo tocco nello stesso punto non vale per un comando che
// al momento del primo non c'era (o era un altro: stesso nodo riusato con un'altra scritta) e ha preso il posto di quello
// premuto. I comandi che c'erano già (lo stesso ripetuto, un interruttore, un vicino arrivato sotto il dito) valgono sempre.
// Vale per il dito e per il doppio clic del mouse (`detail` 2 o più): due clic distinti del mouse sono due scelte.
// Da tastiera (`detail` 0) non si ignora niente. Gli istanti sono quelli del tocco (`timeStamp`).

/** Entro quanto il secondo tocco conta come ripetizione del primo. */
export const RIPETIZIONE_MS = 750;
/** Distanza massima (px) tra i due tocchi: la punta di un dito. */
export const RIPETIZIONE_PX = 48;

// Nell'albero il comando è la sola riga (`.alb-riga`): la voce contiene anche i rami, che si aprono e si chiudono.
const COMANDI = 'button, a[href], label, input, select, summary, [role="button"], .alb-riga, .velo';
/** Chi ha uno stato (interruttore, scelta, apri/chiudi) resta lo stesso comando quando lo stato cambia. */
const CON_STATO = '[aria-expanded], [aria-pressed], [aria-checked]';
/** Lo stesso comando anche se la scritta cambia (Pausa / Riprendi / Ripeti): lo dichiara chi lo disegna. */
const STESSO = '[data-stesso-comando]';
/** Due comandi con lo stesso valore dell'attributo sono una serie voluta (le carte delle mosse), anche se sono nodi diversi. */
const stessaSerie = (a: Element, b: Element): boolean =>
  a.matches(STESSO) && a.getAttribute('data-stesso-comando') === b.getAttribute('data-stesso-comando');

/** Che comando è: la scritta, senza i numeri («Mostra altri (6)» resta «Mostra altri»). */
const nome = (c: Element): string =>
  c.matches(`${CON_STATO}, ${STESSO}`) ? '' : (c.getAttribute('aria-label') ?? c.textContent ?? '').replace(/\d+/g, '');

interface Tocco { x: number; y: number; t: number; comando: Element; presenti: Map<Element, string> }

export function proteggiTocchiRipetuti(doc: Document = document): () => void {
  let primo: Tocco | null = null;
  /** Il comando premuto è ancora lì, ed è lo stesso? Allora ciò che gli compare vicino non ha preso il suo posto. */
  const alSuoPosto = (p: Tocco): boolean => {
    if (!p.comando.isConnected || nome(p.comando) !== p.presenti.get(p.comando)) return false;
    const sotto = doc.elementFromPoint(p.x, p.y);
    return sotto !== null && p.comando.contains(sotto);
  };
  /** I comandi che si possono toccare adesso: con un dialogo o foglio aperto, solo i suoi. */
  const comandiPresenti = (comando: Element): Map<Element, string> => {
    const velo = comando.closest('.velo');
    const tutti = [...(velo ?? doc).querySelectorAll(COMANDI), ...(velo ? [velo] : [])];
    return new Map(tutti.filter((c) => c === comando || (c.checkVisibility?.() ?? true)).map((c) => [c, nome(c)]));
  };
  const clic = (e: MouseEvent): void => {
    if (e.detail === 0) return;
    const comando = (e.target as Element | null)?.closest?.(COMANDI);
    const ripetuto = (e as PointerEvent).pointerType === 'touch' || e.detail > 1;
    if (ripetuto && primo && comando && e.timeStamp - primo.t < RIPETIZIONE_MS
      && Math.hypot(e.clientX - primo.x, e.clientY - primo.y) <= RIPETIZIONE_PX
      && primo.presenti.get(comando) !== nome(comando) && !stessaSerie(primo.comando, comando) && !alSuoPosto(primo)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    primo = comando ? { x: e.clientX, y: e.clientY, t: e.timeStamp, comando, presenti: comandiPresenti(comando) } : null;
  };
  // Il dito ha fatto scorrere: ciò che si tocca dopo è una scelta nuova.
  const annulla = (): void => { primo = null; };
  doc.addEventListener('click', clic, true);
  doc.addEventListener('pointercancel', annulla, true);
  return () => {
    doc.removeEventListener('click', clic, true);
    doc.removeEventListener('pointercancel', annulla, true);
  };
}
