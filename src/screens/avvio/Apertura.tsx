// Primo avvio, «Che apertura vuoi imparare?»: il colore e, per ogni gruppo, le aperture proposte dai dati (le stesse di
// «Aggiungi apertura»). Non scegliere è lecito. Nomi e mosse vengono dai dati, nessun testo scacchistico qui.
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import { cambia, impostazioni } from '../../app/impostazioni';
import type { SceltaColore } from '../../app/primo-avvio';
import { apriStorage } from '../../app/motore-completo';
import { giocaMosse } from '../esplora-ricerca';
import type { AlberoUnito, Opening, VoceIndiceRepertorio } from '../../core/model/types';
import { dati } from '../../data';
import { testo } from '../../testi';
import { Pulsante, SchedaScelta, Segmentato, StatoCaricamento } from '../../ui/Componenti';
import { MossaSan } from '../../ui/MossaSan';
import { mostraToast } from '../../ui/toast';
import { casella, leggiScelti, nomeAlbero, scegli } from '../repertorio-dati';

interface Contenuto {
  gruppi: { casella: string; colore: 'w' | 'b'; mossa: string | undefined; voci: VoceIndiceRepertorio[] }[];
  aperture: readonly Opening[];
  dataVersion: string;
  /** Per casella, l'albero già nel repertorio. */
  miei: Record<string, string>;
}

async function leggi(): Promise<Contenuto> {
  const d = dati();
  const [indice, aperture, manifest, storage] = await Promise.all([d.indiceRepertori(), d.aperture(), d.manifest(), apriStorage()]);
  const miei: Record<string, string> = {};
  for (const s of await leggiScelti(storage, d)) if (s.albero) miei[casella(s.albero)] = s.albero.id;
  const gruppi: Contenuto['gruppi'] = [];
  for (const p of [...(indice?.proposals ?? [])].sort((a, b) => a.order - b.order)) {
    const albero = indice!.trees.find((t) => t.id === p.treeId);
    if (!albero) continue;
    const c = casella(albero);
    let g = gruppi.find((x) => x.casella === c);
    if (!g) gruppi.push((g = { casella: c, colore: albero.color, mossa: albero.color === 'b' ? albero.firstMove : undefined, voci: [] }));
    g.voci.push(albero);
  }
  // Prima il Bianco, poi il Nero contro 1.e4 e contro 1.d4.
  const posto = (c: string) => ['w', 'b:e2e4', 'b:d2d4'].indexOf(c);
  return { gruppi: gruppi.sort((a, b) => posto(a.casella) - posto(b.casella)), aperture, dataVersion: manifest.dataVersion, miei };
}

export function Apertura({ onAvanti }: { onAvanti: () => void }) {
  const [c, setC] = useState<Contenuto | null>(null);
  const [mancano, setMancano] = useState(false);
  const [scelte, setScelte] = useState<Record<string, string>>({});
  const [lavoro, setLavoro] = useState(false);
  const colore = impostazioni.value.colore;

  useLayoutEffect(() => { document.getElementById('titolo-pagina')?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    let vivo = true;
    // Senza i dati si va avanti lo stesso: l'apertura si sceglie poi in «Aperture».
    leggi().then((x) => { if (vivo) { setC(x); setScelte(x.miei); } }, () => { if (vivo) setMancano(true); });
    return () => { vivo = false; };
  }, []);

  const salvaColore = (v: SceltaColore) => {
    void cambia({ colore: v }).then((riuscito) => { if (!riuscito) mostraToast(testo('imp.nonSalvato')); });
  };

  const gruppi = c?.gruppi.filter((g) => colore === 'entrambi' || g.colore === colore) ?? [];
  const conferma = async () => {
    if (lavoro) return;
    setLavoro(true);
    try {
      const d = dati();
      const storage = await apriStorage();
      for (const g of gruppi) {
        const id = scelte[g.casella];
        if (!id || id === c!.miei[g.casella]) continue;
        const albero: AlberoUnito | null = await d.albero(id);
        if (albero) await scegli(storage, d, { albero, dataVersion: c!.dataVersion, aperture: c!.aperture });
      }
    } catch {
      mostraToast(testo('aperture.nonSalva'));
    }
    onAvanti();
  };

  return (
    <section class="pa-passo">
      <h1 id="titolo-pagina" tabIndex={-1}>{testo('avvio.apertura')}</h1>
      <Segmentato<SceltaColore>
        etichetta={testo('avvio.colore')} valore={colore} onCambia={salvaColore}
        opzioni={[{ valore: 'w', etichetta: testo('imp.bianco') }, { valore: 'b', etichetta: testo('imp.nero') }, { valore: 'entrambi', etichetta: testo('avvio.entrambi') }]}
      />
      {!c && !mancano && <StatoCaricamento />}
      {mancano && <p role="status">{testo('stato.errore')}</p>}
      {gruppi.map((g) => {
        const san = g.mossa ? giocaMosse([g.mossa])[0]?.san : undefined;
        return (
          <fieldset key={g.casella} class="pa-gruppo">
            <legend>
              {san ? <>{testo('aperture.conContro')} 1.<MossaSan san={san} notazione={impostazioni.value.notazione} /></> : testo('scheda.comeBianco')}
            </legend>
            {g.voci.map((a) => {
              const n = nomeAlbero(a, c!.aperture);
              return (
                <SchedaScelta
                  key={a.id} gruppo={`apertura-${g.casella}`} titolo={n.nome} originale={n.originale}
                  selezionata={scelte[g.casella] === a.id} onSeleziona={() => setScelte((s) => ({ ...s, [g.casella]: a.id }))}
                />
              );
            })}
          </fieldset>
        );
      })}
      <div class="pa-azioni">
        <Pulsante variante="primario" inCorso={lavoro} onClick={() => { void conferma(); }} data-testid="pa-avanti">{testo('comune.avanti')}</Pulsante>
      </div>
    </section>
  );
}
