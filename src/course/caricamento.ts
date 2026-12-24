// Lezioni che l'app mostra (SPEC 3.12, V1-057).
// Build normale: solo `corso.json.gz`, che data:bundle scrive con le sole lezioni approvate (se non ce ne sono, il file non esiste).
// Con `VITE_CORSO_BOZZE=1` (sviluppo e test): tutte le lezioni di `data/manual/corso/`, bozze comprese. Il ramo è deciso in fase di
// build: senza la variabile le bozze non finiscono in nessun file pubblicato.
import type { CourseFile, Lesson } from '../core/model';
import { dati, elenco, lettoreFile } from '../data';

const FILE_CORSO = 'corso.json.gz';

/** Solo per le prove (build con bozze): `1` fa vedere l'app come la build normale. */
export const CHIAVE_SOLO_APPROVATE = 'scacchi-aperture:corso-solo-approvate';

const soloApprovate = (): boolean => {
  try { return localStorage.getItem(CHIAVE_SOLO_APPROVATE) === '1'; } catch { return false; }
};

async function pubblicate(): Promise<Lesson[]> {
  // Che il file esista lo dice il manifest (un file assente non è un errore: nessuna lezione è approvata).
  const manifest = await dati().manifest();
  if (!manifest.files.some((f) => f.path === FILE_CORSO)) return [];
  const file = await lettoreFile().leggi<CourseFile>(FILE_CORSO, (x) => elenco(x['lessons'], 'id', 'module', 'title'));
  return file.lessons.filter((l) => l.status === 'approvato');
}

export async function caricaLezioni(): Promise<Lesson[]> {
  if (import.meta.env.VITE_CORSO_BOZZE === '1') {
    if (soloApprovate()) return pubblicate();
    const file = import.meta.glob<CourseFile>('../../data/manual/corso/*.json', { import: 'default' });
    const tutti = await Promise.all(Object.values(file).map((leggi) => leggi()));
    return tutti.flatMap((f) => f.lessons);
  }
  return pubblicate();
}
