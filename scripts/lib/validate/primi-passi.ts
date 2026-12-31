// V1, `data/manual/primi-passi.json` (testi ed esempi di «Primi passi», SPEC_HUB 7): forma, approvazione dell'utente,
// stesse chiavi nelle due lingue, lunghezze, segnaposto, posizioni valide e mosse legali secondo chess.js.
// I risultati degli esercizi si generano nell'app (src/course/generatore.ts): qui non si ricalcolano.
import { applicaUci, caricaPosizione } from '../../../src/core/chess';
import { FORMAT_VERSION, hasSource } from '../../../src/core/model';
import type { Errors, SourceCtx } from '../../../src/core/model';

export const LUNGHEZZA_MASSIMA = 160;
const TAPPE = [1, 2, 3, 4, 5, 6];
const CONSEGNE = ['porta1', 'porta2', 'cattura', 'case', 'scacco'];
const SEGNAPOSTO = ['{pezzo}', '{casa}'];

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const segnaposto = (t: string): string[] => (t.match(/\{[^}]*\}/g) ?? []).sort();

export function validaPrimiPassi(v: unknown, ctx: SourceCtx, p: string): Errors {
  const errori: Errors = [];
  const no = (path: string, reason: string): void => void errori.push({ path: `${p}.${path}`, reason });
  if (!isObj(v)) return [{ path: p, reason: 'serve un oggetto' }];
  if (v['formatVersion'] !== FORMAT_VERSION) no('formatVersion', `attesa ${FORMAT_VERSION}`);
  if (v['status'] !== 'approvato') no('status', 'i testi si pubblicano solo se approvati dall\'utente');
  const a = v['approvazione'];
  if (!isObj(a) || !/^\d{4}-\d{2}-\d{2}$/.test(String(a['data'])) || typeof a['frase'] !== 'string' || a['frase'].trim() === '') {
    no('approvazione', 'servono la data e la frase dell\'approvazione');
  }
  if (typeof v['src'] !== 'string' || !hasSource(ctx, v['src'])) no('src', 'fonte assente dal registro');

  const it = v['it'];
  const en = v['en'];
  if (!isObj(it) || !isObj(en)) no('it', 'servono i testi nelle due lingue (it, en)');
  else {
    if (Object.keys(it).sort().join() !== Object.keys(en).sort().join()) no('en', 'chiavi diverse da quelle italiane');
    for (const c of CONSEGNE) if (!(`consegna.${c}` in it)) no(`it.consegna.${c}`, 'consegna mancante');
    for (const t of TAPPE) for (const parte of ['titolo', 'spiegazione', 'consegna']) {
      if (!(`tappa${t}.${parte}` in it)) no(`it.tappa${t}.${parte}`, 'testo mancante');
    }
    for (const [lingua, testi] of [['it', it], ['en', en]] as const) {
      // Caso peggiore: il nome di pezzo più lungo.
      const pezzo = Object.entries(testi).filter(([k]) => k.startsWith('pezzo.')).map(([, t]) => String(t)).sort((x, y) => y.length - x.length)[0] ?? '';
      for (const [k, t] of Object.entries(testi)) {
        if (typeof t !== 'string' || t.trim() === '') { no(`${lingua}.${k}`, 'testo vuoto o non è una stringa'); continue; }
        if (segnaposto(t).some((s) => !SEGNAPOSTO.includes(s))) no(`${lingua}.${k}`, 'segnaposto sconosciuto');
        const lungo = t.replaceAll('{pezzo}', pezzo).replaceAll('{casa}', 'e4').length;
        if (lungo > LUNGHEZZA_MASSIMA) no(`${lingua}.${k}`, `${lungo} caratteri (massimo ${LUNGHEZZA_MASSIMA})`);
        const italiano = it[k];
        if (lingua === 'en' && typeof italiano === 'string' && segnaposto(t).join() !== segnaposto(italiano).join()) no(`en.${k}`, 'segnaposto diversi dall\'italiano');
      }
    }
  }

  const esempi = v['esempi'];
  if (!Array.isArray(esempi) || esempi.map((e) => (isObj(e) ? e['tappa'] : undefined)).join() !== TAPPE.join()) {
    no('esempi', 'serve un esempio per ogni tappa, da 1 a 6');
    return errori;
  }
  esempi.forEach((e: Obj, i) => {
    const fen = e['fen'];
    const mosse = e['expect'];
    if (typeof fen !== 'string') return no(`esempi[${i}].fen`, 'manca la posizione');
    try { caricaPosizione(fen); } catch { return no(`esempi[${i}].fen`, 'posizione non valida'); }
    if (!Array.isArray(mosse) || mosse.length === 0 || new Set(mosse).size !== mosse.length) return no(`esempi[${i}].expect`, 'serve un elenco di mosse senza doppioni');
    for (const m of mosse) {
      try { applicaUci(fen, String(m)); } catch { no(`esempi[${i}].expect`, `mossa non legale: ${String(m).slice(0, 8)}`); }
    }
  });
  return errori;
}
