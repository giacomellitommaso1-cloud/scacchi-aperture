// Impostazioni, pagina «Backup»: esporta, importa (con anteprima di ciò che viene sostituito), promemoria e archiviazione persistente.
import { useEffect, useRef, useState } from 'preact/hooks';
import { version } from '../../package.json';
import { linguaAttiva, testo, type ChiaveTesto } from '../testi';
import { caricaImpostazioni, impostaPromemoria, promemoriaBackup } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { applyImport, BackupError, exportBackup, markBackupDone, parseBackup, previewImport, readPersistState } from '../storage';
import type { ImportPreview } from '../storage';
import type { Backup } from '../core/model/types';
import { Pulsante, Scheda } from '../ui/Componenti';
import { Interruttore } from '../ui/Controlli';
import { Dialogo } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';

const ETICHETTE: [keyof ImportPreview['incoming'], ChiaveTesto][] = [
  ['repertoires', 'imp.datiRepertori'], ['cards', 'imp.datiCarte'], ['reviews', 'imp.datiRipassi'], ['puzzleAttempts', 'imp.datiPuzzle'],
  ['courseProgress', 'imp.datiLezioni'], ['answers', 'imp.datiRisposte'], ['games', 'imp.datiPartite'], ['mistakes', 'imp.datiErrori'], ['runs', 'imp.datiGare'],
];

const dataLunga = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? testo('imp.dataIgnota') : d.toLocaleDateString(linguaAttiva.value === 'it' ? 'it-IT' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

/** Versione dei dati dell'app (dal manifest già in cache): serve solo a scrivere il file di backup. */
async function versioneDati(): Promise<string> {
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}data/manifest.json`);
    const j = (await r.json()) as { dataVersion?: unknown };
    return typeof j.dataVersion === 'string' && j.dataVersion !== '' ? j.dataVersion : 'sconosciuta';
  } catch {
    return 'sconosciuta';
  }
}

function scaricaFile(blob: Blob, nome: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

type Persistenza = 'verifica' | 'attiva' | 'non-attiva' | 'non-supportata' | 'rifiutata';
const STATI: Record<Persistenza, ChiaveTesto> = {
  verifica: 'imp.conservaVerifica', attiva: 'imp.conservaAttiva', 'non-attiva': 'imp.conservaNo',
  rifiutata: 'imp.conservaRifiutata', 'non-supportata': 'imp.conservaMancante',
};

export function SezioneBackup() {
  const [lavoro, setLavoro] = useState<'esporta' | 'importa' | null>(null);
  const [errore, setErrore] = useState('');
  const [anteprima, setAnteprima] = useState<{ backup: Backup; info: ImportPreview } | null>(null);
  const [persistenza, setPersistenza] = useState<Persistenza>('verifica');
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let vivo = true;
    void readPersistState().then((s) => { if (vivo) setPersistenza(!s.supported ? 'non-supportata' : s.granted ? 'attiva' : 'non-attiva'); });
    return () => { vivo = false; };
  }, []);

  const esporta = async () => {
    if (lavoro) return;
    setLavoro('esporta');
    setErrore('');
    try {
      const st = await apriStorage();
      const adesso = new Date();
      const b = await exportBackup(st, { now: adesso, app: { version, dataVersion: await versioneDati() } });
      scaricaFile(b.blob, b.filename);
      await markBackupDone(st, adesso);
      mostraToast(testo('imp.backupSalvato'));
    } catch {
      setErrore(testo('imp.backupNonCreato'));
    } finally {
      setLavoro(null);
    }
  };

  const scelto = async (e: Event) => {
    const campo = e.currentTarget as HTMLInputElement;
    const f = campo.files?.[0];
    campo.value = ''; // lo stesso file si può scegliere di nuovo
    if (!f) return;
    setLavoro('importa');
    setErrore('');
    try {
      const backup = await parseBackup(f);
      setAnteprima({ backup, info: await previewImport(await apriStorage(), backup) });
    } catch (x) {
      setErrore(x instanceof BackupError ? x.message : testo('imp.backupNonLetto'));
    } finally {
      setLavoro(null);
    }
  };

  const conferma = async () => {
    const a = anteprima;
    setAnteprima(null);
    if (!a) return;
    setLavoro('importa');
    try {
      await applyImport(await apriStorage(), a.backup, { now: new Date() });
      await caricaImpostazioni();
      mostraToast(testo('imp.backupImportato'));
    } catch (x) {
      setErrore(x instanceof BackupError ? x.message : testo('imp.backupNonImportato'));
    } finally {
      setLavoro(null);
    }
  };

  const richiedi = async () => {
    try {
      const r = await (await apriStorage()).requestPersist();
      setPersistenza(!r.supported ? 'non-supportata' : r.granted ? 'attiva' : 'rifiutata');
    } catch {
      setPersistenza('rifiutata');
    }
  };

  const info = anteprima?.info;
  return (
    <section class="impo-gruppo" id="impo-backup" aria-label={testo('imp.backup')}>
      <Scheda class="impo-scheda">
        <p class="scheda-desc">{testo('imp.backupDesc')}</p>
        <div class="impo-azioni">
          <Pulsante variante="secondario" inCorso={lavoro === 'esporta'} onClick={() => { void esporta(); }}>{testo('imp.esporta')}</Pulsante>
          <Pulsante variante="secondario" inCorso={lavoro === 'importa'} onClick={() => file.current?.click()}>{testo('imp.importa')}</Pulsante>
        </div>
        <input ref={file} class="solo-lettori" type="file" accept="application/json,.json" tabIndex={-1} aria-label={testo('imp.scegliFile')} onChange={(e) => { void scelto(e); }} />
        {errore && <p class="impo-errore" role="alert">{errore}</p>}
        <Interruttore acceso={promemoriaBackup.value} etichetta={testo('imp.promemoria')} descrizione={testo('imp.promemoriaDesc')} onCambia={impostaPromemoria} />
        <div class="impo-riga">
          <div class="impo-riga-testo">
            <span class="impo-riga-nome">{testo('imp.conserva')}</span>
            <span class="scheda-desc">{testo('imp.conservaDesc')}</span>
            <span class="scheda-desc" data-testid="impo-persistenza" role="status">{testo(STATI[persistenza])}</span>
          </div>
          {(persistenza === 'non-attiva' || persistenza === 'rifiutata') && <Pulsante variante="secondario" onClick={() => { void richiedi(); }}>{testo('imp.proteggi')}</Pulsante>}
        </div>
      </Scheda>
      <Dialogo
        aperto={anteprima !== null}
        titolo={testo('imp.importaTitolo')}
        frase={testo('imp.importaFrase')}
        etichettaConferma={testo('imp.importa')}
        pericolo
        onConferma={() => { void conferma(); }}
        onAnnulla={() => setAnteprima(null)}
      >
        {info && (
          <>
            <p class="scheda-desc">{testo(info.sameDevice ? 'imp.backupDelQui' : 'imp.backupDel', { data: dataLunga(info.exportedAt) })}</p>
            <ul class="impo-anteprima">
              {ETICHETTE.map(([k, nome]) => <li key={k}>{testo('imp.confronto', { nome: testo(nome), nel: info.incoming[k], ora: info.current[k] })}</li>)}
            </ul>
            {info.losesNewerReviews && <p class="impo-avviso" role="note">{testo('imp.piuRecenti')}</p>}
          </>
        )}
      </Dialogo>
    </section>
  );
}
