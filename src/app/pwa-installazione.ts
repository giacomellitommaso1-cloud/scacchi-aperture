// Se l'installazione del service worker fallisce (spazio pieno, rete caduta durante la precache) `ready` non si risolve
// mai: l'unico segno è il worker in installazione che diventa `redundant`.
export function seguiInstallazione(r: ServiceWorkerRegistration, fallita: () => void): void {
  const segui = (w: ServiceWorker): void => {
    const controlla = (): void => {
      if (w.state === 'redundant' && !r.active) fallita();
    };
    w.addEventListener('statechange', controlla);
    controlla();
  };
  r.addEventListener('updatefound', () => { if (r.installing) segui(r.installing); });
  if (r.installing) segui(r.installing);
  // Già fallita prima di arrivare qui: non resta nessun worker.
  else if (!r.waiting && !r.active) fallita();
}
