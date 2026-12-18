// Test di V10 (glossario `nomi-it.tsv` e principi `principi.json`). File di prova inventati, con un difetto alla volta.
import { describe, expect, it } from 'vitest';
import { ctxProva } from './contesto-prova';
import { analizzaGlossario, GLOSSARIO_FILE } from './glossario';
import { controllaPrincipio, PRINCIPI_FILE, v10NomiPrincipi } from './v10-nomi-principi';

const APERTURE = { formatVersion: 1, openings: [{ name: "King's Pawn", family: "King's Pawn" }, { name: 'Scotch Game: Mieses', family: 'Scotch Game' }, { name: 'Scotch Game', family: 'Scotch Game' }] };
/** Archivio in cui "Scotch Game" è solo una famiglia (non un nome): per testare la regola della variante. */
const APERTURE_SOLO_FAMIGLIA = { formatVersion: 1, openings: [{ name: "King's Pawn", family: "King's Pawn" }, { name: 'Scotch Game: Mieses', family: 'Scotch Game' }] };
const BUONO = "# fonte: team-text\n# formato: nome inglese<TAB>nome italiano<TAB>famiglia|variante\nKing's Pawn\tAperture di Re\tfamiglia\nScotch Game\tPartita Scozzese\tfamiglia\n";
const PRINCIPI = { formatVersion: 1, principles: [{ id: 'sviluppo', check: 'sviluppo', text: 'testo', status: 'bozza', src: 'T1' }, { id: 'stesso', check: 'stessoPezzo', params: { minLightDeveloped: 2 }, text: 'testo', status: 'bozza', src: 'T1' }] };

interface Opzioni {
  locale?: boolean;
  /** `null` = file dei principi assente. */
  principi?: unknown;
  apertura?: unknown;
}

function esegui(glossario: string | undefined, opz: Opzioni = {}) {
  const principi = opz.principi === undefined ? PRINCIPI : opz.principi;
  const file: Record<string, unknown> = { 'public/data/openings.json.gz': opz.apertura ?? APERTURE };
  if (glossario !== undefined) file[GLOSSARIO_FILE] = glossario;
  if (principi !== null) file[PRINCIPI_FILE] = principi;
  return v10NomiPrincipi.esegui(ctxProva(file, { locale: opz.locale ?? false }));
}
const motivi = (r: ReturnType<typeof esegui>): string[] => r.scarti.map((s) => s.motivo);

describe('V10: glossario dei nomi italiani', () => {
  it('file buono: nessuno scarto, commenti esclusi dal conteggio', () => {
    const r = esegui(BUONO);
    expect(r.scarti).toEqual([]);
    expect(r.controllati).toBe(2 + 2); // 2 righe di glossario + 2 principi
  });

  it('riga con CRLF: scarto', () => {
    const r = esegui(BUONO.replace('Partita Scozzese\tfamiglia\n', 'Partita Scozzese\tfamiglia\r\n'));
    expect(motivi(r).some((m) => /CRLF/.test(m))).toBe(true);
  });

  it('spazi ai bordi di un campo: scarto', () => {
    const r = esegui(BUONO.replace('\tAperture di Re\t', '\t Aperture di Re\t'));
    expect(motivi(r).some((m) => /spazi ai bordi/.test(m))).toBe(true);
  });

  it('formato sbagliato (due campi) o tipo non ammesso: scarto', () => {
    expect(motivi(esegui(BUONO + 'King\'s Gambit\tGambetto\n')).some((m) => /3 campi/.test(m))).toBe(true);
    expect(motivi(esegui(BUONO + 'King\'s Gambit\tGambetto di Re\tcosa\n')).some((m) => /tipo "cosa" non ammesso/.test(m))).toBe(true);
  });

  it('nome inglese duplicato o nome italiano duplicato: scarto', () => {
    expect(motivi(esegui(BUONO + "King's Pawn\tAltro nome\tfamiglia\n")).some((m) => /nome inglese duplicato/.test(m))).toBe(true);
    expect(motivi(esegui(BUONO + "King's Gambit\tAperture di Re\tfamiglia\n")).some((m) => /nome italiano duplicato/.test(m))).toBe(true);
  });

  it('riga "famiglia" che non è una famiglia dell\'archivio: scarto', () => {
    const r = esegui(BUONO + "Sicilian Dragon\tDrago\tfamiglia\n");
    expect(motivi(r).some((m) => /non è una famiglia dell'archivio/.test(m))).toBe(true);
  });

  it('riga "famiglia" con un nome che non è famiglia (anche con una differenza di maiuscole): scarto', () => {
    expect(motivi(esegui(BUONO.replace("King's Pawn", "king's pawn"))).some((m) => /non è una famiglia dell'archivio/.test(m))).toBe(true);
    expect(motivi(esegui(BUONO + "Scotch Game: Mieses\tScozzese Mieses\tfamiglia\n")).some((m) => /non è una famiglia dell'archivio/.test(m))).toBe(true);
  });

  it('riga "variante" che è un nome dell\'archivio: nessuno scarto', () => {
    const r = esegui(BUONO + "Scotch Game: Mieses\tScozzese Mieses\tvariante\n");
    expect(r.scarti).toEqual([]);
  });

  it('riga "variante" che non è un nome dell\'archivio: scarto', () => {
    const r = esegui(BUONO + "Sicilian Dragon\tDrago\tvariante\n", { apertura: APERTURE_SOLO_FAMIGLIA });
    expect(motivi(r).some((m) => /non è un nome dell'archivio/.test(m))).toBe(true);
  });

  it('riga "variante" con un nome che è solo una famiglia: scarto', () => {
    const r = esegui(BUONO.replace('Scotch Game\tPartita Scozzese\tfamiglia', 'Scotch Game\tPartita Scozzese\tvariante'), { apertura: APERTURE_SOLO_FAMIGLIA });
    expect(motivi(r).some((m) => /non è un nome dell'archivio/.test(m))).toBe(true);
  });

  it('glossario assente: scarto', () => {
    expect(motivi(esegui(undefined)).some((m) => /assente/.test(m))).toBe(true);
  });

  it('archivio delle aperture illeggibile: scarto del confronto', () => {
    const r = esegui(BUONO, { apertura: new Error('gzip non valido') });
    expect(motivi(r).some((m) => /archivio delle aperture non leggibile/.test(m))).toBe(true);
  });

  it('analizzaGlossario: riga vuota e campo vuoto sono errori', () => {
    const e = analizzaGlossario('X\tY\tfamiglia\n\n\tY\tfamiglia\n');
    expect(e.errori.map((x) => x.riga)).toEqual([2, 3]);
  });
});

describe('V10: file dei principi obbligatorio', () => {
  it('principi.json assente in modalità severa: scarto', () => {
    const r = esegui(BUONO, { principi: null });
    expect(r.scarti.some((s) => s.file === PRINCIPI_FILE && /illeggibile o assente/.test(s.motivo))).toBe(true);
    expect(r.avvisi).toEqual([]);
  });

  it('principi.json illeggibile in modalità severa: scarto con il motivo', () => {
    const r = esegui(BUONO, { principi: new Error('JSON non valido') });
    expect(r.scarti.some((s) => s.file === PRINCIPI_FILE && /illeggibile o assente \(JSON non valido\)/.test(s.motivo))).toBe(true);
  });

  it('principles che non è un elenco: scarto', () => {
    const r = esegui(BUONO, { principi: { formatVersion: 1, principles: 'sviluppo' } });
    expect(r.scarti.some((s) => s.file === PRINCIPI_FILE && /senza un elenco "principles"/.test(s.motivo))).toBe(true);
  });

  it('elenco di principi vuoto: scarto', () => {
    const r = esegui(BUONO, { principi: { formatVersion: 1, principles: [] } });
    expect(r.scarti.some((s) => s.file === PRINCIPI_FILE && /vuoto/.test(s.motivo))).toBe(true);
  });

  it('principi.json mancante con --locale: solo avviso, nessuno scarto del file', () => {
    const r = esegui(BUONO, { principi: null, locale: true });
    expect(r.scarti.filter((s) => s.file === PRINCIPI_FILE)).toEqual([]);
    expect(r.avvisi.join(' ')).toMatch(/principi\.json/);
  });

  it('principi di un file buono: nessuno scarto dei principi', () => {
    const r = esegui(BUONO);
    expect(r.scarti.filter((s) => s.file === PRINCIPI_FILE)).toEqual([]);
  });
});

describe('V10: principi', () => {
  it('controllo che è una funzione di principles.ts, con parametri coerenti: nessuno scarto', () => {
    expect(controllaPrincipio({ id: 'x', check: 'sviluppo' })).toEqual([]);
    expect(controllaPrincipio({ id: 'x', check: 'stessoPezzo', params: { minLightDeveloped: 2 } })).toEqual([]);
  });

  it('controllo inesistente: scarto', () => {
    expect(controllaPrincipio({ id: 'x', check: 'nonEsiste' })[0]).toMatch(/non è una funzione/);
    expect(controllaPrincipio({ id: 'x', check: 'analizzaStoria' })[0]).toMatch(/non è una funzione|senza parametri/);
  });

  it('minLightDeveloped diverso da PRINCIPLES: scarto', () => {
    expect(controllaPrincipio({ id: 'x', check: 'donnaPresto', params: { minLightDeveloped: 3 } })[0]).toMatch(/diverso da PRINCIPLES/);
  });

  it('parametro non usato dal controllo: scarto', () => {
    expect(controllaPrincipio({ id: 'x', check: 'centro', params: { minLightDeveloped: 2 } })[0]).toMatch(/non usato dal controllo "centro"/);
  });

  it('principio con id duplicato nel file: scarto', () => {
    const r = esegui(BUONO, { principi: { formatVersion: 1, principles: [PRINCIPI.principles[0], PRINCIPI.principles[0]] } });
    expect(motivi(r).some((m) => /duplicato/.test(m))).toBe(true);
  });
});
