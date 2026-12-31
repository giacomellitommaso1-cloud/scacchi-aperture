// «Aggiungi al repertorio» in Posizione e nella Scheda (V1-041): compare solo dove un albero esiste davvero
// (in «Posizione»: solo se la posizione mostrata è in quell'albero).
import { useEffect, useRef, useState } from 'preact/hooks';
import { apriStorage } from '../app/motore-completo';
import type { AlberoUnito, Opening } from '../core/model/types';
import { dati } from '../data';
import { testo } from '../testi';
import { Pulsante } from '../ui/Componenti';
import { Dialogo } from '../ui/Sovrapposti';
import { annuncioLettori, mostraToast } from '../ui/toast';
import { alberiPerPosizione, alberoPerApertura, haMosseCambiate, leggiScelti, nomeAlbero, scegli, sostituiti, tuttiGliAlberi, type PosizioneVista, type Scelto } from './repertorio-dati';

interface Stato { alberi: AlberoUnito[]; aperture: readonly Opening[]; scelti: Scelto[]; dataVersion: string }

interface Props {
  /** Le aperture a cui guardare, in ordine; vale la prima che ha un albero. */
  candidate: readonly Opening[];
  /** In «Posizione»: il pulsante compare solo se la posizione mostrata è di quel repertorio. */
  posizione?: PosizioneVista;
  /** Dopo un salvataggio: chi mostra i progressi li rilegge. */
  onCambia?: () => void;
}

export function AggiungiRepertorio({ candidate, posizione, onCambia }: Props) {
  const [stato, setStato] = useState<Stato | null>(null);
  const [chiedi, setChiedi] = useState<AlberoUnito | null>(null);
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
      const indice = await d.indiceRepertori();
      if (!indice) return;
      const [alberiLetti, aperture, manifest, storage] = await Promise.all([tuttiGliAlberi(d, indice), d.aperture(), d.manifest(), apriStorage()]);
      const scelti = await leggiScelti(storage, d);
      // Le aperture generiche si offrono solo a chi le ha già (SPEC_UNICA 2).
      const nascoste = new Set(indice.trees.filter((t) => !t.listed).map((t) => t.id));
      const offerti = alberiLetti.filter((a) => !nascoste.has(a.id) || scelti.some((s) => s.albero?.id === a.id));
      if (vivo) setStato({ alberi: offerti, aperture, scelti, dataVersion: manifest.dataVersion });
    })().catch(() => { /* senza dati o archivio il pulsante non compare: la schermata Repertorio dice il perché */ });
    return () => { vivo = false; };
  }, []);

  if (!stato) return null;
  let alberi: AlberoUnito[] = [];
  if (posizione) alberi = alberiPerPosizione(stato.alberi, posizione, candidate);
  else {
    for (const a of candidate) {
      const albero = alberoPerApertura(stato.alberi, a);
      if (albero) { alberi = [albero]; break; }
    }
  }
  const nome = (a: AlberoUnito) => nomeAlbero(a, stato.aperture).nome;
  const colore = (a: AlberoUnito) => testo(a.color === 'w' ? 'colore.bianco' : 'colore.nero');
  const aggiungi = async (albero: AlberoUnito) => {
    setChiedi(null);
    setLavoro(albero.id);
    try {
      const scelti = await scegli(await apriStorage(), dati(), {
        albero, dataVersion: stato.dataVersion, aperture: stato.aperture,
      });
      fuoco.current = albero.id;
      setStato({ ...stato, scelti });
      onCambia?.();
      // Il pulsante diventa «Nel tuo repertorio»: l'avviso resta per il lettore di schermo.
      annuncioLettori.value = testo('aperture.aggiunta', { colore: colore(albero) });
    } catch {
      // Qualcosa può essere stato salvato lo stesso: si mostra quello che c'è davvero.
      const scelti = await apriStorage().then((s) => leggiScelti(s, dati())).catch(() => null);
      if (scelti) setStato({ ...stato, scelti });
      mostraToast(testo('aperture.nonSalva'));
    }
    setLavoro(null);
  };
  const vecchio = chiedi ? sostituiti(stato.scelti, chiedi)[0] : undefined;
  return (
    <>
      {alberi.map((albero) => (stato.scelti.some((s) => s.albero?.id === albero.id)
        ? <Pulsante key={albero.id} class="aggiungi-rep" href="#/repertorio" data-testid="rep-gia" data-albero={albero.id}>
            {testo('aperture.nelTuo')}{alberi.length > 1 && ` (${colore(albero)})`}<span class="solo-lettori">: {nome(albero)}</span>
          </Pulsante>
        : (
          <Pulsante key={albero.id} class="aggiungi-rep" inCorso={lavoro === albero.id} onClick={() => (sostituiti(stato.scelti, albero)[0] ? setChiedi(albero) : void aggiungi(albero))} data-testid="rep-aggiungi">
            {testo('aperture.aggiungiNome', { nome: nome(albero), colore: colore(albero) })}
          </Pulsante>
        )))}
      <Dialogo
        aperto={chiedi !== null}
        titolo={testo('aperture.cambiare')}
        frase={chiedi ? `${testo('aperture.cambiaFrase', { nuovo: nome(chiedi), vecchio: vecchio?.albero ? nome(vecchio.albero) : testo('aperture.quelloPrima') })}${vecchio && haMosseCambiate(vecchio) ? ` ${testo('aperture.azzera')}` : ''}` : ''}
        etichettaConferma={testo('aperture.cambia')}
        onConferma={() => chiedi && void aggiungi(chiedi)}
        onAnnulla={() => setChiedi(null)}
      />
    </>
  );
}
