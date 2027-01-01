// «Primi passi» (SPEC_HUB 7, DESIGN_V3 4.26): sei tappe per chi non muove ancora i pezzi. Ogni tappa è un esempio guidato
// (dai testi approvati) e tre esercizi ricavati dalle regole (`course/generatore`); nella sesta i tre esercizi sono puzzle
// di matto in una mossa. Nessun testo scacchistico qui e nessun giudizio di qualità: conta solo ciò che le regole dicono.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { dimenticaDuello, duelloInAttesa } from '../app/primo-avvio';
import { barraPropria } from '../app/schermo-intero';
import { applicaUci, caricaPosizione } from '../core/chess';
import { PRIMI_PASSI } from '../core/params';
import { avanza, leggiProgressi, salvaProgresso } from '../course/progressi';
import { eserciziTappa, giudicaCasa, giudicaEsercizio, type Esercizio, type TappaGenerata } from '../course/generatore';
import { caricaPrimiPassi, type TestiPrimiPassi } from './primi-passi-testi';
import { lettorePuzzle, prossimoPuzzle } from '../puzzles';
import { linguaAttiva, testo } from '../testi';
import { Pulsante, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Scacchiera } from '../ui/Scacchiera';
import { StatoVuoto } from '../ui/StatoVuoto';
import { Timbro } from '../ui/Timbro';
import { mostraToast } from '../ui/toast';
import { Avanzamento, Barra } from '../ui/Titoli';
import './primi-passi.css';

const TAPPE = Array.from({ length: PRIMI_PASSI.tappe }, (_, i) => i + 1);
const idTappa = (n: number): string => `primi-${n}`;
/** Le ultime posizioni viste: rifacendo una tappa non tornano subito. */
const CHIAVE_VISTE = 'scacchi-aperture:primi-passi-viste';

type Prova =
  | { tipo: 'esempio'; fen: string; expect: string[] }
  | { tipo: 'matto'; fen: string }
  | Esercizio;

const viste = (): string[] => {
  try {
    const x = JSON.parse(localStorage.getItem(CHIAVE_VISTE) ?? '[]') as unknown;
    return Array.isArray(x) ? x.filter((v): v is string => typeof v === 'string') : [];
  } catch { return []; }
};

/** Tre posizioni di matto in una mossa dai puzzle, dalle più facili, con il Bianco che muove. */
async function matti(seme: number): Promise<Prova[]> {
  const lettore = lettorePuzzle();
  const visti = new Set<string>();
  const prove: Prova[] = [];
  for (let i = 0; i < 40 && prove.length < PRIMI_PASSI.eserciziPerTappa; i++) {
    const scelta = await prossimoPuzzle(lettore, { tentativi: [], seme: `${seme}:${i}`, tema: 'mateIn1', bersaglio: 600, giaVisti: visti });
    if (!scelta) break;
    visti.add(scelta.puzzle.id);
    const fen = applicaUci(scelta.puzzle.fen, scelta.puzzle.moves[0]!);
    if (fen.split(' ')[1] === 'w') prove.push({ tipo: 'matto', fen });
  }
  if (prove.length < PRIMI_PASSI.eserciziPerTappa) throw new Error('primi passi: mancano i matti in una mossa');
  return prove;
}

async function preparaTappa(n: number, t: TestiPrimiPassi, seme: number): Promise<Prova[]> {
  const esempio = t.esempi.find((e) => e.tappa === n)!;
  const prima: Prova = { tipo: 'esempio', fen: esempio.fen, expect: esempio.expect };
  if (n === PRIMI_PASSI.tappe) return [prima, ...(await matti(seme))];
  const prima10 = viste();
  const esercizi = eserciziTappa(n as TappaGenerata, seme, prima10);
  try { localStorage.setItem(CHIAVE_VISTE, JSON.stringify([...prima10, ...esercizi.map((e) => e.firma)].slice(-10))); } catch { /* solo per non ripetere */ }
  return [prima, ...esercizi];
}

/** Esce da Primi passi: se un link di duello aspettava, si va lì. */
function lascia(hash: string): void {
  const duello = duelloInAttesa();
  dimenticaDuello();
  window.location.replace(duello ?? hash);
}

export function PrimiPassi() {
  const lingua = linguaAttiva.value;
  const [dati, setDati] = useState<TestiPrimiPassi | null | undefined>();
  const [fatte, setFatte] = useState<ReadonlySet<number> | null>(null);
  /** `0` = l'elenco finale. */
  const [tappa, setTappa] = useState<number | null>(null);
  const [giro, setGiro] = useState(0);
  const [guasto, setGuasto] = useState(false);

  // Usciti da Primi passi in qualunque modo (anche con «Indietro» del telefono), il link del duello messo da parte si toglie.
  useEffect(() => () => dimenticaDuello(), []);
  useLayoutEffect(() => {
    barraPropria.value = true;
    return () => { barraPropria.value = false; };
  }, []);
  useEffect(() => {
    let vivo = true;
    setGuasto(false);
    caricaPrimiPassi(lingua).then((t) => { if (vivo) setDati(t); }, () => { if (vivo) setGuasto(true); });
    return () => { vivo = false; };
  }, [lingua, giro]);
  useEffect(() => {
    let vivo = true;
    const parti = (s: Set<number>) => {
      if (!vivo) return;
      setFatte(s);
      setTappa(TAPPE.find((n) => !s.has(n)) ?? 0);
    };
    apriStorage().then(leggiProgressi).then(
      (p) => parti(new Set(TAPPE.filter((n) => p.some((x) => x.lessonId === idTappa(n) && x.state === 'completata')))),
      () => parti(new Set()),
    );
    return () => { vivo = false; };
  }, []);

  const finita = (n: number): void => {
    setFatte((s) => new Set([...(s ?? []), n]));
    void (async () => {
      try {
        const st = await apriStorage();
        const prima = (await leggiProgressi(st)).find((x) => x.lessonId === idTappa(n));
        await salvaProgresso(st, avanza(prima, { lessonId: idTappa(n), step: PRIMI_PASSI.eserciziPerTappa, completa: true }));
      } catch {
        mostraToast(testo('stato.nonSalvato'));
      }
    })();
  };

  const titolo = testo('passi.titolo');
  if (guasto || dati === null || dati === undefined || !fatte || tappa === null) {
    return (
      <div class="passi">
        <Barra esci titolo={titolo} onIndietro={() => lascia('#/oggi')} />
        {guasto ? <StatoErrore onRiprova={() => setGiro((g) => g + 1)} />
          : dati === null ? <StatoVuoto maestro={impostazioni.value.maestro} frase={testo('corso.vuoto')} azione={<Pulsante variante="primario" href="#/oggi">{testo('comune.tornaOggi')}</Pulsante>} />
            : <StatoCaricamento />}
      </div>
    );
  }
  if (tappa === 0) return <Elenco dati={dati} onRifai={setTappa} />;
  return (
    <Tappa
      key={tappa} n={tappa} dati={dati}
      onFinita={() => finita(tappa)}
      onAvanti={() => setTappa(TAPPE.find((n) => n !== tappa && !fatte.has(n)) ?? 0)}
    />
  );
}

function Elenco({ dati, onRifai }: { dati: TestiPrimiPassi; onRifai: (n: number) => void }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h.current?.focus({ preventScroll: true }); }, []);
  const duello = duelloInAttesa();
  return (
    <div class="passi passi-elenco" data-testid="passi" data-fase="elenco">
      <Barra esci titolo={testo('passi.titolo')} onIndietro={() => lascia('#/oggi')} />
      <h2 ref={h} tabIndex={-1} class="passi-titolo">{testo('passi.fine')}</h2>
      <p>{dati.testi['chiusura']}</p>
      <Pulsante variante="primario" largo onClick={() => lascia('#/repertorio')} data-testid="passi-apertura">{testo(duello ? 'passi.duello' : 'passi.primaApertura')}</Pulsante>
      <ul class="passi-tappe">
        {TAPPE.map((n) => (
          <li key={n}>
            <button type="button" class="passi-voce" onClick={() => onRifai(n)} data-rifai={n}>
              <span class="passi-numero" aria-hidden="true">{n}</span>
              <span>{dati.testi[`tappa${n}.titolo`]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tappa({ n, dati, onFinita, onAvanti }: { n: number; dati: TestiPrimiPassi; onFinita: () => void; onAvanti: () => void }) {
  const t = dati.testi;
  const [seme] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const [prove, setProve] = useState<Prova[] | null>(null);
  const [guasto, setGuasto] = useState(false);
  const [giro, setGiro] = useState(0);
  const [i, setI] = useState(0);
  const [fen, setFen] = useState('');
  const [mosse, setMosse] = useState<string[]>([]);
  const [ultima, setUltima] = useState<string>();
  const [toccate, setToccate] = useState<string[]>([]);
  const [risolta, setRisolta] = useState(false);
  /** La frase del maestro dopo un tentativo; `dove` la distingue per chi ascolta. */
  const [esito, setEsito] = useState<{ frase: string; dove: string; bene: boolean } | null>(null);
  const titolo = useRef<HTMLHeadingElement>(null);
  const consegna = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let vivo = true;
    setGuasto(false);
    preparaTappa(n, dati, seme).then((p) => { if (vivo) { setProve(p); setFen(p[0]!.fen); } }, () => { if (vivo) setGuasto(true); });
    return () => { vivo = false; };
  }, [giro]);
  // All'inizio della tappa il fuoco va al titolo, poi a ogni consegna.
  useEffect(() => {
    if (!prove) return;
    window.scrollTo(0, 0);
    (i === 0 ? titolo : consegna).current?.focus({ preventScroll: true });
  }, [prove, i]);
  // Risolta: il fuoco va su «Avanti», che prima non c'era (e la pagina scorre quanto serve per vederlo).
  useEffect(() => { if (risolta) document.querySelector<HTMLElement>('[data-testid="passi-avanti"]')?.focus(); }, [risolta]);

  const prova = prove?.[i];
  const ultimaProva = prove !== null && i === prove.length - 1;

  const riuscito = (): void => {
    setRisolta(true);
    setEsito({ frase: t['frase.giusto']!, dove: '', bene: true });
    if (ultimaProva) onFinita();
  };
  const no = (chiave: string, dove: string): void => setEsito({ frase: t[chiave]!, dove, bene: false });

  const onMossa = (m: { uci: string; fenDopo: string }): boolean => {
    if (!prova || risolta || prova.tipo === 'case') return false;
    if (prova.tipo === 'esempio' || prova.tipo === 'matto') {
      const va = prova.tipo === 'esempio' ? prova.expect.includes(m.uci) : caricaPosizione(m.fenDopo).isCheckmate();
      if (!va) { no('frase.sbagliato', m.uci.slice(2, 4)); return false; }
      setFen(m.fenDopo); setUltima(m.uci); riuscito();
      return true;
    }
    const g = giudicaEsercizio(prova, mosse, m.uci);
    if (!('fen' in g)) {
      no(g.esito === 'illegale' ? 'frase.nonPermessa' : 'frase.sbagliato', m.uci.slice(2, 4));
      return false;
    }
    setFen(g.fen); setUltima(m.uci); setMosse([...mosse, m.uci]);
    if (g.esito === 'risolto') riuscito(); else setEsito(null);
    return true;
  };
  const onCasa = (casa: string): void => {
    if (prova?.tipo !== 'case' || risolta || casa === prova.da) return;
    const g = giudicaCasa(prova, toccate, casa);
    if (g.esito === 'sbagliata') no('frase.casaSbagliata', casa);
    else if (g.esito !== 'gia-toccata') {
      setToccate([...toccate, casa]);
      if (g.esito === 'completato') riuscito();
      else setEsito({ frase: testo('passi.ancora', { n: g.mancanti }), dove: casa, bene: true });
    }
  };
  const avanti = (): void => {
    if (ultimaProva) { onAvanti(); return; }
    setI(i + 1); setFen(prove![i + 1]!.fen); setMosse([]); setUltima(undefined); setToccate([]); setRisolta(false); setEsito(null);
  };

  const frase = (): string => {
    if (!prova) return '';
    if (prova.tipo === 'esempio') return t[`tappa${n}.consegna`]!;
    if (prova.tipo === 'matto') return testo('passi.matto');
    return t[`consegna.${prova.consegna}`]!
      .replace('{pezzo}', t[`pezzo.${prova.pezzo}`]!)
      .replace('{casa}', 'casa' in prova ? prova.casa : '');
  };
  const segnata = prova?.tipo === 'porta' || prova?.tipo === 'cattura' ? prova.casa : undefined;
  const orientamento = prova && prova.fen.split(' ')[1] === 'b' ? 'nero' : 'bianco';

  return (
    <div class="passi passi-gioco" data-testid="passi" data-tappa={n} data-prova={i} data-tipo={prova?.tipo} data-seme={seme} data-risolta={risolta ? 'si' : 'no'}>
      <Barra esci titolo={testo('passi.titolo')} sotto={testo('passi.tappa', { n })} onIndietro={() => lascia('#/oggi')} />
      <div class="passi-sopra">
        <Avanzamento fatte={i + (risolta ? 1 : 0)} totale={PRIMI_PASSI.eserciziPerTappa + 1} />
        <Pulsante variante="testuale" onClick={() => lascia('#/oggi')} data-testid="passi-so">{testo('passi.so')}</Pulsante>
      </div>
      <div class="passi-testo">
        <h2 ref={titolo} tabIndex={-1} class="passi-titolo">{t[`tappa${n}.titolo`]}</h2>
        {i === 0 && <p>{t[`tappa${n}.spiegazione`]}</p>}
        <p ref={consegna} tabIndex={-1} class="passi-consegna" data-testid="passi-consegna">{frase()}</p>
        {segnata && <p class="solo-lettori">{testo('passi.casaSegnata', { casa: segnata })}</p>}
      </div>
      <div class="passi-campo">
        {guasto ? <StatoErrore onRiprova={() => setGiro((g) => g + 1)} /> : !prova ? <StatoCaricamento /> : (
          <Scacchiera
            key={i}
            fen={fen}
            ultimaMossa={ultima}
            orientamento={orientamento}
            bloccata={risolta}
            cerchi={[
              ...(segnata && !risolta ? [{ casa: segnata, tipo: 'alternativa' as const }] : []),
              ...toccate.map((casa) => ({ casa, tipo: 'giusta' as const })),
            ]}
            suoni={impostazioni.value.suoni}
            volume={impostazioni.value.volume}
            latoMassimo={640}
            onMossa={onMossa}
            {...(prova.tipo === 'case' ? { onCasa } : {})}
            etichetta={testo('all.scacchiera', { colore: testo(orientamento === 'bianco' ? 'all.bianco' : 'all.nero') })}
          />
        )}
      </div>
      <div class="passi-piede">
        {risolta && ultimaProva && <div role="status" data-testid="passi-finita"><Timbro tipo="giusto" parola={testo('passi.finita')} grande /></div>}
        <p role="status" data-testid="passi-frase" class={esito?.bene ? 'passi-bene' : undefined}>
          {esito?.dove && <span class="solo-lettori">{esito.dove}: </span>}
          {esito?.frase}
        </p>
        {risolta && <Pulsante variante="primario" largo onClick={avanti} data-testid="passi-avanti">{testo('comune.avanti')}</Pulsante>}
      </div>
    </div>
  );
}
