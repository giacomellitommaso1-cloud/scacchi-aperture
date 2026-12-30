// La lingua inglese nelle prove.
import type { Page } from './csp';

/** Mette l'inglese nel profilo (e la copia in `localStorage` che serve al primo disegno), poi ricarica. */
export async function inInglese(page: Page) {
  await page.evaluate(() => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const ts = new Date().toISOString();
      const t = a.result.transaction('profile', 'readwrite');
      const s = t.objectStore('profile');
      const g = s.get('profile');
      g.onsuccess = () => s.put({ createdAt: ts, deleted: false, ...g.result, id: 'profile', updatedAt: ts, prefs: { ...g.result?.prefs, lingua: 'en' } });
      t.oncomplete = () => { a.result.close(); ok(); };
    };
    localStorage.setItem('scacchi-aperture:lingua', 'en');
  }));
  await page.reload();
}
