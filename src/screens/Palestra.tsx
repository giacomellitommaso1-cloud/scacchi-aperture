// Palestra (DESIGN_V3 4.11): l'ingresso ai giochi, con il record sotto il nome e «Riprendi» per ciò che è a metà.
// Compaiono solo i giochi pronti (`palestra/giochi`). All'apertura si salvano le gare rimaste a metà.
import { useState } from 'preact/hooks';
import { apriStorage } from '../app/motore-completo';
import { caricaLezioni, daContinuare, leggiProgressi } from '../course';
import type { DataManifest, Run } from '../core/model/types';
import { dati } from '../data';
import { testo } from '../testi';
import { PulsanteIcona, Pulsante, StatoCaricamento } from '../ui/Componenti';
import { FoglioInferiore } from '../ui/Sovrapposti';
import { TitoloPagina } from '../ui/Titoli';
import { deposito, recupera } from './gara/dati';
import { CORSO, GIOCHI, GIORNO, pronto, recordDi, type Gioco } from './palestra/giochi';
import { useDati } from './usa-dati';
import './palestra.css';

interface Stato {
  manifest: DataManifest | null;
  runs: Run[];
  corso: { c: boolean; aMeta: boolean };
}

async function carica(): Promise<Stato> {
  // Ogni lettura è indipendente: se una non riesce, la Palestra si apre lo stesso senza quel dato.
  await recupera().catch(() => undefined);
  const archivio = apriStorage();
  const [manifest, runs, corso] = await Promise.all([
    dati().manifest().catch(() => null),
    archivio.then((st) => st.runs.list()).catch(() => [] as Run[]),
    caricaLezioni().then(async (lezioni) => {
      const fatti = await archivio.then(leggiProgressi).catch(() => []);
      const mappa = new Map(fatti.map((p) => [p.lessonId, p]));
      return { c: lezioni.length > 0, aMeta: mappa.get(daContinuare(lezioni, mappa)?.id ?? '')?.state === 'in-corso' };
    }, () => ({ c: false, aMeta: false })),
  ]);
  return { manifest, runs, corso };
}

const inCorso = (chiave: string | undefined): boolean => {
  try { return !!chiave && deposito().getItem(chiave) !== null; } catch { return false; }
};

function Tessera({ g, record, riprendi }: { g: Gioco; record?: number | undefined; riprendi: boolean }) {
  const nome = testo(g.nome);
  const detto = riprendi ? `${nome}, ${testo('comune.riprendi')}` : record !== undefined ? testo('pal.record', { nome, n: record }) : nome;
  return (
    <li>
      <a class="pal-tessera" href={g.href} aria-label={detto} data-testid={`pal-${g.id}`}>
        <span class="pal-segno" aria-hidden="true">{g.segno}</span>
        <span class="pal-nome">{nome}</span>
        {riprendi ? <span class="pal-dato">{testo('comune.riprendi')}</span> : record !== undefined && <span class="pal-dato">{record}</span>}
      </a>
    </li>
  );
}

export function Palestra() {
  const { esito } = useDati(carica, []);
  const [info, setInfo] = useState(false);
  const s = esito.stato === 'pronto' ? esito.dati : null;
  const giochi = s ? [...GIOCHI.filter((g) => pronto(g, s.manifest)), ...(s.corso.c ? [CORSO] : [])] : [];
  const giorno = s !== null && pronto(GIORNO, s.manifest);
  return (
    <div class="pal">
      <TitoloPagina
        titolo={testo('pal.titolo')}
        azione={s && <PulsanteIcona icona="info" etichetta={testo('pal.info')} onClick={() => setInfo(true)} />}
      />
      {!s && <StatoCaricamento />}
      {s && (
        <div class={giorno ? 'pal-corpo pal-con-giorno' : 'pal-corpo'}>
          {/* Qui entra la sfida del giorno (H31, dopo H08-H09): rotta `giorno` fuori da `PROVVISORIE` ed edizioni nei dati. */}
          {giorno && (
            <section class="pal-giorno" aria-labelledby="pal-giorno-titolo">
              <h2 id="pal-giorno-titolo">{testo('pal.sfida')}</h2>
              <Pulsante variante="primario" largo href="#/giorno">{testo('comune.gioca')}</Pulsante>
            </section>
          )}
          <ul class="pal-griglia">
            {giochi.map((g) => (
              <Tessera key={g.id} g={g} record={g.record && recordDi(s.runs, g.record)} riprendi={g.id === 'corso' ? s.corso.aMeta : inCorso(g.inCorso)} />
            ))}
          </ul>
        </div>
      )}
      <FoglioInferiore aperto={info} titolo={testo('pal.info')} onChiudi={() => setInfo(false)}>
        <dl class="pal-info">
          {giochi.map((g) => <div key={g.id}><dt>{testo(g.nome)}</dt><dd>{testo(g.info)}</dd></div>)}
        </dl>
      </FoglioInferiore>
    </div>
  );
}
