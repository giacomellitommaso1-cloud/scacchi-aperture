// V6: spiegazioni (SPEC 6, V6). Ogni spiegazione pubblicata (nelle posizioni, nei pro e contro degli alberi, nei piani)
// si verifica con `core/explain`: markup valido, mosse legali, fatti ricalcolati e veri, parole di giudizio con un fatto,
// lunghezze. In più: nessun nome di fonte nel testo (SPEC 3.8, FORBIDDEN_TEXT_WORDS) e il controllo indipendente degli
// effetti di una mossa (`effetti-indipendente.ts`, V1-075).
import { FORBIDDEN_TEXT_WORDS } from '../../../src/core/params';
import { FASCIA_UTENTE, fraseDi, loadLexicon, verifyExplanation, words } from '../../../src/core/explain';
import type { ExplainData } from '../../../src/core/explain';
import type { Explanation } from '../../../src/core/model';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import { indiceDi } from './indice';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { controllaEffetti } from './effetti-indipendente';
import { controllaFrase } from './frase-indipendente';
import { controllaMateriale } from './materiale-indipendente';
import { applicaUci, positionKey } from '../../../src/core/chess';
import { controllaFasceTesti, controllaFrequenzeScritte, giroDi } from './fasce-testi';
import { jsonStabile } from '../segreti';
import type { AlberoPerFascia } from './fasce-testi';
import { FILE_FASCE_EXTRA } from './v5-uniti';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

export const LESSICO_FILE = 'data/manual/lessico-giudizi.json';

interface Sorgente {
  file: string;
  id: string;
  x: unknown;
}

/** Tutte le spiegazioni pubblicate, con il file e l'identificativo da citare in uno scarto. */
function spiegazioniDi(ctx: Contesto): Sorgente[] {
  const out: Sorgente[] = [];
  for (const rel of ctx.file) {
    const tipo = tipoDi(rel);
    if (!tipo) continue;
    const l = ctx.leggiJson(rel);
    if (!l.ok) continue; // già segnalato da V1
    if (tipo.nome === 'posizioni') {
      for (const r of vociDi(tipo, l.valore)) {
        if (!isObj(r) || !isObj(r['explanations'])) continue;
        for (const [mossa, x] of Object.entries(r['explanations'])) out.push({ file: rel, id: `${String(r['key'])} ${mossa}`, x });
      }
    } else if (tipo.nome === 'repertorio') {
      const file = isObj(l.valore) ? l.valore : {};
      lista(file['proposals']).forEach((pr, i) => {
        if (!isObj(pr)) return;
        const id = idVoce(pr, i);
        lista(pr['pros']).forEach((x, j) => out.push({ file: rel, id: `${id} pro ${j + 1}`, x }));
        lista(pr['cons']).forEach((x, j) => out.push({ file: rel, id: `${id} contro ${j + 1}`, x }));
      });
    } else if (tipo.nome === 'spiegazioni-coach') {
      vociDi(tipo, l.valore).forEach((x, i) => out.push({ file: rel, id: `#${i}`, x }));
    } else if (tipo.nome === 'piani') {
      const file = isObj(l.valore) ? l.valore : {};
      lista(file['plans']).forEach((pl, i) => {
        if (isObj(pl)) out.push({ file: rel, id: idVoce(pl, i), x: pl['explanation'] });
      });
    }
  }
  return out;
}

/** Nomi di fonte vietati nel testo: parole intere, senza maiuscole né accenti. */
export function fontiNelTesto(x: Explanation): string[] {
  const testo = [typeof x.base === 'string' ? x.base : '', typeof x.deep === 'string' ? x.deep : ''].join(' ');
  const parole = new Set(words(testo));
  return FORBIDDEN_TEXT_WORDS.filter((w) => parole.has(w));
}

const idTesto = (x: Explanation): string => JSON.stringify([x.pos, x.move, x.base, x.deep]);

/** Testo del coach → colori dei file d'origine (l'iniziale del nome) in cui compare. */
function coloriDOrigine(sorgenti: readonly Sorgente[]): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  for (const s of sorgenti) {
    if (tipoDi(s.file)?.nome !== 'spiegazioni-coach' || !isObj(s.x)) continue;
    const k = idTesto(s.x as unknown as Explanation);
    const colore = s.file.slice(s.file.lastIndexOf('/') + 1)[0]!;
    out.set(k, (out.get(k) ?? new Set()).add(colore));
  }
  return out;
}

/** `you` delle spiegazioni del coach pubblicate legate a una mossa: il file d'origine deve esserci e avere quel colore. */
function controllaColore(s: Sorgente, x: Explanation, origine: ReadonlyMap<string, ReadonlySet<string>>): string[] {
  if (tipoDi(s.file)?.nome !== 'posizioni' || x.author !== 'coach' || x.move === undefined) return [];
  const colori = origine.get(idTesto(x));
  if (!colori) return ['testo del coach che non è in data/manual/spiegazioni: colore del «tu» non verificabile'];
  return x.you !== undefined && colori.has(x.you) ? [] : [`you: «${String(x.you)}» non coincide con il colore del file d'origine (${[...colori].sort().join(', ')})`];
}

export const v6Spiegazioni: Controllo = {
  id: 'V6',
  nome: 'Spiegazioni',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const scarto = (file: string, id: string, tipo: string, motivo: string): void => {
      scarti.push({ file, id, tipo, motivo });
    };
    const sorgenti = spiegazioniDi(ctx);

    // Lessico dei giudizi (V1-019): senza di esso le parole di giudizio non si possono verificare.
    let lessico: ReturnType<typeof loadLexicon> | undefined;
    if (sorgenti.length > 0 || ctx.file.includes(LESSICO_FILE)) {
      const l = ctx.leggiJson(LESSICO_FILE);
      if (!l.ok) scarto(LESSICO_FILE, 'lessico', 'spiegazione', `lessico dei giudizi non leggibile: ${l.motivo}`);
      else {
        try {
          lessico = loadLexicon(l.valore, { sources: ctx.registro });
        } catch (e) {
          scarto(LESSICO_FILE, 'lessico', 'spiegazione', `lessico dei giudizi non valido: ${(e as Error).message.slice(0, 200)}`);
        }
      }
    }

    const idx = indiceDi(ctx);
    const nomiIt = new Map([...idx.aperture.values()].flatMap((a) => (a.nameIt ? [[a.name, a.nameIt] as const] : [])));
    const dati: ExplainData = {
      nameIt: (n) => nomiIt.get(n),
      position: (k) => idx.posizioni.get(k),
      tree: (id) => idx.alberi.get(id),
      opening: (id) => idx.aperture.get(id),
      puzzle: (id) => idx.puzzle.get(id),
      principle: (id) => idx.principi.get(id),
      history: (k) => idx.storia.get(k),
    };

    const origine = coloriDOrigine(sorgenti);
    // Fasce (V2-020 a.3): la più bassa degli alberi per fascia che hanno la mossa, dai file `rep/1…5` e dalle fasce extra.
    const perFascia: AlberoPerFascia[] = [...idx.alberi.values()].map((t) => ({ level: t.level, nodes: t.nodes as AlberoPerFascia['nodes'] }));
    if (ctx.esiste(FILE_FASCE_EXTRA)) {
      const e = ctx.leggiJson(FILE_FASCE_EXTRA);
      if (e.ok && isObj(e.valore)) {
        for (const lv of lista(e.valore['livelli']).filter(isObj)) {
          for (const t of lista(lv['trees']).filter(isObj)) perFascia.push({ level: Number(lv['level']), nodes: lista(t['nodes']).filter(isObj) as unknown as AlberoPerFascia['nodes'] });
        }
      }
    }
    const giro = giroDi(perFascia);
    let nonFasceVerificate = 0;
    let conFrase = 0, senzaFrase = 0;
    // Un testo pubblicato è «scritto a mano» solo se testo e fatti sono quelli di `data/manual`: `author` da solo non basta.
    // Le chiavi si ordinano: la pubblicazione le riordina.
    const impronta = (x: Obj): string => jsonStabile([x['pos'], x['move'], x['base'], x['deep'], x['facts']]);
    const scritti = new Set(sorgenti.filter((s) => tipoDi(s.file)?.nome === 'spiegazioni-coach' && isObj(s.x)).map((s) => impronta(s.x as Obj)));
    if (lessico !== undefined) {
      for (const s of sorgenti) {
        if (!isObj(s.x)) {
          scarto(s.file, s.id, 'spiegazione', 'la spiegazione manca o non è un oggetto');
          continue;
        }
        const x = s.x as unknown as Explanation;
        const motivi: string[] = [];
        const r = verifyExplanation(x, dati, lessico);
        if (!r.ok) motivi.push(...r.issues.map((i) => (i.path === '' ? i.reason : `${i.path}: ${i.reason}`)));
        // Secondo controllo, con regole riscritte a parte (V1-075).
        motivi.push(...controllaEffetti(s.x));
        motivi.push(...controllaColore(s, x, origine));
        // Il materiale detto deve restare fino in fondo alle linee intere del motore.
        if (typeof x.pos === 'string' && Array.isArray(x.facts)) {
          const prima = (k: string): string[] | undefined => idx.posizioni.get(k)?.eval?.pvs[0]?.moves;
          let daQ: string[] | undefined;
          try { if (typeof x.move === 'string') daQ = prima(positionKey(applicaUci(`${x.pos} 0 1`, x.move))); } catch { /* mossa illegale: già segnalata */ }
          motivi.push(...controllaMateriale(x.facts as { type: string }[], { pos: x.pos, move: x.move, daP: prima(x.pos), daQ }, x.author !== 'coach'));
        }
        // La frase del maestro (V2-032): quella scritta nel file e, per le posizioni, quella che l'app calcola dai fatti.
        if (typeof x.move === 'string') {
          const pubblicata = tipoDi(s.file)?.nome === 'posizioni';
          const frase = x.frase ?? (pubblicata ? fraseDi(x) : undefined);
          if (frase !== undefined) motivi.push(...controllaFrase(String(frase), x));
          if (pubblicata) { if (frase === undefined) senzaFrase++; else conFrase++; }
        } else if (x.frase !== undefined) motivi.push('frase: ammessa solo per le spiegazioni di una mossa');
        const fonti = fontiNelTesto(x);
        if (fonti.length > 0) motivi.push(`nome di fonte nel testo: ${fonti.join(', ')}`);
        // Nei testi pubblicati (non nelle bozze di data/manual, che si pubblicano solo se passano i controlli).
        const utente = tipoDi(s.file)?.nome === 'spiegazioni-coach' ? null : FASCIA_UTENTE.exec(`${String(x.base)} ${String(x.deep)}`);
        if (utente) motivi.push(`«${utente[0]}»: l'app non ha livelli, la fascia si dice a parole`);
        // Testi automatici: ogni frase con percentuale dice la fascia, e le frequenze vengono dalla fascia della mossa spiegata
        // (il giro). Testi scritti a mano e pubblicati: non dicono la fascia, quindi ogni affermazione sulla frequenza deve
        // essere vera anche nel giro (e nella somma): lo verifica `controllaFrequenzeScritte`.
        if (tipoDi(s.file)?.nome !== 'spiegazioni-coach') {
          const mossaSpiegata = typeof x.pos === 'string' && typeof x.move === 'string' ? giro(x.pos, x.move) : undefined;
          const testo = `${String(x.base)} ${String(x.deep)}`;
          const fatti = Array.isArray(x.facts) ? x.facts : [];
          const fasce = controllaFasceTesti(testo, fatti, mossaSpiegata);
          nonFasceVerificate += fasce.nonVerificate;
          if (x.author === 'coach' && scritti.has(impronta(s.x))) {
            motivi.push(...fasce.motivi.filter((m) => m.startsWith('frase con percentuale')));
            motivi.push(...controllaFrequenzeScritte([String(x.base), String(x.deep)], fatti, mossaSpiegata, dati.position));
          } else motivi.push(...fasce.motivi);
        }
        if (motivi.length > 0) scarto(s.file, s.id, 'spiegazione', `${motivi.slice(0, 3).join('; ')}${motivi.length > 3 ? `; e altri ${motivi.length - 3}` : ''}`);
      }
    }
    const avvisi: string[] = [];
    if (nonFasceVerificate > 0) avvisi.push(`fasce: ${nonFasceVerificate} frequenze di mosse che non sono negli alberi: la fascia non si verifica`);
    if (conFrase + senzaFrase > 0) avvisi.push(`frase del maestro: ${conFrase} spiegazioni di mossa ce l'hanno, ${senzaFrase} no (l'app usa il testo base)`);
    return { id: 'V6', nome: 'Spiegazioni', controllati: sorgenti.length, scarti, avvisi };
  },
};
