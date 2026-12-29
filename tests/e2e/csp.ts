// Prove e2e con il controllo della Content-Security-Policy (A2, SPEC_ANALISI 1.5).
//
// Tutte le prove devono importare `test` e `expect` da qui (non da '@playwright/test'): il controllo è un fixture
// automatico, quindi vale per tutta la suite senza altre righe nei singoli file. Il controllo è sul contesto del
// browser: costa un listener e un percorso per le richieste esterne, niente navigazioni in più.
//
// Cosa fa, per ogni prova:
// 1. ascolta le violazioni di CSP (la console le riporta come errore «Content Security Policy»); se una non è
//    attesa, la prova fallisce;
// 2. intercetta ogni richiesta verso un sito esterno (tutto ciò che non è localhost): la risponde con un errore e la
//    registra. Così nessuna prova tocca davvero Lichess, Chess.com o altri siti.
//
// Violazione attesa: la prova lo dichiara con `info.annotations.push({ type: 'csp-attesa', description: '<host>' })`
// e deve anche verificarla. Senza dichiarazione, la violazione fa fallire la prova.
import { test as base, expect } from '@playwright/test';

export * from '@playwright/test';

export const MOTIVO_CSP = /Content Security Policy|violates the following/i;

/** Richieste verso siti esterni (tutto ciò che non è questo computer): le registra e le blocca. */
export function eUnSitoEsterno(url: URL): boolean {
  return /^https?:$/.test(url.protocol) && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1';
}

export interface Controllo {
  /** Violazioni di CSP viste nel contesto (testo della console). */
  violazioni: string[];
  /** URL delle richieste esterne intercettate (bloccate). */
  esterne: string[];
}

export const test = base.extend<{ controlloCsp: Controllo }>({
  controlloCsp: [
    async ({ context }, use, info) => {
      const controllo: Controllo = { violazioni: [], esterne: [] };
      context.on('console', (m) => {
        if (m.type() === 'error' && MOTIVO_CSP.test(m.text())) controllo.violazioni.push(m.text());
      });
      await context.route(eUnSitoEsterno, (route) => {
        controllo.esterne.push(route.request().url());
        return route.abort('blockedbyclient');
      });
      await use(controllo);
      const attese = info.annotations.filter((a) => a.type === 'csp-attesa').map((a) => a.description ?? '');
      const inattese = controllo.violazioni.filter((v) => !attese.some((host) => v.includes(host)));
      if (inattese.length > 0) {
        throw new Error(`Violazioni di Content-Security-Policy non attese (${inattese.length}):\n- ${inattese.join('\n- ')}`);
      }
    },
    { auto: true },
  ],
});
