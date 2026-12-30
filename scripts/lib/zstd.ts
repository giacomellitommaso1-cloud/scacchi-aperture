// Lettore zstd in streaming, a righe, con arresto anticipato e conteggio dei byte (SPEC 4.1).
import { Readable } from 'node:stream';
import { createZstdDecompress, zstdDecompressSync } from 'node:zlib';

const MAGIA_SALTABILE = 0x184d2a50; // frame "saltabile" (mascherato con 0xFFFFFFF0), usato da pzstd

/**
 * Errore "frame sconosciuto" del decompressore: il codice è più stabile del testo del messaggio (che può cambiare
 * tra versioni di Node), quindi si guardano entrambi.
 */
export function èFrameSconosciuto(e: unknown): boolean {
  return e instanceof Error && ((e as NodeJS.ErrnoException).code === 'ZSTD_error_prefix_unknown' || e.message.includes('Unknown frame descriptor'));
}

/** Decompressore di un solo frame, che restituisce l'output man mano che arriva. */
class DecompressoreFrame {
  private readonly dec = createZstdDecompress();
  private readonly uscita: Buffer[] = [];
  private errore: Error | undefined;
  private finito = false;
  private chiusoDaSonda = false;
  constructor() {
    this.dec.on('end', () => { this.finito = true; });
    this.dec.on('data', (c: Buffer) => this.uscita.push(c));
    this.fallita = new Promise<never>((_ok, ko) => this.dec.on('error', (e) => { this.errore ??= e; ko(e); }));
    this.fallita.catch(() => undefined);
  }
  private readonly fallita: Promise<never>;
  private preleva(): Buffer[] {
    if (this.errore) throw this.errore;
    return this.uscita.splice(0);
  }
  /**
   * Scrive i byte. Il decompressore di Node si ferma alla fine del primo frame e ignora il resto in silenzio:
   * `avanzo` sono i byte in coda a `b` che NON ha consumato (cioè appartengono a un altro frame o sono spazzatura).
   */
  async scrivi(b: Buffer): Promise<{ uscita: Buffer[]; avanzo: Buffer }> {
    const prima = this.dec.bytesWritten;
    await Promise.race([this.fallita, new Promise<void>((ok, ko) => this.dec.write(b, (e) => (e ? ko(e) : ok())))]);
    const uscita = this.preleva();
    const consumati = this.dec.bytesWritten - prima;
    const avanzo = consumati >= b.length ? Buffer.alloc(0) : b.subarray(Math.max(0, consumati));
    return { uscita, avanzo };
  }
  /**
   * Node non segnala un frame troncato (restituisce solo meno dati, senza errore). Si scrive quindi un byte di prova
   * (0x00) dopo l'ultimo dato: se il frame è finito, il decompressore lo prende come inizio di un nuovo frame e dà
   * l'errore "Unknown frame descriptor" (o non lo consuma); se il frame è incompleto lo consuma come contenuto.
   * Limite noto: un archivio non-pzstd troncato dentro i primi 1-3 byte dell'intestazione di un frame successivo
   * non è distinguibile da un frame completo.
   */
  async frameCompleto(): Promise<boolean> {
    try {
      const { avanzo } = await this.scrivi(Buffer.from([0]));
      return avanzo.length === 1;
    } catch (e) {
      const completo = èFrameSconosciuto(e);
      if (completo) { this.chiusoDaSonda = true; this.errore = undefined; }
      return completo;
    }
  }
  async chiudi(): Promise<Buffer[]> {
    if (!this.finito && !this.chiusoDaSonda) {
      await Promise.race([this.fallita, new Promise<void>((ok) => {
        this.dec.once('end', ok);
        this.dec.end();
      })]);
    }
    return this.preleva();
  }
  distruggi(): void {
    this.dec.destroy();
  }
}

/** Frame saltabili (0x184D2A50..5F): solo quello con magia 0x184D2A50 e 4 byte è il marcatore di pzstd. */
const èSaltabile = (magia: number): boolean => ((magia & 0xfffffff0) >>> 0) === MAGIA_SALTABILE;

export interface OpzioniDecompressione {
  /**
   * Chiamata quando un frame pzstd è finito e tutti i suoi dati sono già stati consegnati a chi consuma: `offset` = byte (dall'inizio
   * di `fonte`) in cui comincia il frame saltabile successivo. Da lì un nuovo flusso può ripartire (ripresa con `Range`).
   */
  fineFrame?: (offset: number) => void;
}

/**
 * Decomprime un flusso zstd. Gli archivi di database.lichess.org sono scritti con pzstd: ogni frame compresso è
 * preceduto da un frame saltabile di 4 byte con la dimensione del frame che segue. Il decompressore di Node non
 * salta i frame saltabili ("Unknown frame descriptor") e si ferma dopo il primo frame (senza errore), quindi
 * qui si separano i frame e ciascuno ha il suo decompressore.
 * Un file zstd normale passa invariato; se ha più frame uno dopo l'altro, si leggono tutti in sequenza (i byte non
 * consumati da un frame passano al decompressore successivo). Altri frame saltabili (altre magie o altra
 * dimensione) vengono saltati. Mai troncamenti in silenzio: byte che non sono zstd valido, archivio vuoto o
 * troncato danno un errore.
 */
export async function* decomprimi(fonte: AsyncIterable<Uint8Array>, o: OpzioniDecompressione = {}): AsyncGenerator<Buffer> {
  let modo: 'intestazione' | 'saltare' | 'frame' | 'passa' = 'intestazione';
  let tampone: Buffer = Buffer.alloc(0);
  let resta = 0;
  let magiaSalto = 0;
  let payload: Buffer = Buffer.alloc(0);
  let dec: DecompressoreFrame | undefined;
  let vistoPzstd = false;
  let totale = 0;
  let frame = 0;
  try {
    for await (const grezzo of fonte) {
      let dati: Buffer = Buffer.from(grezzo.buffer, grezzo.byteOffset, grezzo.byteLength);
      totale += dati.length;
      while (dati.length > 0) {
        if (modo === 'passa') {
          dec ??= new DecompressoreFrame();
          const { uscita, avanzo } = await dec.scrivi(dati);
          yield* uscita;
          if (avanzo.length === 0) break;
          // Il frame è finito e restano byte: si chiude e si riparte dall'intestazione, così un frame saltabile dopo
          // un frame normale viene saltato; altrimenti il resto va a un nuovo decompressore (errore se non è zstd).
          yield* await dec.chiudi();
          dec = undefined;
          modo = 'intestazione';
          dati = avanzo;
          continue;
        }
        if (modo === 'intestazione') {
          const serve = 8 - tampone.length;
          tampone = Buffer.concat([tampone, dati.subarray(0, serve)]);
          dati = dati.subarray(Math.min(serve, dati.length));
          if (tampone.length < 8) break;
          const magia = tampone.readUInt32LE(0);
          if (!èSaltabile(magia)) {
            if (vistoPzstd) throw new Error('Formato pzstd non riconosciuto: manca il frame saltabile prima di un frame');
            dati = Buffer.concat([tampone, dati]); // zstd normale (uno o più frame)
            tampone = Buffer.alloc(0);
            modo = 'passa';
            frame++;
            continue;
          }
          magiaSalto = magia;
          resta = tampone.readUInt32LE(4);
          payload = Buffer.alloc(0);
          tampone = Buffer.alloc(0);
          modo = 'saltare';
        } else if (modo === 'saltare') {
          const presi = dati.subarray(0, resta);
          if (magiaSalto === MAGIA_SALTABILE && payload.length < 8) payload = Buffer.concat([payload, presi.subarray(0, 8 - payload.length)]);
          dati = dati.subarray(presi.length);
          resta -= presi.length;
          if (resta > 0) break;
          if (magiaSalto === MAGIA_SALTABILE && payload.length === 4) {
            vistoPzstd = true;
            resta = payload.readUInt32LE(0);
            modo = 'frame';
            dec = new DecompressoreFrame();
            frame++;
          } else {
            modo = 'intestazione'; // altro frame saltabile: per specifica si ignora
          }
        } else {
          const presi = dati.subarray(0, resta);
          const { uscita, avanzo } = await dec!.scrivi(presi);
          yield* uscita;
          dati = dati.subarray(presi.length);
          resta -= presi.length;
          if (avanzo.length > 0) throw new Error('Frame pzstd con byte in più dopo la fine dei dati compressi');
          if (resta > 0) break;
          if (!(await dec!.frameCompleto())) throw new Error('Archivio zstd troncato: frame pzstd incompleto');
          yield* await dec!.chiudi();
          dec = undefined;
          modo = 'intestazione';
          o.fineFrame?.(totale - dati.length);
        }
      }
    }
    if (totale === 0) throw new Error('Archivio vuoto');
    if (modo === 'passa') {
      if (!(await dec!.frameCompleto())) throw new Error('Archivio zstd troncato: ultimo frame incompleto');
      yield* await dec!.chiudi();
    }
    else if (modo === 'frame' || modo === 'saltare' || tampone.length > 0) throw new Error('Archivio zstd troncato');
    else if (frame === 0) throw new Error('Archivio zstd senza frame di dati');
    dec = undefined;
  } finally {
    dec?.distruggi();
  }
}

export type FonteByte = Readable | AsyncIterable<Uint8Array>;

export interface StatoLettura {
  /** Byte compressi letti dalla fonte. */
  byteLetti: number;
  /** Byte decompressi prodotti. */
  byteDecompressi: number;
  righe: number;
  /** Perché la lettura si è fermata: fine del file, limite o interruzione di chi consuma. */
  fine: 'in-corso' | 'fine-file' | 'limite-righe' | 'limite-byte' | 'interrotta';
}
export const nuovoStato = (): StatoLettura => ({ byteLetti: 0, byteDecompressi: 0, righe: 0, fine: 'in-corso' });

export interface PuntoSicuro {
  /** Byte (dall'inizio della fonte) in cui comincia il frame successivo. */
  offset: number;
  /** Inizio di riga già letto e non ancora finito: va dato come `restoIniziale` per ripartire da `offset`. */
  resto: string;
}

export interface LimitiLettura {
  /** Ripresa da un punto sicuro: la fonte comincia a `PuntoSicuro.offset` e questa riga incompleta va rimessa davanti. */
  restoIniziale?: string;
  /**
   * Chiamata a ogni fine di frame pzstd, quando tutte le righe complete lette fino a lì sono già state consumate.
   * Non si chiama se l'ultimo byte decompresso è sopra 0x7F (un carattere UTF-8 potrebbe essere tagliato a metà).
   */
  puntoSicuro?: (p: PuntoSicuro) => void;
  maxRighe?: number;
  /** Ferma quando i byte compressi letti raggiungono questo valore (controllo a blocchi). */
  maxByteLetti?: number;
}

/**
 * Generatore di righe (senza il fine riga, anche \r\n). Se chi consuma esce dal ciclo, o si raggiunge un
 * limite, la fonte viene chiusa. `stato` si aggiorna durante la lettura.
 */
export async function* righeZstd(fonte: FonteByte, stato: StatoLettura = nuovoStato(), limiti: LimitiLettura = {}): AsyncGenerator<string, StatoLettura> {
  const src: AsyncIterable<Uint8Array> = fonte;
  const contati = (async function* (): AsyncGenerator<Uint8Array> {
    for await (const c of src) {
      stato.byteLetti += c.length;
      yield c;
    }
  })();
  let resto = limiti.restoIniziale ?? '';
  let ultimoAscii = true;
  const dec = decomprimi(contati, limiti.puntoSicuro ? { fineFrame: (offset) => { if (ultimoAscii) limiti.puntoSicuro!({ offset, resto }); } } : {});
  const td = new TextDecoder('utf-8');
  let completo = false;
  try {
    for await (const blocco of dec) {
      stato.byteDecompressi += blocco.length;
      if (blocco.length > 0) ultimoAscii = blocco[blocco.length - 1]! < 0x80;
      const testo = resto + td.decode(blocco, { stream: true });
      const parti = testo.split('\n');
      resto = parti.pop() ?? '';
      for (const p of parti) {
        stato.righe++;
        yield p.endsWith('\r') ? p.slice(0, -1) : p;
        if (limiti.maxRighe !== undefined && stato.righe >= limiti.maxRighe) {
          stato.fine = 'limite-righe';
          return stato;
        }
      }
      if (limiti.maxByteLetti !== undefined && stato.byteLetti >= limiti.maxByteLetti) {
        stato.fine = 'limite-byte';
        return stato;
      }
    }
    resto += td.decode();
    if (resto !== '') {
      stato.righe++;
      yield resto.endsWith('\r') ? resto.slice(0, -1) : resto;
    }
    completo = true;
    stato.fine = 'fine-file';
    return stato;
  } finally {
    if (!completo && stato.fine === 'in-corso') stato.fine = 'interrotta';
    await dec.return(undefined); // chiude i decompressori
    await contati.return(undefined); // e la fonte
    if (fonte instanceof Readable) fonte.destroy();
  }
}

/** Un frame pzstd trovato dentro un pezzo di archivio letto dal centro. */
export interface FramePzstd {
  /** Byte, nel pezzo, in cui comincia il marcatore (frame saltabile) e in cui finisce il frame compresso. */
  da: number;
  a: number;
  testo: Buffer;
}

const MARCATORE_PZSTD = Buffer.from([0x50, 0x2a, 0x4d, 0x18, 0x04, 0x00, 0x00, 0x00]);
const MAGIA_ZSTD = 0xfd2fb528;

/**
 * Blocchi interi e consecutivi di un pezzo di archivio pzstd letto a partire da un punto qualsiasi (richiesta `Range`): si cerca il primo
 * marcatore seguito da un frame zstd che ci sta per intero, poi si prosegue di blocco in blocco fino a dove il pezzo è tagliato.
 * Restituisce un elenco vuoto se nessun blocco ci sta. Un blocco compresso rovinato dà un errore.
 */
export function frameInteri(pezzo: Buffer): FramePzstd[] {
  const out: FramePzstd[] = [];
  const intero = (i: number): number | undefined => {
    if (i + 16 > pezzo.length || pezzo.compare(MARCATORE_PZSTD, 0, 8, i, i + 8) !== 0 || pezzo.readUInt32LE(i + 12) !== MAGIA_ZSTD) return undefined;
    const fine = i + 12 + pezzo.readUInt32LE(i + 8);
    return fine <= pezzo.length ? fine : undefined;
  };
  let i = pezzo.indexOf(MARCATORE_PZSTD);
  while (i >= 0 && intero(i) === undefined) i = pezzo.indexOf(MARCATORE_PZSTD, i + 1);
  for (let fine = i < 0 ? undefined : intero(i); fine !== undefined; i = fine, fine = intero(i)) {
    out.push({ da: i, a: fine, testo: zstdDecompressSync(pezzo.subarray(i + 12, fine)) });
  }
  return out;
}
