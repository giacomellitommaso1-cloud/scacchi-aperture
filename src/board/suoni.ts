// Suoni della scacchiera, sintetizzati con Web Audio (nessun file). Ognuno dura meno di 150 ms (DESIGN 5).
// `schemaSuono` è dati puri (si prova senza audio); `creaSuoni` li suona. Il contesto audio nasce solo al primo suono
// (serve un gesto dell'utente) e senza Web Audio non succede nulla.
import type { TipoSuono } from './logica';

/** Un pezzetto di suono: un tono (con una frequenza che scende o sale) oppure un soffio di rumore. */
export interface PezzoSuono {
  forma: 'sine' | 'triangle' | 'rumore';
  /** Frequenza iniziale e finale in Hz (il rumore la usa come centro del filtro). */
  da: number;
  a: number;
  /** Ritardo e durata in secondi. */
  inizio: number;
  durata: number;
  /** Volume massimo relativo (0-1). */
  forza: number;
}

export const DURATA_MASSIMA_SUONO = 0.15;

const SCHEMI: Record<TipoSuono, PezzoSuono[]> = {
  // Appoggio del pezzo dell'utente: colpo secco e grave.
  mossa: [
    { forma: 'rumore', da: 1800, a: 900, inizio: 0, durata: 0.035, forza: 0.5 },
    { forma: 'sine', da: 220, a: 130, inizio: 0, durata: 0.07, forza: 0.7 },
  ],
  // Mossa del computer: appoggio più alto e più morbido, per distinguerlo.
  computer: [
    { forma: 'rumore', da: 2600, a: 1500, inizio: 0, durata: 0.03, forza: 0.3 },
    { forma: 'triangle', da: 360, a: 260, inizio: 0, durata: 0.06, forza: 0.45 },
  ],
  cattura: [
    { forma: 'rumore', da: 1400, a: 600, inizio: 0, durata: 0.07, forza: 0.8 },
    { forma: 'sine', da: 180, a: 90, inizio: 0, durata: 0.1, forza: 0.8 },
  ],
  arrocco: [
    { forma: 'sine', da: 220, a: 130, inizio: 0, durata: 0.06, forza: 0.6 },
    { forma: 'sine', da: 260, a: 160, inizio: 0.07, durata: 0.06, forza: 0.6 },
  ],
  scacco: [
    { forma: 'sine', da: 220, a: 130, inizio: 0, durata: 0.06, forza: 0.6 },
    { forma: 'triangle', da: 700, a: 700, inizio: 0.05, durata: 0.09, forza: 0.35 },
  ],
  // Mossa giusta: due note brevi che salgono, morbide.
  giusto: [
    { forma: 'sine', da: 523, a: 523, inizio: 0, durata: 0.06, forza: 0.4 },
    { forma: 'sine', da: 784, a: 784, inizio: 0.06, durata: 0.08, forza: 0.4 },
  ],
  // Mossa che non funziona: tono grave breve.
  errore: [{ forma: 'triangle', da: 150, a: 110, inizio: 0, durata: 0.14, forza: 0.6 }],
};

/** I pezzetti di un suono (copia). */
export function schemaSuono(tipo: TipoSuono): PezzoSuono[] {
  return SCHEMI[tipo].map((p) => ({ ...p }));
}

/** Volume tra 0 e 1; valori non validi tornano al predefinito moderato. */
export function volumeValido(v: number | undefined): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.5;
}

interface ContestoAudio {
  createOscillator(): OscillatorNode;
  createGain(): GainNode;
  createBiquadFilter(): BiquadFilterNode;
  createBuffer(canali: number, lunghezza: number, frequenza: number): AudioBuffer;
  createBufferSource(): AudioBufferSourceNode;
  destination: AudioNode;
  currentTime: number;
  sampleRate: number;
  state: string;
  resume(): Promise<void>;
  close(): Promise<void>;
}

export interface Suoni {
  suona(tipo: TipoSuono, volume?: number): void;
  chiudi(): void;
}

/** Il browser considera l'utente attivo (ha già toccato o premuto un tasto)? Senza l'API non si blocca nulla. */
function utenteAttivo(): boolean {
  const ua = (typeof navigator === 'undefined' ? undefined : navigator)?.userActivation;
  return ua ? ua.hasBeenActive : true;
}

/**
 * `attivo` dice se l'utente ha già fatto un gesto: finché non lo ha fatto il contesto audio non si crea
 * (Chrome lo lascerebbe sospeso e avviserebbe in console) e il suono si salta in silenzio.
 */
export function creaSuoni(fabbrica?: () => ContestoAudio | null, attivo: () => boolean = utenteAttivo): Suoni {
  let ctx: ContestoAudio | null = null;
  let provato = false;
  const crea =
    fabbrica ??
    (() => {
      const C = (window as unknown as { AudioContext?: new () => ContestoAudio; webkitAudioContext?: new () => ContestoAudio });
      const Classe = C.AudioContext ?? C.webkitAudioContext;
      return Classe ? new Classe() : null;
    });

  function contesto(): ContestoAudio | null {
    if (!provato) {
      if (!attivo()) return null; // nessun gesto ancora: riprovo al prossimo suono
      provato = true;
      try {
        ctx = crea();
      } catch {
        ctx = null;
      }
    }
    return ctx;
  }

  return {
    suona(tipo, volume) {
      const c = contesto();
      if (!c) return;
      const vol = volumeValido(volume) * 0.6; // il tetto lascia margine: il volume predefinito resta moderato
      if (vol === 0) return;
      void c.resume?.()?.catch?.(() => undefined);
      const t0 = c.currentTime;
      for (const p of SCHEMI[tipo]) {
        const inizio = t0 + p.inizio;
        const fine = inizio + Math.min(p.durata, DURATA_MASSIMA_SUONO - p.inizio);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, inizio);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0002, p.forza * vol), inizio + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, fine);
        let sorgente: AudioScheduledSourceNode;
        if (p.forma === 'rumore') {
          const n = Math.max(1, Math.floor(c.sampleRate * p.durata));
          const buf = c.createBuffer(1, n, c.sampleRate);
          const dati = buf.getChannelData(0);
          for (let i = 0; i < n; i++) dati[i] = Math.random() * 2 - 1;
          const s = c.createBufferSource();
          s.buffer = buf;
          const f = c.createBiquadFilter();
          f.type = 'bandpass';
          f.frequency.setValueAtTime(p.da, inizio);
          f.frequency.exponentialRampToValueAtTime(p.a, fine);
          s.connect(f);
          f.connect(g);
          sorgente = s;
        } else {
          const o = c.createOscillator();
          o.type = p.forma;
          o.frequency.setValueAtTime(p.da, inizio);
          if (p.a !== p.da) o.frequency.exponentialRampToValueAtTime(p.a, fine);
          o.connect(g);
          sorgente = o;
        }
        g.connect(c.destination);
        sorgente.start(inizio);
        sorgente.stop(fine + 0.01);
      }
    },
    chiudi() {
      void ctx?.close?.().catch(() => undefined);
      ctx = null;
      provato = false;
    },
  };
}
