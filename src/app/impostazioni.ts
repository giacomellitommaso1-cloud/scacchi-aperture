// Impostazioni dell'utente (DESIGN 3.11): lo stato dell'app e il suo salvataggio nel profilo (SPEC 3.13).
// Ogni modifica vale subito (il segnale cambia e gli effetti si applicano) e si salva senza attendere; la coda
// fa partire una scrittura alla volta. Niente interfaccia qui: la schermata è in `src/screens/Impostazioni.tsx`.
import { signal } from '@preact/signals';
import { DAILY_NEW, DAILY_REVIEWS, MAX_MOVES, PREFERENZE, TETTO, TOLERANCE_CP } from '../core/params';
import type { Adjustable } from '../core/params';
import type { Color, ExplanationDepth, Notation, Profile } from '../core/model/types';
import { nuoveMassime } from '../core/srs/plan';
import type { Storage } from '../storage';
import { apriStorage } from './archivio';
import { conPreferenze, leggiPreferenza, type Preferenze } from './preferenze';
import type { VoceOggi } from '../screens/oggi/registro';
import { CHIAVE_ENTRAMBI, codaScritture, scelteEffettive, segnaEntrambi } from './primo-avvio';
import type { SceltaColore } from './primo-avvio';
import { caricaLingua, CHIAVE_LINGUA, linguaSalvata, type Lingua } from '../testi';
import { CHIAVE_COLORI, coloriCorrenti, impostaColori, impostaTema, RACCOLTE } from './tema';
import type { Colori, Tema } from './tema';

export type Minuti = (typeof TETTO.minuti)[number];

export interface Impostazioni {
  colore: SceltaColore;
  notazione: Notation;
  tema: Tema;
  /** Raccolta di colori: interfaccia e scacchiera (`prefs.colori`). */
  colori: Colori;
  /** Lingua dei testi (`prefs.lingua`). */
  lingua: Lingua;
  /** Che cosa mostra Oggi (`prefs.oggi`). */
  modello: Preferenze['oggi'];
  /** Ordine e accensione dei riquadri di «La mia» (`profile.oggi`); `null` = mai cambiati («Ripristina» li toglie). */
  riquadri: VoceOggi[] | null;
  maestro: Preferenze['maestro'];
  /** Dove sta il maestro in allenamento (`prefs.allenamento`). */
  allenamento: Preferenze['allenamento'];
  momento: Preferenze['momento'];
  voce: Preferenze['voce'];
  spiegazione: ExplanationDepth;
  suoni: boolean;
  /** Da 0 a 1. */
  volume: number;
  riduciAnimazioni: boolean;
  /** Tetto di tempo al giorno, in minuti (SPEC_MEMORIA 10). */
  minuti: Minuti;
  nuoveAlGiorno: number;
  ripassiAlGiorno: number;
  /** Come si ripassa (`plan.ripassi`): tutta la linea o solo la posizione. */
  ripassi: 'linea' | 'posizione';
  /** In centesimi di pedone (30 = 0,3 pedoni). */
  tolleranzaCp: number;
  maxMosse: number;
}

export const VOLUME_PREDEFINITO = 0.5;

/** Valori predefiniti dell'app, senza profilo. */
export function predefinite(): Impostazioni {
  return {
    colore: scelteEffettive(undefined).colore, notazione: 'simboli', tema: 'automatico', colori: PREFERENZE.colori.predefinito, lingua: PREFERENZE.lingua.predefinito, spiegazione: 'base',
    modello: PREFERENZE.oggi.predefinito, riquadri: null, maestro: PREFERENZE.maestro.predefinito,
    allenamento: PREFERENZE.allenamento.predefinito, momento: PREFERENZE.momento.predefinito, voce: PREFERENZE.voce.predefinito,
    suoni: true, volume: VOLUME_PREDEFINITO, riduciAnimazioni: false,
    minuti: TETTO.predefinito, nuoveAlGiorno: nuoveMassime(TETTO.predefinito), ripassiAlGiorno: DAILY_REVIEWS.default, ripassi: 'linea',
    tolleranzaCp: TOLERANCE_CP.default, maxMosse: MAX_MOVES.default,
  };
}

const limita = (v: number | undefined, a: Adjustable): number => (v === undefined || !Number.isFinite(v) ? a.default : Math.min(a.max, Math.max(a.min, v)));

// ---- Dati del dispositivo (fuori dal profilo e dal backup) ------------------------------------

export const CHIAVE_PROMEMORIA = 'scacchi-aperture:promemoria-backup';
export const CHIAVE_TEMA = 'scacchi-aperture:tema';

function memoria(): globalThis.Storage | undefined {
  try { return globalThis.localStorage; } catch { return undefined; }
}
function leggiLocale(k: string): string | null {
  try { return memoria()?.getItem(k) ?? null; } catch { return null; }
}
function scriviLocale(k: string, v: string | null): void {
  try { if (v === null) memoria()?.removeItem(k); else memoria()?.setItem(k, v); } catch { /* senza memoria vale solo per questa visita */ }
}

export const TEMI: readonly Tema[] = ['chiaro', 'scuro', 'automatico'];
function temaSalvato(): Tema {
  const t = leggiLocale(CHIAVE_TEMA);
  return (TEMI as readonly (string | null)[]).includes(t) ? (t as Tema) : 'automatico';
}

/** Promemoria settimanale del backup: acceso per impostazione predefinita. Lo legge la schermata Oggi. */
export const promemoriaBackup = signal(leggiLocale(CHIAVE_PROMEMORIA) !== '0');
export function impostaPromemoria(acceso: boolean): void {
  promemoriaBackup.value = acceso;
  scriviLocale(CHIAVE_PROMEMORIA, acceso ? '1' : '0');
}

// ---- Profilo <-> impostazioni ------------------------------------------------------------------

/** Impostazioni da un profilo (anche vuoto o assente): ciò che manca prende il valore predefinito. */
export function daProfilo(p: Profile | undefined, entrambi = false): Impostazioni {
  const eff = scelteEffettive(p);
  const d = predefinite();
  const minuti = TETTO.minuti.find((m) => m === p?.plan?.minutes) ?? d.minuti;
  return {
    colore: p?.color ?? (entrambi ? 'entrambi' : eff.colore),
    notazione: p?.notation ?? d.notazione,
    tema: p?.theme === 'sistema' ? 'automatico' : p?.theme ?? d.tema,
    colori: leggiPreferenza(p, 'colori'),
    lingua: leggiPreferenza(p, 'lingua'),
    modello: leggiPreferenza(p, 'oggi'),
    riquadri: p?.oggi ?? null,
    maestro: leggiPreferenza(p, 'maestro'),
    allenamento: leggiPreferenza(p, 'allenamento'),
    momento: leggiPreferenza(p, 'momento'),
    voce: leggiPreferenza(p, 'voce'),
    spiegazione: p?.explanation ?? d.spiegazione,
    suoni: p?.sound?.enabled ?? d.suoni,
    volume: p?.sound?.volume ?? d.volume,
    riduciAnimazioni: p?.reducedMotion ?? d.riduciAnimazioni,
    minuti,
    // Senza un numero messo a mano, le nuove sono il massimo del tetto di minuti.
    nuoveAlGiorno: limita(p?.plan?.dailyNew ?? nuoveMassime(minuti), DAILY_NEW),
    ripassiAlGiorno: limita(p?.plan?.dailyReviews, DAILY_REVIEWS),
    ripassi: p?.plan?.ripassi === 'posizione' ? 'posizione' : d.ripassi,
    tolleranzaCp: limita(p?.advanced?.toleranceCp, TOLERANCE_CP),
    maxMosse: limita(p?.advanced?.maxMoves, MAX_MOVES),
  };
}

type CampiProfilo = Omit<Profile, 'id' | 'createdAt' | 'updatedAt' | 'deleted'>;

/** Applica una modifica al profilo senza perdere gli altri campi. Il colore «entrambi» lo toglie. */
export function applicaAlProfilo(attuale: Profile | undefined, patch: Partial<Impostazioni>): CampiProfilo & { createdAt?: string; deleted?: boolean } {
  const { id: _id, createdAt, updatedAt: _u, deleted, ...campi } = attuale ?? ({} as Partial<Profile>);
  const n: Record<string, unknown> = { ...campi };
  if (createdAt) n['createdAt'] = createdAt;
  if (deleted !== undefined) n['deleted'] = deleted;
  const sotto = (k: string): Record<string, unknown> => ({ ...(n[k] as Record<string, unknown> | undefined) });
  if (patch.colore === 'entrambi') delete n['color']; else if (patch.colore !== undefined) n['color'] = patch.colore satisfies Color;
  if (patch.notazione !== undefined) n['notation'] = patch.notazione;
  if (patch.tema !== undefined) n['theme'] = patch.tema === 'automatico' ? 'sistema' : patch.tema;
  // Le preferenze si aggiornano una a una: le chiavi che questa versione non conosce restano. `boardStyle` non si tocca più.
  const scelte: Partial<Preferenze> = {
    ...(patch.colori !== undefined ? { colori: patch.colori } : {}),
    ...(patch.lingua !== undefined ? { lingua: patch.lingua } : {}),
    ...(patch.modello !== undefined ? { oggi: patch.modello } : {}),
    ...(patch.maestro !== undefined ? { maestro: patch.maestro } : {}),
    ...(patch.allenamento !== undefined ? { allenamento: patch.allenamento } : {}),
    ...(patch.momento !== undefined ? { momento: patch.momento } : {}),
    ...(patch.voce !== undefined ? { voce: patch.voce } : {}),
  };
  if (Object.keys(scelte).length > 0) n['prefs'] = conPreferenze(n['prefs'] as Record<string, string> | undefined, scelte);
  if (patch.riquadri === null) delete n['oggi']; else if (patch.riquadri !== undefined) n['oggi'] = patch.riquadri;
  if (patch.spiegazione !== undefined) n['explanation'] = patch.spiegazione;
  if (patch.suoni !== undefined || patch.volume !== undefined) {
    const s = sotto('sound');
    if (patch.suoni !== undefined) s['enabled'] = patch.suoni;
    if (patch.volume !== undefined) s['volume'] = Math.round(patch.volume * 100) / 100;
    n['sound'] = s;
  }
  if (patch.riduciAnimazioni !== undefined) n['reducedMotion'] = patch.riduciAnimazioni;
  if (patch.minuti !== undefined || patch.nuoveAlGiorno !== undefined || patch.ripassiAlGiorno !== undefined || patch.ripassi !== undefined) {
    const s = sotto('plan');
    // Cambiare i minuti riporta le nuove al massimo di quel tetto.
    if (patch.minuti !== undefined) { s['minutes'] = patch.minuti; s['dailyNew'] = nuoveMassime(patch.minuti); }
    if (patch.nuoveAlGiorno !== undefined) s['dailyNew'] = limita(patch.nuoveAlGiorno, DAILY_NEW);
    if (patch.ripassiAlGiorno !== undefined) s['dailyReviews'] = limita(patch.ripassiAlGiorno, DAILY_REVIEWS);
    if (patch.ripassi !== undefined) s['ripassi'] = patch.ripassi;
    n['plan'] = s;
  }
  if (patch.tolleranzaCp !== undefined || patch.maxMosse !== undefined) {
    const s = sotto('advanced');
    if (patch.tolleranzaCp !== undefined) s['toleranceCp'] = limita(patch.tolleranzaCp, TOLERANCE_CP);
    if (patch.maxMosse !== undefined) s['maxMoves'] = limita(patch.maxMosse, MAX_MOVES);
    n['advanced'] = s;
  }
  return n as CampiProfilo;
}

/** Toglie le regolazioni avanzate dal profilo (tornano i valori predefiniti). */
export function senzaAvanzate(attuale: Profile | undefined): CampiProfilo & { createdAt?: string; deleted?: boolean } {
  const x = applicaAlProfilo(attuale, {});
  delete (x as { advanced?: unknown }).advanced;
  return x;
}

// ---- Stato dell'app ----------------------------------------------------------------------------

/** Lo stato attuale. Il tema salvato sul dispositivo evita il lampo del tema sbagliato prima che il profilo sia letto. */
export const impostazioni = signal<Impostazioni>({ ...predefinite(), tema: temaSalvato(), colori: coloriCorrenti.value, lingua: linguaSalvata() });

/** Vero quando il profilo è stato letto (la schermata mostra i valori veri). */
export const impostazioniPronte = signal(false);

function applica(i: Impostazioni): void {
  impostaTema(i.tema);
  impostaColori(i.colori);
  scriviLocale(CHIAVE_COLORI, i.colori);
  scriviLocale(CHIAVE_LINGUA, i.lingua);
  void caricaLingua(i.lingua);
  scriviLocale(CHIAVE_TEMA, i.tema);
  if (i.riduciAnimazioni) document.documentElement.dataset['movimento'] = 'ridotto';
  else delete document.documentElement.dataset['movimento'];
}

const accoda = codaScritture();
/** Le modifiche fatte finora: quelle arrivate durante una lettura si riapplicano al profilo letto, salvate o no. */
const modifiche: ((p: Profile | undefined) => Profile)[] = [];

/** Legge il profilo e applica le impostazioni. Non lancia: senza archivio restano i valori predefiniti. */
export async function caricaImpostazioni(storage?: Pick<Storage, 'profile'>): Promise<void> {
  const prima = impostazioni.value;
  const n = modifiche.length;
  try {
    const st = storage ?? (await apriStorage());
    // In coda dietro alle scritture: si legge il profilo già aggiornato.
    let profilo: Profile | undefined;
    await accoda(async () => { profilo = await st.profile.get(); });
    // Una scelta fatta durante la lettura vince, anche se il suo salvataggio non è riuscito (come dice il messaggio).
    for (const m of modifiche.slice(n)) profilo = m(profilo);
    impostazioni.value = daProfilo(profilo, leggiLocale(CHIAVE_ENTRAMBI) === '1');
  } catch {
    /* archivio non disponibile: valori predefiniti */
  }
  impostazioniPronte.value = true;
  // Si applica solo ciò che è cambiato: tema e movimento erano già stati applicati all'avvio.
  const ora = impostazioni.value;
  if (ora.tema !== prima.tema || ora.colori !== prima.colori || ora.lingua !== prima.lingua || ora.riduciAnimazioni !== prima.riduciAnimazioni) applica(ora);
}

/** Applica il profilo come stato (dopo un'importazione di backup). */
export const ricaricaImpostazioni = caricaImpostazioni;

/** Avvia l'applicazione dei valori all'avvio dell'app (tema, movimento). */
export function avviaImpostazioni(): void {
  applica(impostazioni.value);
  void caricaImpostazioni();
}

/** Cambia una o più impostazioni: vale subito e si salva. Risponde `false` se il salvataggio non è riuscito. */
export function cambia(patch: Partial<Impostazioni>, storage?: () => Promise<Pick<Storage, 'profile'>>): Promise<boolean> {
  const nuovo = { ...impostazioni.value, ...patch };
  modifiche.push((p) => applicaAlProfilo(p, patch) as Profile);
  if (patch.minuti !== undefined && patch.nuoveAlGiorno === undefined) nuovo.nuoveAlGiorno = nuoveMassime(patch.minuti);
  impostazioni.value = nuovo;
  applica(nuovo);
  if (patch.colore !== undefined) segnaEntrambi(patch.colore === 'entrambi');
  return accoda(async () => {
    const st = await (storage ?? apriStorage)();
    await st.profile.put(applicaAlProfilo(await st.profile.get(), patch));
  }).then(() => true, () => false);
}

/** «Ripristina i valori predefiniti» delle regolazioni avanzate. */
export function ripristinaAvanzate(storage?: () => Promise<Pick<Storage, 'profile'>>): Promise<boolean> {
  const d = predefinite();
  modifiche.push((p) => senzaAvanzate(p) as Profile);
  impostazioni.value = { ...impostazioni.value, tolleranzaCp: d.tolleranzaCp, maxMosse: d.maxMosse };
  return accoda(async () => {
    const st = await (storage ?? apriStorage)();
    await st.profile.put(senzaAvanzate(await st.profile.get()));
  }).then(() => true, () => false);
}
