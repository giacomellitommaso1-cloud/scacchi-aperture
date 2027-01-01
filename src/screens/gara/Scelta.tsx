// Che cosa si gioca: una o più aperture, oppure le mie posizioni o i puzzle, e quanti minuti. Si ricorda l'ultima scelta.
import { useState } from 'preact/hooks';
import { tornaA } from '../../app/router';
import { apriStorage } from '../../app/motore-completo';
import type { AlberoUnito, Opening, Run, VoceIndiceRepertorio } from '../../core/model/types';
import { CHALLENGE } from '../../core/params';
import { dati } from '../../data';
import { testo } from '../../testi';
import { aperturePredefinite, categoria } from '../../sfida';
import { Pulsante, Segmentato, StatoCaricamento, StatoErrore } from '../../ui/Componenti';
import { Icona } from '../../ui/Icona';
import { Miniatura } from '../../ui/Miniatura';
import { Barra } from '../../ui/Titoli';
import { mosseDi } from '../esplora-comune';
import { recordDi } from '../palestra/giochi';
import { leggiScelti, lineaDiPartenza, nomeAlbero, studio } from '../repertorio-dati';
import { useDati } from '../usa-dati';
import { DURATE, recupera, type Cosa, type Niente, type Regola, type Scelte } from './dati';

interface Voce { id: string; nome: string; originale?: string | undefined; colore: 'w' | 'b'; fen?: string | undefined }
interface Letti {
  voci: Voce[];
  predefinite: string[];
  runs: Run[];
  /** Posizioni studiate che si possono chiedere. */
  studiate: number;
  avviso?: string | undefined;
  interrotta?: Run | undefined;
}

function voce(t: VoceIndiceRepertorio, aperture: readonly Opening[]): Voce {
  const linea = lineaDiPartenza(t as Pick<AlberoUnito, 'key' | 'color' | 'firstMove'>, aperture);
  const n = nomeAlbero(t, aperture);
  return { id: t.id, nome: n.nome, originale: n.originale, colore: t.color, fen: linea && mosseDi(linea).at(-1)?.fen };
}

async function carica(regola: Regola): Promise<Letti> {
  // Una partita chiusa a metà (pagina ricaricata, app chiusa) si salva ora, e lo si dice.
  const interrotta = await recupera().catch(() => null);
  const st = await apriStorage();
  const [indice, aperture, miei, runs] = await Promise.all([
    dati().indiceRepertori(), dati().aperture().catch(() => [] as Opening[]), st.repertoires.list(), st.runs.list(),
  ]);
  const mieiId = new Set(miei.flatMap((r) => (r.treeId ? [r.treeId] : [])));
  const consigliate = indice ? aperturePredefinite(indice) : [];
  const posto = (id: string): number => (mieiId.has(id) ? 0 : consigliate.includes(id) ? 1 : 2);
  const voci = (indice?.trees ?? []).filter((t) => t.listed || mieiId.has(t.id)).map((t) => voce(t, aperture))
    .sort((a, b) => posto(a.id) - posto(b.id) || a.nome.localeCompare(b.nome, 'it'));
  let studiate = 0;
  let avviso: string | undefined;
  if (regola === 'tempo' && miei.length > 0) {
    // Un repertorio illeggibile non blocca le altre scelte: «Le mie posizioni» risulta senza posizioni.
    try {
      const linee = studio(await leggiScelti(st, dati()));
      avviso = linee.avviso;
      const mie = new Set(linee.alberi.flatMap((a) => a.nodes.flatMap((n) => (n.my ? [`${a.color}:${n.key}:${n.my.uci}`] : []))));
      studiate = (await st.cards.list()).filter((c) => !c.deleted && !c.suspended && mie.has(`${c.id}:${c.uci}`)).length;
    } catch { /* senza posizioni */ }
  }
  return { voci, predefinite: consigliate, runs, studiate, avviso, interrotta: interrotta?.game === regola ? interrotta : undefined };
}

interface Props { regola: Regola; titolo: string; scelte: Scelte; vuota: Niente | undefined; onInizia: (s: Scelte) => void }

export function Scelta({ regola, titolo, scelte, vuota, onInizia }: Props) {
  const { esito, riprova } = useDati(() => carica(regola), [regola]);
  const [s, setS] = useState(scelte);
  const barra = <Barra titolo={titolo} href="#/palestra" onIndietro={(e) => tornaA(e, 'palestra')} />;
  if (esito.stato === 'carico') return <>{barra}<StatoCaricamento /></>;
  if (esito.stato === 'errore') return <>{barra}<StatoErrore senzaRete={navigator.onLine === false} frase={esito.testo} onRiprova={riprova} /></>;
  const l = esito.dati;
  const cosa: Cosa = regola === 'errore' ? 'aperture' : s.cosa;
  const note = new Set(l.voci.map((v) => v.id));
  const ricordate = s.aperture.filter((id) => note.has(id));
  // Senza nulla di ricordato valgono quelle per cominciare; tolte tutte a mano, resta nessuna.
  const aperte = ricordate.length > 0 || (s.aperture.length === 1 && s.aperture[0] === '') ? ricordate : l.predefinite.filter((id) => note.has(id));
  const cambia = (id: string): void => {
    const nuove = aperte.includes(id) ? aperte.filter((x) => x !== id) : [...aperte, id];
    setS({ ...s, aperture: nuove.length > 0 ? nuove : [''] });
  };
  const poche = cosa === 'mie' && l.studiate < CHALLENGE.minPositions;
  const motivo = poche ? testo('tempo.servono') : cosa === 'aperture' && aperte.length === 0 ? testo('gara.scegliAperture') : null;
  const niente = vuota === 'vuota' ? testo('stato.analisiMancante') : vuota === 'finiti' && cosa === 'puzzle' ? testo('puzzle.finiti') : null;
  const cat = cosa === 'aperture' ? categoria(regola, s.minuti, aperte) : categoria('tempo', s.minuti, cosa);
  const record = recordDi(l.runs, (r) => r.cat === cat);
  return (
    <div class="gara-scelta">
      {barra}
      {l.interrotta && (
        <p class="gara-nota" role="status" data-testid="gara-interrotta">{testo('gara.interrotta', { g: l.interrotta.score, t: l.interrotta.total ?? l.interrotta.score })}</p>
      )}
      {regola === 'tempo' && (
        <Segmentato
          etichetta={testo('tempo.cosa')} valore={cosa} onCambia={(x) => setS({ ...s, cosa: x })}
          opzioni={[{ valore: 'aperture', etichetta: testo('tempo.aperture') }, { valore: 'mie', etichetta: testo('tempo.mie') }, { valore: 'puzzle', etichetta: testo('tempo.puzzle') }]}
        />
      )}
      {regola === 'tempo' && (
        <Segmentato
          etichetta={testo('tempo.durata')} valore={String(s.minuti)} onCambia={(m) => setS({ ...s, minuti: Number(m) })}
          opzioni={DURATE.map((m) => ({ valore: String(m), etichetta: m === 0 ? testo('tempo.senzaLimite') : testo('comune.min', { n: m }) }))}
        />
      )}
      {cosa === 'aperture' && (
        <>
          {/* Solo qui: in «A tempo» le parole sono già al tetto (DESIGN_V3 4.14). */}
          {regola === 'errore' && <p class="gara-nota">{testo('gara.consigliate')}</p>}
          <ul class="gara-aperture" aria-label={testo('gara.aperture')}>
            {l.voci.map((v) => {
              const accesa = aperte.includes(v.id);
              const lato = testo(v.colore === 'b' ? 'colore.nero' : 'colore.bianco');
              return (
                <li key={v.id}>
                  <button type="button" role="switch" aria-checked={accesa} class="gara-apertura" onClick={() => cambia(v.id)} data-testid={`gara-ap-${v.id}`}>
                    <span class="gara-casella" aria-hidden="true">{accesa && <Icona nome="spunta" dimensione={18} />}</span>
                    {v.fen && <span class="gara-mini" aria-hidden="true"><Miniatura fen={v.fen} orientamento={v.colore === 'b' ? 'nero' : 'bianco'} etichetta="" /></span>}
                    <span class="gara-nomi">
                      <span class="gara-nome">{v.nome}</span>
                      {v.originale && <span class="gara-originale" lang="en">{v.originale}</span>}
                      <span class="solo-lettori">{lato}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
      {cosa === 'mie' && l.avviso && <p class="gara-nota" role="status">{l.avviso}</p>}
      <div class="gara-inizia">
        {(motivo ?? niente) && <p class="gara-nota" id="gara-motivo" role="status">{motivo ?? niente}</p>}
        {record !== undefined && !motivo && <p class="gara-record" data-testid="gara-record"><b>{record}</b> {testo('gara.record')}</p>}
        <Pulsante
          variante="primario" largo disabilitato={motivo !== null} idMotivo="gara-motivo" data-testid="gara-inizia"
          onClick={() => onInizia({ ...s, aperture: cosa === 'aperture' ? aperte : s.aperture })}
        >
          {testo('comune.inizia')}
        </Pulsante>
      </div>
    </div>
  );
}

