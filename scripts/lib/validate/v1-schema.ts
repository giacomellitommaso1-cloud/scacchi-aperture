// V1: ogni file rispetta lo schema e la sua versione; byte e SHA-256 coincidono con il manifest;
// nessun file di public/data è fuori dal manifest (SPEC 6, V1). Lo schema è quello di `src/core/model`.
import type { SourceCtx } from '../../../src/core/model';
import { idVoce, tipoDi, vociDi } from './file-tipi';
import { sha256 } from './contesto';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

const RADICE_DATI = 'public/data/';
const MANIFEST = 'public/data/manifest.json';

const scarto = (file: string, id: string, tipo: string, motivo: string): Scarto => ({ file, id, tipo, motivo });

/** Riassume più motivi in una riga: primi tre, poi il conteggio. */
function riassumi(motivi: string[]): string {
  const primi = motivi.slice(0, 3).join('; ');
  return motivi.length > 3 ? `${primi}; e altri ${motivi.length - 3}` : primi;
}

/**
 * Attribuisce gli errori di un validatore al contenuto che li contiene: i percorsi `file.<elenco>[n]...`
 * vanno alla voce n, tutti gli altri restano a livello di file.
 */
function ripartisci(errori: { path: string; reason: string }[], elenco: string | undefined, voci: unknown[], rel: string): Scarto[] {
  const perVoce = new Map<number, string[]>();
  const diFile: string[] = [];
  const re = elenco ? new RegExp(`^file\\.${elenco}\\[(\\d+)\\]`) : undefined;
  for (const e of errori) {
    const m = re?.exec(e.path);
    if (m) {
      const i = Number(m[1]);
      const dentro = e.path.slice(m[0].length).replace(/^\./, '') || 'voce';
      const lista = perVoce.get(i) ?? [];
      lista.push(`${dentro}: ${e.reason}`);
      perVoce.set(i, lista);
    } else {
      diFile.push(e.path === 'file' || e.path === '' ? e.reason : `${e.path.replace(/^file\.?/, '') || 'file'}: ${e.reason}`);
    }
  }
  const out: Scarto[] = [];
  for (const [i, motivi] of perVoce) out.push(scarto(rel, idVoce(voci[i], i), 'schema', riassumi(motivi)));
  if (diFile.length > 0) out.push(scarto(rel, rel, 'schema', riassumi(diFile)));
  return out;
}

/** Controlla il manifest contro i file reali: byte, SHA-256, file elencati e file non elencati. */
function controllaManifest(ctx: Contesto, scarti: Scarto[], avvisi: string[]): void {
  const m = ctx.leggiJson(MANIFEST);
  if (!ctx.file.includes(MANIFEST)) {
    // Senza manifest non si controllano byte e SHA-256: è uno scarto se ci sono già contenuti (o in CI),
    // un avviso solo con la cartella vuota.
    const contenuti = ctx.file.filter((f) => f.startsWith(RADICE_DATI));
    if (contenuti.length > 0 || ctx.ci) {
      const perche = ctx.ci && contenuti.length === 0 ? 'in CI il manifest è obbligatorio' : `ci sono ${contenuti.length} file in public/data`;
      scarti.push(scarto(MANIFEST, 'manifest', 'manifest', `manifest assente: ${perche} (lo crea data:bundle)`));
    } else {
      avvisi.push('manifest assente con public/data vuota: byte e SHA-256 non controllati');
    }
    return;
  }
  if (!m.ok || typeof m.valore !== 'object' || m.valore === null) return; // già segnalato dallo schema
  const elenco = (m.valore as { files?: unknown }).files;
  if (!Array.isArray(elenco)) return;
  const presenti = new Set(ctx.file);
  const listati = new Set<string>();
  for (const f of elenco) {
    if (typeof f !== 'object' || f === null) continue;
    const { path, bytes, sha256: attesa } = f as { path?: unknown; bytes?: unknown; sha256?: unknown };
    if (typeof path !== 'string') continue;
    const rel = `${RADICE_DATI}${path}`;
    listati.add(rel);
    if (!presenti.has(rel)) {
      scarti.push(scarto(MANIFEST, path, 'manifest', 'file elencato nel manifest ma assente da public/data'));
      continue;
    }
    if (typeof bytes === 'number' && bytes !== ctx.byte(rel)) {
      scarti.push(scarto(rel, path, 'manifest', `byte diversi dal manifest (${ctx.byte(rel)} su disco, ${bytes} nel manifest)`));
    }
    if (typeof attesa === 'string' && attesa !== sha256(ctx.leggiGrezzo(rel))) {
      scarti.push(scarto(rel, path, 'manifest', 'SHA-256 diverso da quello nel manifest'));
    }
  }
  for (const rel of ctx.file) {
    if (rel.startsWith(RADICE_DATI) && rel !== MANIFEST && !listati.has(rel)) {
      scarti.push(scarto(rel, rel, 'manifest', 'file non elencato nel manifest'));
    }
  }
}

export const v1Schema: Controllo = {
  id: 'V1',
  nome: 'Schema, versione e manifest',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const sctx: SourceCtx = { sources: ctx.registro };

    for (const rel of ctx.file) {
      const tipo = tipoDi(rel);
      if (!tipo) {
        if (rel.startsWith(RADICE_DATI)) {
          scarti.push(scarto(rel, rel, 'file', 'tipo di file non riconosciuto: nessun validatore di schema per questo file'));
          controllati += 1;
        } else {
          avvisi.push(`${rel}: tipo non ancora controllato (nessun validatore per questo file)`);
        }
        continue;
      }
      // File di testo (es. il glossario): non sono JSON; li controlla V10.
      if (tipo.testo) {
        controllati += 1;
        continue;
      }
      const l = ctx.leggiJson(rel);
      if (!l.ok) {
        scarti.push(scarto(rel, rel, 'schema', l.motivo));
        controllati += 1;
        continue;
      }
      const voci = vociDi(tipo, l.valore);
      // Il manifest conta come un file: le sue voci sono l'elenco dei file, non contenuti.
      controllati += tipo.nome === 'manifest' ? 1 : Math.max(1, voci.length);
      for (const s of ripartisci(tipo.valida(l.valore, sctx, 'file'), tipo.collezione, voci, rel)) scarti.push(s);
      // Secchio: il campo `bucket` deve coincidere con il nome del file (es. pos/0a.json.gz → "0a").
      if (tipo.secchio && typeof l.valore === 'object' && l.valore !== null) {
        const bucket = (l.valore as { bucket?: unknown }).bucket;
        const atteso = rel.split('/').pop()!.slice(0, 2);
        if (typeof bucket === 'string' && bucket !== atteso) {
          scarti.push(scarto(rel, rel, 'schema', `il secchio nel file (${accorcia(bucket, 10)}) non coincide con il nome del file (${atteso})`));
        }
      }
    }

    controllaManifest(ctx, scarti, avvisi);
    return { id: 'V1', nome: 'Schema, versione e manifest', controllati, scarti, avvisi };
  },
};
