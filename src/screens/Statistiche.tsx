// Statistiche (DESIGN 3.8, V1-044): tre numeri, le ultime 4 settimane e gli errori frequenti. Solo conteggi, mai percentuali
// (con pochi dati ingannano). Il titolo «Statistiche» è di `Sezione`.
import { useState } from 'preact/hooks';
import { impostazioni, impostazioniPronte } from '../app/impostazioni';
import { apriStorage } from '../app/motore-completo';
import { dati } from '../data';
import type { ErroreFrequente, GiornoGrafico } from '../trainer';
import { Pulsante, Segmentato, StatoCaricamento, StatoErrore } from '../ui/Componenti';
import { Miniatura } from '../ui/Miniatura';
import { Mossa, sanDi } from '../ui/Mossa';
import { descriviSan, type Notazione } from '../ui/notazione';
import { StatoVuoto } from '../ui/StatoVuoto';
import { hashAllenamento } from './allenamento-dati';
import { caricaStatistiche, giornoEsteso, totali, type DatiStatistiche } from './progressi-dati';
import { useDati } from './usa-dati';
import './progressi.css';

type Filtro = 'tutti' | 'w' | 'b';

export function Statistiche() {
  const pronte = impostazioniPronte.value;
  const [filtro, setFiltro] = useState<Filtro>('tutti');
  const { esito, riprova } = useDati<DatiStatistiche | null>(
    async () => (pronte ? caricaStatistiche(await apriStorage(), dati(), filtro === 'tutti' ? undefined : filtro) : null),
    [pronte, filtro, impostazioni.value.maxMosse, impostazioni.value.tolleranzaCp],
  );

  if (esito.stato === 'errore') return <StatoErrore frase={esito.testo} onRiprova={riprova} />;
  if (esito.stato === 'carico' || !esito.dati) return <StatoCaricamento etichetta="Conto i tuoi progressi" />;
  const { scelto, statistiche: s, avviso } = esito.dati;

  // `vuote` segue il filtro: con un colore senza risposte restano i comandi e i numeri a zero.
  if (s.vuote && filtro === 'tutti') {
    return (
      <div data-testid="stat-vuote">
        <StatoVuoto
          illustrazione="grafico"
          frase="Qui vedrai i tuoi progressi dopo il primo ripasso."
          azione={scelto
            ? <a class="pulsante pulsante-primario" href="#/oggi">Torna a Oggi</a>
            : <a class="pulsante pulsante-primario" href="#/repertorio">Scegli un repertorio</a>}
        />
      </div>
    );
  }

  return (
    <div class="stat" data-testid="stat">
      {avviso && <p class="pro-nota" role="status" data-testid="stat-avviso">{avviso}</p>}
      <Segmentato
        opzioni={[{ valore: 'tutti', etichetta: 'Tutti' }, { valore: 'w', etichetta: 'Bianco' }, { valore: 'b', etichetta: 'Nero' }]}
        valore={filtro}
        onCambia={(v: Filtro) => setFiltro(v)}
        etichetta="Colore"
      />
      <dl class="stat-numeri">
        <div><dt>Linee imparate</dt><dd data-testid="stat-linee">{s.lineeImparate}<span class="stat-su"> di {s.lineeTotali}</span></dd></div>
        <div><dt>Da ripassare</dt><dd data-testid="stat-ripassare">{s.daRipassare}</dd></div>
        <div><dt>Posizioni nuove</dt><dd data-testid="stat-nuove">{s.posizioniNuove}</dd></div>
      </dl>
      <div class="stat-sotto">
        <Grafico giorni={s.giorni} />
        <Errori errori={s.erroriFrequenti} />
      </div>
    </div>
  );
}

function Grafico({ giorni }: { giorni: readonly GiornoGrafico[] }) {
  const t = totali(giorni);
  const alta = (n: number) => `${t.massimo ? (n / t.massimo) * 100 : 0}%`;
  const attivi = giorni.filter((g) => g.risposte > 0);
  return (
    <section class="scheda pro-colonna" aria-labelledby="stat-grafico-t">
      <h2 id="stat-grafico-t">Ultime 4 settimane</h2>
      <p data-testid="stat-totali">Risposte date: {t.risposte}. Giuste: {t.giuste}.</p>
      <div class="stat-grafico" aria-hidden="true" data-testid="stat-grafico">
        {giorni.map((g) => (
          <div key={g.giorno} class="stat-barra" title={`${giornoEsteso(g.giorno)}: ${g.risposte}`}>
            <span class="stat-altre" style={{ height: alta(g.risposte - g.giuste - g.sbagliate) }} />
            <span class="stat-sbagliate" style={{ height: alta(g.sbagliate) }} />
            <span class="stat-giuste" style={{ height: alta(g.giuste) }} />
          </div>
        ))}
      </div>
      <div class="stat-assi pro-nota" aria-hidden="true">
        <span>{giornoEsteso(giorni[0]!.giorno)}</span><span>oggi</span>
      </div>
      <ul class="stat-legenda pro-nota" aria-hidden="true">
        <li><span class="stat-segno stat-giuste" />Giuste</li>
        <li><span class="stat-segno stat-sbagliate" />Sbagliate</li>
        <li><span class="stat-segno stat-altre" />Altre</li>
      </ul>
      {/* Il contenitore nasconde: una tabella non si restringe e allargherebbe la pagina. */}
      <div class="solo-lettori">
      <table>
        <caption>Risposte per giorno nelle ultime 4 settimane (solo i giorni con risposte)</caption>
        <thead><tr><th scope="col">Giorno</th><th scope="col">Risposte</th><th scope="col">Giuste</th><th scope="col">Sbagliate</th><th scope="col">Posizioni nuove</th></tr></thead>
        <tbody>
          {attivi.map((g) => (
            <tr key={g.giorno}><th scope="row">{giornoEsteso(g.giorno)}</th><td>{g.risposte}</td><td>{g.giuste}</td><td>{g.sbagliate}</td><td>{g.nuove}</td></tr>
          ))}
          {attivi.length === 0 && <tr><td colSpan={5}>Nessuna risposta.</td></tr>}
        </tbody>
      </table>
      </div>
    </section>
  );
}

function Errori({ errori }: { errori: readonly ErroreFrequente[] }) {
  const notazione: Notazione = impostazioni.value.notazione;
  return (
    <section class="scheda pro-colonna" aria-labelledby="stat-errori-t">
      <h2 id="stat-errori-t">Errori frequenti</h2>
      {errori.length === 0 && <p class="pro-nota">Nessun errore negli ultimi 30 giorni.</p>}
      <ul class="stat-errori">
        {errori.map((e) => {
          const fen = `${e.key} 0 1`;
          const lato = e.color === 'w' ? 'bianco' : 'nero';
          return (
            <li key={e.cardId} data-testid="stat-errore">
              <Miniatura fen={fen} orientamento={lato} stile={impostazioni.value.stile} etichetta={`Posizione dell’errore, ${lato} in basso`} />
              <div class="stat-errore-testo">
                <p>Hai giocato <Mossa fen={fen} uci={e.giocata} notazione={notazione} />, nel repertorio c’è <Mossa fen={fen} uci={e.giusta} notazione={notazione} />.</p>
                <p class="pro-nota">{e.volte === 1 ? '1 errore' : `${e.volte} errori`} in questa posizione</p>
                <Pulsante
                  href={hashAllenamento({ modo: 'ripassa', scheda: e.cardId })}
                  aria-label={`Allena questa: ${lato}, hai giocato ${descriviSan(sanDi(fen, e.giocata))}`}
                >
                  Allena questa
                </Pulsante>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
