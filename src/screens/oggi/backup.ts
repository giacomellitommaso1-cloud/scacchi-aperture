// L'avviso della copia dei progressi (DESIGN_V3 4.1). Non è un riquadro: non si spegne da Personalizza.
import { BACKUP_REMINDER_DAYS } from '../../core/params';
import { startOfLocalDay } from '../../core/srs/day';
import type { Storage } from '../../storage';
import { backupReminderDue } from '../../storage/backup';

/** «Chiudi»: fino a domani. */
export const CHIAVE_DOPO = 'scacchi-aperture:backup-dopo';

export async function serveCopia(storage: Storage, adesso: Date, fuso: string): Promise<boolean> {
  try {
    if (!(await backupReminderDue(storage, adesso, fuso, BACKUP_REMINDER_DAYS))) return false;
    if ((await storage.meta.get()).lastBackupAt) return true;
    // Senza nessuna copia, il primo giorno di uso non si chiede nulla: serve almeno una risposta di un giorno prima.
    const oggi = await storage.reviews.list({ since: startOfLocalDay(adesso, fuso).toISOString() });
    return (await storage.reviews.count()) > oggi.length;
  } catch {
    return false;
  }
}
