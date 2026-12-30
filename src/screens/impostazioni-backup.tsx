// Impostazioni, sezione «Backup»: esporta, importa (con anteprima di ciò che viene sostituito), promemoria e archiviazione persistente.
import { useEffect, useRef, useState } from 'preact/hooks';
import { version } from '../../package.json';
import { caricaImpostazioni, impostaPromemoria, promemoriaBackup } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { applyImport, BackupError, exportBackup, markBackupDone, parseBackup, previewImport, readPersistState } from '../storage';
import type { ImportPreview } from '../storage';
import type { Backup } from '../core/model/types';
import { Pulsante, Scheda } from '../ui/Componenti';
import { Interruttore } from '../ui/Controlli';
import { Dialogo } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';

const ETICHETTE: [keyof ImportPreview['incoming'], string][] = [
  ['repertoires', 'Repertori'], ['cards', 'Posizioni in ripasso'], ['reviews', 'Ripassi registrati'], ['puzzleAttempts', 'Puzzle tentati'], ['courseProgress', 'Lezioni del corso'],
  ['answers', 'Risposte di allenamento'], ['games', 'Partite importate'], ['mistakes', 'Esercizi dalle tue partite'], ['runs', 'Gare e sfide'],
];

const dataLunga = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'data sconosciuta' : d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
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
      mostraToast('Backup salvato');
    } catch {
      setErrore('Non sono riuscito a creare il backup. Riprova.');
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
      setErrore(x instanceof BackupError ? x.message : 'Non sono riuscito a leggere il file. Non è stato cambiato nulla.');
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
      mostraToast('Backup importato');
    } catch (x) {
      setErrore(x instanceof BackupError ? x.message : 'Non sono riuscito a importare il backup. Non è stato cambiato nulla.');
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
    <section class="impo-gruppo" id="impo-backup" aria-labelledby="impo-backup-t">
      <h2 class="impo-titolo-sezione" id="impo-backup-t">Backup</h2>
      <Scheda class="impo-scheda">
        <p class="scheda-desc">Il backup è un file con i tuoi progressi: serve per cambiare telefono o se i dati si perdono.</p>
        <div class="impo-azioni">
          <Pulsante variante="secondario" inCorso={lavoro === 'esporta'} onClick={() => { void esporta(); }}>Esporta</Pulsante>
          <Pulsante variante="secondario" inCorso={lavoro === 'importa'} onClick={() => file.current?.click()}>Importa</Pulsante>
        </div>
        <input ref={file} class="solo-lettori" type="file" accept="application/json,.json" tabIndex={-1} aria-label="Scegli il file di backup" onChange={(e) => { void scelto(e); }} />
        {errore && <p class="impo-errore" role="alert">{errore}</p>}
        <Interruttore acceso={promemoriaBackup.value} etichetta="Promemoria settimanale" descrizione="Un invito discreto in Oggi, se è passata una settimana dall'ultimo backup." onCambia={impostaPromemoria} />
        <div class="impo-riga">
          <div class="impo-riga-testo">
            <span class="impo-riga-nome">Conserva i progressi</span>
            <span class="scheda-desc">Evita che il browser cancelli i tuoi progressi se manca spazio.</span>
            <span class="scheda-desc" data-testid="impo-persistenza" role="status">
              {persistenza === 'verifica' && 'Controllo lo stato\u2026'}
              {persistenza === 'attiva' && 'Attivo: il browser conserverà i tuoi progressi.'}
              {persistenza === 'non-attiva' && 'Non ancora attivo.'}
              {persistenza === 'rifiutata' && 'Il browser non ha accettato. Puoi riprovare più avanti.'}
              {persistenza === 'non-supportata' && 'Questo browser non offre questa opzione.'}
            </span>
          </div>
          {(persistenza === 'non-attiva' || persistenza === 'rifiutata') && <Pulsante variante="secondario" onClick={() => { void richiedi(); }}>Proteggi i progressi</Pulsante>}
        </div>
      </Scheda>
      <Dialogo
        aperto={anteprima !== null}
        titolo="Importare questo backup?"
        frase="I dati di questo dispositivo verranno sostituiti da quelli del file."
        etichettaConferma="Importa"
        pericolo
        onConferma={() => { void conferma(); }}
        onAnnulla={() => setAnteprima(null)}
      >
        {info && (
          <>
            <p class="scheda-desc">Backup del {dataLunga(info.exportedAt)}{info.sameDevice ? ', fatto su questo dispositivo' : ''}.</p>
            <ul class="impo-anteprima">
              {ETICHETTE.map(([k, nome]) => <li key={k}>{nome}: {info.incoming[k]} nel file, {info.current[k]} ora</li>)}
            </ul>
            {info.losesNewerReviews && <p class="impo-avviso" role="note">Attenzione: su questo dispositivo ci sono progressi più recenti di quelli del file. Verranno persi.</p>}
          </>
        )}
      </Dialogo>
    </section>
  );
}
