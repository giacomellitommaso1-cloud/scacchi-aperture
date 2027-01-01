// Le schermate non devono avere parole scritte nel codice: passano tutte da `testi`, altrimenti in inglese restano in italiano.
// Si guardano il testo nel JSX, gli attributi che si leggono e le stringhe che sembrano frasi italiane.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const SRC = resolve(__dirname, '..');

/** Schermate ancora da portare in `testi`: l'elenco si può solo accorciare. */
const DA_FARE = ['screens/Corso.tsx', 'screens/Crediti.tsx', 'screens/Statistiche.tsx', 'screens/corso-esercizi.tsx', 'screens/puzzle/Esercizio.tsx'];
/** Stringhe che non si mostrano, o che hanno già le due lingue nel file. */
const AMMESSE: Record<string, RegExp> = {
  'screens/puzzle/temi.ts': /./, // i nomi dei temi, in italiano e inglese
  'screens/esplora-ricerca.ts': /^il lo la /, // parole ignorate dalla ricerca
  'screens/Impostazioni.tsx': /^Esc$/, // nome del tasto
  'screens/PrimiPassi.tsx': /^primi passi: /, // messaggio di un errore interno
};

const LETTI = /^(aria-label|aria-description|aria-roledescription|title|alt|placeholder|etichetta|titolo|frase|label|messaggio)$/;
const ITALIANO = /[àèéìòù’«»]\s|\s[«»]|(^|\s)(il|lo|la|le|gli|un|una|di|del|della|che|non|per|con|sono|è|questa|questo|nessun[ao]?)\s/i;

const elenco = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? elenco(join(d, e.name)) : /\.tsx?$/.test(e.name) && !/\.test\./.test(e.name) ? [join(d, e.name)] : []);

export function testiNelCodice(nome: string, codice: string): string[] {
  const sorgente = ts.createSourceFile(nome, codice, ts.ScriptTarget.Latest, true, nome.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const trovati: string[] = [];
  const guarda = (n: ts.Node): void => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    if (ts.isJsxText(n)) {
      if (/\p{L}{2,}/u.test(n.text)) trovati.push(n.text.trim());
    } else if (ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n)) {
      const attributo = ts.isJsxAttribute(n.parent) ? n.parent.name.getText() : null;
      if (attributo && LETTI.test(attributo) ? /\p{L}{2,}/u.test(n.text) : attributo !== 'class' && !n.text.startsWith('<') && ITALIANO.test(n.text)) {
        trovati.push(n.text);
      }
    }
    ts.forEachChild(n, guarda);
  };
  guarda(sorgente);
  return trovati;
}

describe('niente testi scritti nel codice di screens e ui', () => {
  it('la ricerca trova quelli che cerca', () => {
    expect(testiNelCodice('a.tsx', 'const x = <p aria-label="Mosse">Torna a Oggi {"non c\'è più"}</p>;')).toHaveLength(3);
    expect(testiNelCodice('a.tsx', 'const x = <p class="a b" aria-label={testo("ui.mosse")}>{n} · {m}</p>;')).toEqual([]);
  });

  const file = [...elenco(join(SRC, 'screens')), ...elenco(join(SRC, 'ui'))];
  it('fuori dall’elenco «da fare» non ce ne sono', () => {
    const trovati = file.flatMap((f) => {
      const nome = relative(SRC, f).split('\\').join('/');
      if (DA_FARE.includes(nome)) return [];
      return testiNelCodice(f, readFileSync(f, 'utf8')).filter((t) => !AMMESSE[nome]?.test(t)).map((t) => `${nome}: ${t}`);
    });
    expect(trovati).toEqual([]);
  });

  it('l’elenco «da fare» contiene solo file che ne hanno ancora', () => {
    expect(DA_FARE.filter((n) => testiNelCodice(n, readFileSync(join(SRC, n), 'utf8')).length === 0)).toEqual([]);
  });
});
