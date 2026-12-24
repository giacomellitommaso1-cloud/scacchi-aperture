// «Aggiungi al repertorio» in Posizione e nella Scheda (V1-041): compare solo dove un albero del livello esiste davvero.
import { useEffect, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import type { Opening, RepertoireFile } from '../core/model/types';
import { dati } from '../data';
import { Pulsante } from '../ui/Componenti';
import { Dialogo } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';
import { alberoPerApertura, haMosseCambiate, leggiScelti, nomeAlbero, scegli, sostituiti, type Scelto } from './repertorio-dati';

interface Stato { file: RepertoireFile; aperture: readonly Opening[]; scelti: Scelto[]; dataVersion: string }

/** `candidate`: le aperture a cui guardare, in ordine; vale la prima che ha un albero. */
export function AggiungiRepertorio({ candidate }: { candidate: readonly Opening[] }) {
  const livello = impostazioni.value.livello;
  const [stato, setStato] = useState<Stato | null>(null);
  const [chiedi, setChiedi] = useState(false);
  const [lavoro, setLavoro] = useState(false);
  const fuoco = useRef(false);
  // Il pulsante premuto diventa un collegamento: il fuoco lo segue.
  useEffect(() => {
    if (!fuoco.current) return;
    fuoco.current = false;
    document.querySelector<HTMLElement>('[data-testid="rep-gia"]')?.focus({ preventScroll: true });
  }, [stato]);

  useEffect(() => {
    let vivo = true;
    (async () => {
      const d = dati();
      const file = await d.repertorio(livello);
      if (!file) return;
      const [aperture, manifest, storage] = await Promise.all([d.aperture(), d.manifest(), apriStorage()]);
      const scelti = await leggiScelti(storage, d);
      if (vivo) setStato({ file, aperture, scelti, dataVersion: manifest.dataVersion });
    })().catch(() => { /* senza dati o archivio il pulsante non compare: la schermata Repertorio dice il perché */ });
    return () => { vivo = false; };
  }, [livello]);

  if (!stato || stato.file.level !== livello) return null;
  let albero;
  for (const a of candidate) if ((albero = alberoPerApertura(stato.file.trees, a))) break;
  if (!albero) return null;
  const nome = nomeAlbero(albero, stato.aperture).nome;
  const lato = albero.color === 'w' ? 'Bianco' : 'Nero';
  if (stato.scelti.some((s) => s.albero?.id === albero.id)) {
    return <Pulsante class="aggiungi-rep" href="#/repertorio" data-testid="rep-gia">{`«${nome}» è nel tuo repertorio`}</Pulsante>;
  }
  const vecchio = sostituiti(stato.scelti, albero)[0];
  const aggiungi = async () => {
    setChiedi(false);
    setLavoro(true);
    try {
      const scelti = await scegli(await apriStorage(), dati(), {
        albero, proposalId: stato.file.proposals.find((p) => p.treeId === albero.id)?.id, dataVersion: stato.dataVersion, aperture: stato.aperture,
      });
      fuoco.current = true;
      setStato({ ...stato, scelti });
      mostraToast(`Aggiunto al repertorio con il ${lato}`);
    } catch {
      // Qualcosa può essere stato salvato lo stesso: si mostra quello che c'è davvero.
      const scelti = await apriStorage().then((s) => leggiScelti(s, dati())).catch(() => null);
      if (scelti) setStato({ ...stato, scelti });
      mostraToast('Non riesco a salvare il repertorio. Riprova.');
    }
    setLavoro(false);
  };
  return (
    <>
      <Pulsante class="aggiungi-rep" inCorso={lavoro} onClick={() => (vecchio ? setChiedi(true) : void aggiungi())} data-testid="rep-aggiungi">
        {`Aggiungi «${nome}» al repertorio (${lato})`}
      </Pulsante>
      <Dialogo
        aperto={chiedi}
        titolo="Cambiare repertorio?"
        frase={`«${nome}» prende il posto di «${vecchio?.albero ? nomeAlbero(vecchio.albero, stato.aperture).nome : 'quello di prima'}». I tuoi progressi restano salvati.${vecchio && haMosseCambiate(vecchio) ? ' Le mosse che hai cambiato vengono azzerate.' : ''}`}
        etichettaConferma="Cambia"
        onConferma={() => void aggiungi()}
        onAnnulla={() => setChiedi(false)}
      />
    </>
  );
}
