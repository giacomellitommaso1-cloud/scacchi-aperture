// Notazione delle mosse (DESIGN 4.10, decisione Q11): la SAN dei dati ha sempre le lettere internazionali;
// qui diventa presentazione: simboli (icone SVG, predefinito) oppure lettere. Nessuna lettera italiana.
import { parseSan } from '../core/chess';

export type Notazione = 'simboli' | 'lettere';
export type LetteraPezzo = 'K' | 'Q' | 'R' | 'B' | 'N';

export type PezzoSan = { tipo: 'pezzo'; pezzo: LetteraPezzo } | { tipo: 'testo'; testo: string };

const NOMI: Record<LetteraPezzo, string> = { K: 'Re', Q: 'Donna', R: 'Torre', B: 'Alfiere', N: 'Cavallo' };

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

/** Descrizione in italiano per i lettori di schermo: "Cavallo in f3", mai il simbolo. */
export function descriviSan(san: string): string {
  let p;
  try {
    p = parseSan(san);
  } catch {
    return san;
  }
  const fine = p.suffisso === '#' ? ', scacco matto' : p.suffisso === '+' ? ', scacco' : '';
  if (p.arrocco) return `Arrocco ${p.arrocco}${fine}`;
  const nome = p.pezzo ? NOMI[p.pezzo] : 'Pedone';
  const promo = p.promozione ? `, promozione a ${NOMI[p.promozione]}` : '';
  // Pedone che prende: la partenza è la colonna («Pedone e prende in d5», SPEC 3.1). Pezzo ambiguo: «Torre da a in d1».
  if (!p.pezzo && p.cattura && p.partenza) return `${nome} ${p.partenza} prende in ${p.casa}${promo}${fine}`;
  const da = p.partenza ? ` da ${p.partenza}` : '';
  return `${nome}${da} ${p.cattura ? 'prende in' : 'in'} ${p.casa}${promo}${fine}`;
}

export function nomePezzo(p: LetteraPezzo): string {
  return NOMI[p];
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
