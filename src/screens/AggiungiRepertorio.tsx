// «Aggiungi al repertorio» in Posizione e nella Scheda (V1-041): compare solo dove un albero del livello esiste davvero
// (in «Posizione»: solo se la posizione mostrata è in quell'albero).
import { useEffect, useRef, useState } from 'preact/hooks';
import { impostazioni } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import type { Opening, RepertoireFile, RepertoireTree } from '../core/model/types';
import { dati } from '../data';
import { Pulsante } from '../ui/Componenti';
import { Dialogo } from '../ui/Sovrapposti';
import { mostraToast } from '../ui/toast';
import { alberiPerPosizione, alberoPerApertura, haMosseCambiate, leggiScelti, nomeAlbero, scegli, sostituiti, type PosizioneVista, type Scelto } from './repertorio-dati';

interface Stato { file: RepertoireFile; aperture: readonly Opening[]; scelti: Scelto[]; dataVersion: string }

interface Props {
  /** Le aperture a cui guardare, in ordine; vale la prima che ha un albero. */
  candidate: readonly Opening[];
  /** In «Posizione»: il pulsante compare solo se la posizione mostrata è di quel repertorio. */
  posizione?: PosizioneVista;
}

export function AggiungiRepertorio({ candidate, posizione }: Props) {
  const livello = impostazioni.value.livello;
  const [stato, setStato] = useState<Stato | null>(null);
  const [chiedi, setChiedi] = useState<RepertoireTree | null>(null);
  const [lavoro, setLavoro] = useState<string | null>(null);
  const fuoco = useRef<string | null>(null);
  // Il pulsante premuto diventa un collegamento: il fuoco lo segue.
  useEffect(() => {
    if (!fuoco.current) return;
    document.querySelector<HTMLElement>(`[data-testid="rep-gia"][data-albero="${fuoco.current}"]`)?.focus({ preventScroll: true });
    fuoco.current = null;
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
  let alberi: RepertoireTree[] = [];
  if (posizione) alberi = alberiPerPosizione(stato.file.trees, posizione, candidate);
  else {
    for (const a of candidate) {
      const albero = alberoPerApertura(stato.file.trees, a);
      if (albero) { alberi = [albero]; break; }
    }
  }
  const nome = (a: RepertoireTree) => nomeAlbero(a, stato.aperture).nome;
  const lato = (a: RepertoireTree) => (a.color === 'w' ? 'Bianco' : 'Nero');
  const aggiungi = async (albero: RepertoireTree) => {
    setChiedi(null);
    setLavoro(albero.id);
    try {
      const scelti = await scegli(await apriStorage(), dati(), {
        albero, proposalId: stato.file.proposals.find((p) => p.treeId === albero.id)?.id, dataVersion: stato.dataVersion, aperture: stato.aperture,
      });
      fuoco.current = albero.id;
      setStato({ ...stato, scelti });
      mostraToast(`Aggiunto al repertorio con il ${lato(albero)}`);
    } catch {
      // Qualcosa può essere stato salvato lo stesso: si mostra quello che c'è davvero.
      const scelti = await apriStorage().then((s) => leggiScelti(s, dati())).catch(() => null);
      if (scelti) setStato({ ...stato, scelti });
      mostraToast('Non riesco a salvare il repertorio. Riprova.');
    }
    setLavoro(null);
  };
  const vecchio = chiedi ? sostituiti(stato.scelti, chiedi)[0] : undefined;
  return (
    <>
      {alberi.map((albero) => (stato.scelti.some((s) => s.albero?.id === albero.id)
        ? <Pulsante key={albero.id} class="aggiungi-rep" href="#/repertorio" data-testid="rep-gia" data-albero={albero.id}>{`«${nome(albero)}» è nel tuo repertorio`}</Pulsante>
        : (
          <Pulsante key={albero.id} class="aggiungi-rep" inCorso={lavoro === albero.id} onClick={() => (sostituiti(stato.scelti, albero)[0] ? setChiedi(albero) : void aggiungi(albero))} data-testid="rep-aggiungi">
            {`Aggiungi «${nome(albero)}» al repertorio (${lato(albero)})`}
          </Pulsante>
        )))}
      <Dialogo
        aperto={chiedi !== null}
        titolo="Cambiare repertorio?"
        frase={chiedi ? `«${nome(chiedi)}» prende il posto di «${vecchio?.albero ? nome(vecchio.albero) : 'quello di prima'}». I tuoi progressi restano salvati.${vecchio && haMosseCambiate(vecchio) ? ' Le mosse che hai cambiato vengono azzerate.' : ''}` : ''}
        etichettaConferma="Cambia"
        onConferma={() => chiedi && void aggiungi(chiedi)}
        onAnnulla={() => setChiedi(null)}
      />
    </>
  );
}
