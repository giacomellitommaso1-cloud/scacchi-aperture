// L'app è unica (SPEC_UNICA): nei testi dell'interfaccia non compaiono «livello», «fascia» né «giro».
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const sorgenti = (cartella: string): string[] => readdirSync(cartella, { withFileTypes: true }).flatMap((v) => {
  const p = join(cartella, v.name);
  if (v.isDirectory()) return sorgenti(p);
  return /\.tsx?$/.test(v.name) && !/\.test\.|fixture/.test(v.name) ? [p] : [];
});

/** Testi scritti nel codice: stringhe, pezzi di template e testo JSX. I nomi di variabili, classi e percorsi non contano. */
function testi(file: string): string[] {
  const out: string[] = [];
  const visita = (n: ts.Node): void => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    if (ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddle(n) || ts.isTemplateTail(n) || ts.isJsxText(n)) out.push(n.text);
    ts.forEachChild(n, visita);
  };
  visita(ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true));
  return out;
}

/** «allo stesso livello» parla di due mosse, non dell'utente. */
const VIETATO = /(?<!stesso )\b(livell[oi]|fasc[ia]a|fasce)\b|\bgiro \d/i;

describe('nessun testo con «livello» o «fascia»', () => {
  // `core/model` ha i messaggi tecnici del controllo dei dati, `core/params` le etichette usate solo dagli script.
  it.each(['src/app', 'src/screens', 'src/ui', 'src/trainer', 'src/puzzles', 'src/course', 'src/storage', 'src/board', 'src/data', 'src/engine', 'src/sfida', 'src/maestri', 'src/partite'])('%s', (cartella) => {
    const file = sorgenti(cartella);
    expect(file.flatMap((f) => testi(f).filter((t) => VIETATO.test(t)).map((t) => `${f}: ${t.trim()}`))).toEqual([]);
  });
});
