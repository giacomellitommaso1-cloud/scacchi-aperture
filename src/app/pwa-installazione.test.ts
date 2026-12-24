import { describe, expect, it, vi } from 'vitest';
import { seguiInstallazione } from './pwa-installazione';

const worker = (state: ServiceWorkerState) => Object.assign(new EventTarget(), { state }) as unknown as ServiceWorker;
const registrazione = (campi: Partial<Record<'installing' | 'waiting' | 'active', ServiceWorker>>) =>
  Object.assign(new EventTarget(), { installing: null, waiting: null, active: null, ...campi }) as unknown as ServiceWorkerRegistration;
const passa = (w: ServiceWorker, stato: ServiceWorkerState) => { Object.assign(w, { state: stato }); w.dispatchEvent(new Event('statechange')); };

describe('installazione del service worker', () => {
  it('il worker che diventa redundant senza uno attivo è un fallimento', () => {
    const w = worker('installing');
    const fallita = vi.fn();
    seguiInstallazione(registrazione({ installing: w }), fallita);
    expect(fallita).not.toHaveBeenCalled();
    passa(w, 'redundant');
    expect(fallita).toHaveBeenCalled();
  });
  it('un\'installazione riuscita, o un aggiornamento fallito con una versione attiva, non lo sono', () => {
    const fallita = vi.fn();
    const w = worker('installing');
    seguiInstallazione(registrazione({ installing: w }), fallita);
    passa(w, 'installed');
    const nuovo = worker('installing');
    seguiInstallazione(registrazione({ installing: nuovo, active: worker('activated') }), fallita);
    passa(nuovo, 'redundant');
    expect(fallita).not.toHaveBeenCalled();
  });
  it('registrazione già senza worker: fallita', () => {
    const fallita = vi.fn();
    seguiInstallazione(registrazione({}), fallita);
    expect(fallita).toHaveBeenCalled();
  });
});
