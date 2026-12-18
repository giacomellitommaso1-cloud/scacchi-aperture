// Lettore zstd in streaming, a righe, con arresto anticipato e conteggio dei byte (SPEC 4.1).
import { Readable, Transform, pipeline } from 'node:stream';
import { createZstdDecompress } from 'node:zlib';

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

export interface LimitiLettura {
  maxRighe?: number;
  /** Ferma quando i byte compressi letti raggiungono questo valore (controllo a blocchi). */
  maxByteLetti?: number;
}

/**
 * Generatore di righe (senza il fine riga, anche \r\n). Se chi consuma esce dal ciclo, o si raggiunge un
 * limite, la fonte viene chiusa. `stato` si aggiorna durante la lettura.
 */
export async function* righeZstd(fonte: FonteByte, stato: StatoLettura = nuovoStato(), limiti: LimitiLettura = {}): AsyncGenerator<string, StatoLettura> {
  const src = fonte instanceof Readable ? fonte : Readable.from(fonte as AsyncIterable<Uint8Array>, { objectMode: false });
  const conta = new Transform({
    transform(chunk: Buffer, _enc, cb) {
      stato.byteLetti += chunk.length;
      cb(null, chunk);
    },
  });
  const dec = createZstdDecompress();
  let errorePipe: Error | undefined;
  pipeline(src, conta, dec, (err) => {
    errorePipe = err ?? undefined;
  });
  const td = new TextDecoder('utf-8');
  let resto = '';
  let completo = false;
  try {
    for await (const blocco of dec as AsyncIterable<Buffer>) {
      stato.byteDecompressi += blocco.length;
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
    dec.destroy();
    src.destroy();
    void errorePipe; // errori da chiusura anticipata: attesi
  }
}
