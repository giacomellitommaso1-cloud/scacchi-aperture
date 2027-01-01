// Notazione delle mosse (DESIGN 4.10, decisione Q11): la SAN dei dati ha sempre le lettere internazionali;
// qui diventa presentazione: simboli (icone SVG, predefinito) oppure lettere. Nessuna lettera italiana.
import { parseSan } from '../core/chess';
import { testo, type ChiaveTesto } from '../testi';

export type Notazione = 'simboli' | 'lettere';
export type LetteraPezzo = 'K' | 'Q' | 'R' | 'B' | 'N';

export type PezzoSan = { tipo: 'pezzo'; pezzo: LetteraPezzo } | { tipo: 'testo'; testo: string };

const NOMI: Record<LetteraPezzo, ChiaveTesto> = { K: 'ui.re', Q: 'ui.donna', R: 'ui.torre', B: 'ui.alfiere', N: 'ui.cavallo' };

/**
 * Scompone una SAN in pezzi di testo e icone di pezzo. Con `lettere` resta un solo pezzo di testo.
 * Pedone senza simbolo ("e4"), arrocco in testo ("O-O"), promozione con l'icona dopo "=" ("e8=" + donna).
 */
export function segmentiSan(san: string, notazione: Notazione): PezzoSan[] {
  if (notazione === 'lettere') return [{ tipo: 'testo', testo: san }];
  const m = /^([KQRBN])?(.*?)(?:=([QRBN]))?([+#]?)$/.exec(san);
  if (!m || san.startsWith('O-O')) return [{ tipo: 'testo', testo: san }];
  const out: PezzoSan[] = [];
  if (m[1]) out.push({ tipo: 'pezzo', pezzo: m[1] as LetteraPezzo });
  const corpo = m[2]! + (m[3] ? '=' : '');
  if (corpo) out.push({ tipo: 'testo', testo: corpo });
  if (m[3]) out.push({ tipo: 'pezzo', pezzo: m[3] as LetteraPezzo });
  if (m[4]) out.push({ tipo: 'testo', testo: m[4] });
  return out;
}

/** Descrizione a parole per i lettori di schermo, nella lingua attiva: "Cavallo in f3", mai il simbolo. */
export function descriviSan(san: string): string {
  let p;
  try {
    p = parseSan(san);
  } catch {
    return san;
  }
  const fine = p.suffisso === '#' ? testo('ui.sanMatto') : p.suffisso === '+' ? testo('ui.sanScacco') : '';
  if (p.arrocco) return `${testo(p.arrocco === 'lungo' ? 'ui.arroccoLungo' : 'ui.arroccoCorto')}${fine}`;
  const nome = testo(p.pezzo ? NOMI[p.pezzo] : 'ui.pedone');
  const promo = p.promozione ? testo('ui.sanPromo', { pezzo: testo(NOMI[p.promozione]) }) : '';
  // Pedone che prende: la partenza è la colonna («Pedone e prende in d5», SPEC 3.1). Pezzo ambiguo: «Torre da a in d1».
  if (!p.pezzo && p.cattura && p.partenza) return `${testo('ui.sanPrende', { pezzo: `${nome} ${p.partenza}`, casa: p.casa! })}${promo}${fine}`;
  const chi = p.partenza ? testo('ui.sanDa', { pezzo: nome, da: p.partenza }) : nome;
  return `${testo(p.cattura ? 'ui.sanPrende' : 'ui.sanVa', { pezzo: chi, casa: p.casa! })}${promo}${fine}`;
}

export function nomePezzo(p: LetteraPezzo): string {
  return testo(NOMI[p]);
}

/** Il testo che si vede nel chip di una mossa: con i simboli i pezzi sono icone, quindi restano le sole parti di testo. */
export function testoVisibileSan(san: string, notazione: Notazione): string {
  return segmentiSan(san, notazione).map((s) => (s.tipo === 'testo' ? s.testo : '')).join('');
}

/**
 * Nome accessibile di un chip con una o più mosse (WCAG 2.5.3): contiene sempre il testo visibile
 * (così «Nf3» detto a voce funziona) e poi la descrizione in italiano. Es. «f3, Cavallo in f3».
 */
export function etichettaMosse(sans: readonly string[], notazione: Notazione): string {
  return `${sans.map((s) => testoVisibileSan(s, notazione)).join(' ')}, ${sans.map(descriviSan).join(', ')}`;
}
