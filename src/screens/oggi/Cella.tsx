// Un riquadro di Oggi: il suo codice arriva in un pezzo a parte; se non arriva o si rompe, mostra il guasto e gli altri
// restano (SPEC_HUB 3.1).
import type { ComponentType } from 'preact';
import { useEffect, useErrorBoundary, useState } from 'preact/hooks';
import { testo } from '../../testi';
import { Riquadro as Scheda } from '../../ui/Riquadro';
import type { PropsRiquadro, Riquadro } from './registro';

const arrivati = new Map<string, ComponentType<PropsRiquadro>>();

export function Cella({ riquadro, dati, largo }: PropsRiquadro & { riquadro: Riquadro }) {
  const [, rifai] = useState(0);
  const [mancato, setMancato] = useState(false);
  const [errore] = useErrorBoundary();
  const Codice = arrivati.get(riquadro.id);
  useEffect(() => {
    if (arrivati.has(riquadro.id) || !riquadro.carica) return;
    let vivo = true;
    riquadro.carica().then(
      (m) => { arrivati.set(riquadro.id, m.default); if (vivo) rifai((n) => n + 1); },
      () => { if (vivo) setMancato(true); },
    );
    return () => { vivo = false; };
  }, []);

  const largoVero = largo || riquadro.largo;
  if (errore || mancato) return <Scheda etichetta={testo(riquadro.titolo)} largo={largoVero} dato={{ tipo: 'guasto' }} />;
  if (!Codice) return <Scheda etichetta={testo(riquadro.titolo)} largo={largoVero} dato={{ tipo: 'carico' }} />;
  return <Codice dati={dati} largo={largoVero} />;
}
