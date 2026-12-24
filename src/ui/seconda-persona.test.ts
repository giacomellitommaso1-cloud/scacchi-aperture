// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parlaATu, PRONOMI_TU, VERBI_TU } from './seconda-persona';

const CARTELLA = 'data/manual/spiegazioni';
const testi = readdirSync(CARTELLA).filter((f) => f.endsWith('.json'))
  .flatMap((f) => (JSON.parse(readFileSync(`${CARTELLA}/${f}`, 'utf8')) as { explanations: { base: string; deep: string }[] }).explanations)
  .flatMap((e) => [e.base, e.deep])
  .map((t) => t.replace(/\[\[[^\]]*\]\]/g, ' '));
const parole = new Set(testi.flatMap((t) => t.toLowerCase().split(/[^\p{L}]+/u)));

// Parole in «-i» dei testi esaminate una per una: non sono verbi rivolti a chi legge.
const NON_TU = new Set(('alfieri analisi avanti bersagli casi cavalli centrali chi compiti comuni cui dai dargli davanti degli dei di dieci difendersi '
  + 'difensori entrambi farsi fermarsi frequenti fronti fuori giocatori gli guai i lavori lolli lui mettendoci molti muovendosi nei neri occuparsi '
  + 'parti pedoni pezzi poi possibili problemi quasi qui quindi ripieghi risultati ritirarsi salvarli salvarsi si torri').split(' '));

// Imperativi con il pronome attaccato in «-lo, -la, -le, -ne» («difendilo»; quelli in «-ti, -mi, -ci, -li» ricadono nelle «-i»).
const conPronome = (t: string): string[] => t.toLowerCase().split(/[^\p{L}]+/u).filter((p) => /(lo|la|le|ne)$/.test(p));
// Imperativi in «-a» («arrocca»): sono uguali alla terza persona, quindi si guarda dove un imperativo comincia (inizio frase,
// dopo la punteggiatura o dopo «e», «poi» e simili).
const APERTURE_IN_A = /(?:^|[.!?:;«(,]|(?<!\p{L})(?:e|poi|ma|quindi|ora|prima|subito)(?=\s))\s*(\p{L}+a)(?![\p{L}’'])/giu;
const inApertura = (t: string): string[] => [...t.matchAll(APERTURE_IN_A)].map((m) => m[1]!.toLowerCase());

// Esaminate nei testi senza nota: nessuna è un imperativo (nomi, aggettivi, parole grammaticali, verbi in terza persona).
const NON_TU_PRONOME = new Set(('alla alle allo angolo attenzione bello cartello cavallo comune continuazione controlla conviene dalla '
  + 'dallo della delle difenderlo donne glielo la le livello lo materiale ne nella nello ordine pedone piccola piccolo posizione possibile '
  + 'quella quello sola solo sostiene spagnola spalle sulla sulle tavolo tenerne tiene tranquillo uguale utile vale').split(' '));
const NON_TU_A = new Set(('alla appena attacca attaccata controlla da della difesa donna fa guadagna guarda ha inchioda la lascia libera ma '
  + 'nella occupa ora para partita prima punta qualcosa quella questa resta rientra ripara ritirata scelta semiaperta senza sfida sistema '
  + 'sorveglia tocca tra trova una vienna').split(' '));

describe('il testo parla a «tu»', () => {
  it('pronomi e verbi, anche accanto a un apostrofo o dentro «»; la fascia e la terza persona no', () => {
    for (const t of ['Tocca a te.', 'La tua mossa.', 'Riprendi in d5.', 'Hai uno scacco.', 'Continua a dargli la caccia.', 'Non correre subito.', 'E giochi d4.', 'Poi «tu» muovi.']) {
      expect(parlaATu(t), t).toBe(true);
    }
    for (const t of ['Il Bianco continua con il cavallo.', 'La donna guarda i pedoni.', 'Il cavallo si toglie dai guai.', 'Entrambi i pezzi escono.', '[[l:P:e2e4]] è la prima scelta.', '']) {
      expect(parlaATu(t), t).toBe(false);
    }
  });

  it('nessuna parola in «-i» dei testi resta da esaminare', () => {
    const noti = new Set<string>([...PRONOMI_TU, ...VERBI_TU]);
    // Se fallisce: la parola nuova va in VERBI_TU (se parla a chi legge) o in NON_TU.
    expect([...parole].filter((p) => p.endsWith('i') && !noti.has(p) && !NON_TU.has(p))).toEqual([]);
  });

  it('gli imperativi con pronome e in «-a» si riconoscono', () => {
    expect(conPronome('Difendilo, poi prendine uno.')).toEqual(['difendilo', 'prendine']);
    expect(inApertura('Arrocca subito. Sviluppa il cavallo e porta la torre, poi gioca d4.')).toEqual(['arrocca', 'sviluppa', 'porta', 'gioca']);
  });

  // Se fallisce: un imperativo nuovo va in VERBI_TU, le altre parole in NON_TU_PRONOME o NON_TU_A.
  // Limite: un imperativo uguale a una terza persona già esaminata («Controlla il centro.») non si distingue.
  it('nei testi senza nota nessun imperativo con pronome o in «-a» resta da esaminare', () => {
    const senzaNota = testi.filter((t) => !parlaATu(t));
    expect([...new Set(senzaNota.flatMap(conPronome))].filter((p) => !NON_TU_PRONOME.has(p))).toEqual([]);
    expect([...new Set(senzaNota.flatMap(inApertura))].filter((p) => !NON_TU_A.has(p))).toEqual([]);
  });

  it('ogni testo con la seconda persona ha la nota', () => {
    expect(testi.length).toBeGreaterThan(600);
    const forme = new RegExp(`(?<![\\p{L}])(${[...PRONOMI_TU, ...VERBI_TU].join('|')})(?![\\p{L}])`, 'iu');
    const senzaNota = testi.filter((t) => !parlaATu(t));
    expect(senzaNota.filter((t) => forme.test(t))).toEqual([]);
    // I testi rivolti a «tu» ci sono davvero, e non sono tutti.
    expect(senzaNota.length).toBeGreaterThan(0);
    expect(senzaNota.length).toBeLessThan(testi.length);
  });
});
