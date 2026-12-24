// Glossario dei nomi italiani (`data/manual/nomi-it.tsv`, V1-012). Usato da V4 (nome italiano delle aperture) e da V10
// (controllo del file). Formato: righe che iniziano con `#` sono commenti (fonte, stato, formato); le altre sono
// `nome inglese<TAB>nome italiano<TAB>famiglia|variante`. Nessuna regola di scacchi qui.
import type { Contesto } from './tipi';

export const GLOSSARIO_FILE = 'data/manual/nomi-it.tsv';
export const TIPI_GLOSSARIO: readonly string[] = ['famiglia', 'variante'];

export interface VoceGlossario {
  riga: number;
  en: string;
  it: string;
  tipo: string;
}

export interface EsitoGlossario {
  /** Righe dati (non commenti, non vuote): sono i contenuti controllati. */
  righeDati: number;
  voci: VoceGlossario[];
  errori: { riga: number; motivo: string }[];
}

/** Analizza il testo del glossario: formato, spazi ai bordi, CRLF, duplicati. Non lancia eccezioni. */
export function analizzaGlossario(testo: string): EsitoGlossario {
  const voci: VoceGlossario[] = [];
  const errori: { riga: number; motivo: string }[] = [];
  let righeDati = 0;
  const righe = testo.split('\n');
  righe.forEach((linea, i) => {
    const riga = i + 1;
    if (i === righe.length - 1 && linea === '') return; // newline finale: non è una riga
    if (linea.startsWith('#')) return;
    righeDati++;
    if (linea.includes('\r')) {
      errori.push({ riga, motivo: 'CRLF: il file deve usare solo LF' });
      return;
    }
    if (linea === '') {
      errori.push({ riga, motivo: 'riga vuota: non è un commento e non ha il formato' });
      return;
    }
    const campi = linea.split('\t');
    if (campi.length !== 3) {
      errori.push({ riga, motivo: `formato: servono 3 campi separati da tab (trovati ${campi.length})` });
      return;
    }
    const [en = '', it = '', tipo = ''] = campi;
    const bordi = campi.some((c) => c !== c.trim());
    if (bordi) {
      errori.push({ riga, motivo: 'spazi ai bordi di un campo' });
      return;
    }
    if (en === '' || it === '') {
      errori.push({ riga, motivo: 'campo vuoto (nome inglese o italiano)' });
      return;
    }
    if (!TIPI_GLOSSARIO.includes(tipo)) {
      errori.push({ riga, motivo: `tipo "${tipo}" non ammesso: famiglia o variante` });
      return;
    }
    voci.push({ riga, en, it, tipo });
  });

  // Duplicati: nessun nome inglese e nessun nome italiano compare due volte.
  const visti = new Map<string, number>();
  const visitiIt = new Map<string, number>();
  for (const v of voci) {
    const primo = visti.get(v.en);
    if (primo !== undefined) errori.push({ riga: v.riga, motivo: `nome inglese duplicato (già alla riga ${primo})` });
    else visti.set(v.en, v.riga);
    const primoIt = visitiIt.get(v.it);
    if (primoIt !== undefined) errori.push({ riga: v.riga, motivo: `nome italiano duplicato (già alla riga ${primoIt})` });
    else visitiIt.set(v.it, v.riga);
  }
  errori.sort((a, b) => a.riga - b.riga);
  return { righeDati, voci, errori };
}

/** Glossario letto dal contesto: `undefined` se il file non c'è. */
export function leggiGlossario(ctx: Contesto): EsitoGlossario | undefined {
  if (!ctx.file.includes(GLOSSARIO_FILE)) return undefined;
  return analizzaGlossario(ctx.leggiGrezzo(GLOSSARIO_FILE).toString('utf8'));
}
