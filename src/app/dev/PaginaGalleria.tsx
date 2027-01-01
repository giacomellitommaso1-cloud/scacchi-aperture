// Galleria dei componenti dell'hub (H21), SOLO sviluppo e test e2e (vedi main.tsx). Non è nella build di produzione.
// Indirizzo: /scacchi-aperture/?dev=galleria  (facoltativi: &colori=circolo&tema=scuro&lingua=en&movimento=ridotto)
// I testi e i numeri qui sono di prova: nessuno viene dai dati dell'app.
import { useState } from 'preact/hooks';
import { caricaLingua, testo } from '../../testi';
import { BarraValutazione } from '../../ui/BarraValutazione';
import { Pulsante, PulsanteIcona, SchedaLink, Segmentato, StatoCaricamento, StatoErrore } from '../../ui/Componenti';
import { Interruttore } from '../../ui/Controlli';
import { ElencoMosse } from '../../ui/ElencoMosse';
import { FoglioSpiegazione } from '../../ui/FoglioSpiegazione';
import { FraseMaestro } from '../../ui/FraseMaestro';
import { GraficoPartita } from '../../ui/GraficoPartita';
import { Icona, type NomeSegno } from '../../ui/Icona';
import { ICONE_HUB } from '../../ui/icone/hub';
import { Maestro } from '../../ui/maestri/Maestro';
import { ESPRESSIONI, MAESTRI } from '../../ui/maestri/tipi';
import { RigaProgramma } from '../../ui/RigaProgramma';
import { GrigliaRiquadri, Riquadro } from '../../ui/Riquadro';
import { Scacchiera } from '../../ui/Scacchiera';
import { AnteprimaColori, SchedaAnteprima } from '../../ui/SchedaAnteprima';
import { Settimana, type StatoGiorno } from '../../ui/Settimana';
import { AreaToast } from '../../ui/Sovrapposti';
import { StatoVuoto } from '../../ui/StatoVuoto';
import { Timbro } from '../../ui/Timbro';
import { Avanzamento, Barra, TitoloPagina } from '../../ui/Titoli';
import { mostraToast } from '../../ui/toast';
import { impostaColori, impostaTema, RACCOLTE, type Colori } from '../tema';
import '../../ui/componenti.css';

const FEN = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const SPIEGAZIONE = {
  pos: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',
  base: 'Testo di prova breve: qui va la spiegazione base presa dai dati.',
  deep: `Testo di prova lungo.\n\n${'Questa frase serve solo a riempire il foglio e a farlo scorrere. '.repeat(14)}`,
};
const STATI: StatoGiorno[] = ['vale', 'riposo', 'vuoto', 'futuro', 'futuro', 'futuro', 'futuro'];
const CALENDARIO: StatoGiorno[] = Array.from({ length: 35 }, (_, i) => (i > 30 ? 'futuro' : i % 6 === 5 ? 'riposo' : i % 4 === 3 ? 'vuoto' : 'vale'));
const ALTRA = { ...SPIEGAZIONE, base: 'Secondo testo di prova: la spiegazione è cambiata.', deep: '' };
const LUNGA = 'Frase di prova molto lunga che supera le tre righe e si vede intera solo aprendo il foglio. '.repeat(2);
const nulla = () => {};

export async function preparaGalleria(): Promise<void> {
  const q = new URLSearchParams(window.location.search);
  const colori = RACCOLTE.find((c) => c === q.get('colori'));
  if (colori) impostaColori(colori);
  const tema = q.get('tema');
  if (tema === 'chiaro' || tema === 'scuro') impostaTema(tema);
  if (q.get('movimento') === 'ridotto') document.documentElement.dataset['movimento'] = 'ridotto';
  await caricaLingua(q.get('lingua') === 'en' ? 'en' : 'it');
}

function Sezione({ nome, children }: { nome: string; children: preact.ComponentChildren }) {
  return (
    <section data-sezione={nome} style={{ display: 'grid', gap: 'var(--spazio-3)', minWidth: 0, alignContent: 'start' }}>
      <h2 style={{ margin: 'var(--spazio-5) 0 0', fontSize: 'var(--t-piccolo)', color: 'var(--colore-testo-secondario)' }}>{nome}</h2>
      {children}
    </section>
  );
}

export function PaginaGalleria() {
  const [colori, setColori] = useState<Colori>(RACCOLTE.find((c) => c === document.documentElement.dataset['colori']) ?? 'registro');
  const [corrente, setCorrente] = useState(3);
  const [foglio, setFoglio] = useState<{ frase?: string } | null>(null);
  const [altra, setAltra] = useState(false);
  const apriFoglio = (frase?: string) => setFoglio({ frase });
  const [acceso, setAcceso] = useState(true);
  const [minuti, setMinuti] = useState('10');
  return (
    <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 var(--margine-pagina) var(--spazio-8)' }}>
      <TitoloPagina titolo={testo('nav.palestra')} azione={<PulsanteIcona icona="personalizza" etichetta={testo('oggi.personalizza')} />} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 20rem), 1fr))', gap: '0 var(--spazio-6)' }}>
        <Sezione nome="Barra e avanzamento">
          <Barra titolo="Italiana" sotto={testo('all.impara')} esci onIndietro={nulla} destra={<Timbro tipo="giusto" parola={testo('esito.giusta')} />} />
          <Avanzamento fatte={2} totale={5} />
          <Barra titolo={testo('serie.titolo')} onIndietro={nulla} destra={<PulsanteIcona icona="disegna" etichetta={testo('disegna.attiva')} />} />
        </Sezione>

        <Sezione nome="Pulsanti e fila">
          <Pulsante variante="primario" largo>{testo('comune.inizia')}</Pulsante>
          <Pulsante variante="secondario">{testo('spiega.approfondisci')}</Pulsante>
          <Pulsante variante="testuale">{testo('comune.salta')}</Pulsante>
          <Pulsante variante="primario" disabilitato idMotivo="motivo">{testo('comune.conferma')}</Pulsante>
          <p id="motivo" style={{ fontSize: 'var(--t-piccolo)' }}>{testo('tempo.servono')}</p>
          <Pulsante variante="secondario" inCorso>{testo('stato.caricamento')}</Pulsante>
          <div class="fila">
            <PulsanteIcona icona="indietro" etichetta={testo('comune.mossaPrecedente')} />
            <Pulsante variante="primario">{testo('comune.avanti')}</Pulsante>
            <PulsanteIcona icona="avanti" etichetta={testo('comune.mossaSuccessiva')} disabilitato />
          </div>
        </Sezione>

        <Sezione nome="Programma e settimana">
          <Settimana giorni={12} stati={STATI} oggi={2} onRegole={nulla} />
          <Settimana giorni={0} stati={['vuoto', 'futuro', 'futuro', 'futuro', 'futuro', 'futuro', 'futuro']} oggi={0} onRegole={nulla} />
          <ul class="programma">
            <RigaProgramma nome={testo('oggi.ripasso')} minuti={4} stato="fatta" />
            <RigaProgramma nome={testo('oggi.novita')} minuti={3} stato="corrente" />
            <RigaProgramma nome={testo('oggi.puzzle')} minuti={2} stato="daFare" />
          </ul>
        </Sezione>

        <Sezione nome="Riquadri">
          <GrigliaRiquadri>
            <Riquadro etichetta={testo('riquadro.punti')} href="#punti" dato={{ tipo: 'grafico', valore: 1042, punti: [1, 3, 2, 5, 4, 7, 6, 9, 8, 11], nome: testo('riquadro.andamentoNome', { da: 990, a: 1042 }) }} />
            <Riquadro etichetta={testo('riquadro.rivedere')} onClick={nulla} dato={{ tipo: 'miniatura', fen: FEN, orientamento: 'bianco', nome: testo('riquadro.rivedereNome') }} />
            <Riquadro etichetta={testo('riquadro.rivedere')} largo dato={{ tipo: 'barre', righe: [{ nome: 'Italiana', valore: 6 }, { nome: 'Caro-Kann', valore: 3 }] }} />
            <Riquadro etichetta={testo('riquadro.linee')} dato={{ tipo: 'numero', valore: '3/9' }} />
            <Riquadro etichetta={testo('riquadro.record')} dato={{ tipo: 'senza', frase: testo('riquadro.nessunaGara') }} />
            <Riquadro etichetta={testo('riquadro.gravi')} dato={{ tipo: 'senza' }} />
            <Riquadro etichetta={testo('riquadro.partita')} dato={{ tipo: 'guasto' }} />
            <Riquadro etichetta={testo('riquadro.ricordate')} dato={{ tipo: 'carico' }} />
            <Riquadro etichetta={testo('riquadro.sfida')} onClick={nulla} nome={testo('riquadro.sfidaNome')} dato={{ tipo: 'azione' }} />
            <Riquadro etichetta={testo('riquadro.giorni')} largo dato={{ tipo: 'calendario', giorni: CALENDARIO }} />
          </GrigliaRiquadri>
        </Sezione>

        <Sezione nome="Scelte e interruttori">
          <Segmentato etichetta={testo('imp.minuti')} valore={minuti} onCambia={setMinuti} opzioni={['5', '10', '20'].map((v) => ({ valore: v, etichetta: testo('comune.min', { n: v }) }))} />
          <div role="radiogroup" aria-label={testo('aspetto.colori')} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spazio-3)' }}>
            {RACCOLTE.map((c) => (
              <SchedaAnteprima key={c} nome={testo(`aspetto.${c}`)} gruppo="colori" scelta={colori === c} onScegli={() => { setColori(c); impostaColori(c); }}>
                <AnteprimaColori colori={c} />
              </SchedaAnteprima>
            ))}
          </div>
          <div role="radiogroup" aria-label={testo('aspetto.maestro')} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spazio-3)' }}>
            {MAESTRI.map((m) => (
              <SchedaAnteprima key={m} nome={testo(`maestro.${m}.nome`)} gruppo="maestro" scelta={m === 'bruno'} onScegli={nulla}>
                <Maestro chi={m} espressione="spiega" lato={64} />
              </SchedaAnteprima>
            ))}
          </div>
          <div class="interruttori">
            <Interruttore forma="riquadro" acceso disabilitato etichetta={testo('riquadro.programma')} descrizione={testo('pers.sempreAcceso')} onCambia={nulla} />
            <Interruttore forma="riquadro" acceso={acceso} etichetta={testo('riquadro.punti')} onCambia={setAcceso} />
            <Interruttore forma="riquadro" acceso={false} etichetta={testo('riquadro.partita')} onCambia={nulla} />
          </div>
          <ul class="elenco-schede">
            <li><SchedaLink titolo={testo('imp.lingua')} href="#lingua" valore={testo('imp.italiano')} /></li>
            <li><SchedaLink titolo={testo('pers.aspetto')} href="#aspetto" /></li>
          </ul>
        </Sezione>

        <Sezione nome="Timbri">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spazio-4)' }}>
            <Timbro tipo="giusto" parola={testo('esito.giusta')} />
            <Timbro tipo="errore" parola={testo('esito.sbagliata')} />
            <Timbro tipo="avviso" parola={testo('esito.quasi')} />
          </div>
          <div style={{ textAlign: 'center' }}><Timbro tipo="giusto" parola={testo('finito.titolo')} grande /></div>
        </Sezione>

        <Sezione nome="Maestro con frase">
          <FraseMaestro chi="bruno" espressione="spiega" frase={testo('maestro.bruno.saluto')} onDiPiu={() => apriFoglio()} />
          <FraseMaestro chi="ada" espressione="avverte" errore frase={testo('maestro.ada.sbagliato')} onDiPiu={() => apriFoglio()} />
          <FraseMaestro chi="tasso" espressione="riflette" />
          <FraseMaestro chi="bruno" espressione="approva" frase={LUNGA} onDiPiu={() => apriFoglio(LUNGA)} />
          <FraseMaestro chi="ada" espressione="spiega" frase={LUNGA} />
          <Pulsante variante="testuale" class="galleria-cambia" onClick={() => setAltra(!altra)}>Cambia spiegazione</Pulsante>
          <FoglioSpiegazione aperto={foglio !== null} onChiudi={() => setFoglio(null)} chi="bruno" frase={foglio?.frase} spiegazione={altra ? ALTRA : SPIEGAZIONE} />
        </Sezione>

        <Sezione nome="Maestri ed espressioni">
          {MAESTRI.map((m) => (
            <div key={m} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spazio-2)' }}>
              {ESPRESSIONI.map((e) => <Maestro key={e} chi={m} espressione={e} lato={64} nome={testo(`maestro.alt.${e}`, { nome: testo(`maestro.${m}.nome`) })} />)}
            </div>
          ))}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spazio-3)' }}>
            <Maestro chi="bruno" espressione="spiega" lato={132} testa={false} nome={testo('maestro.alt.spiega', { nome: 'Bruno' })} />
            <Maestro chi="tasso" espressione="approva" lato={96} />
          </div>
        </Sezione>

        <Sezione nome="Mosse, grafico, valutazione">
          <ElencoMosse forma="striscia" mosse={['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6']} notazione="simboli" corrente={corrente} onScegli={setCorrente} giudizi={{ 1: '?!', 4: '?', 5: '??' }} />
          <ElencoMosse forma="striscia" soloLettura mosse={['e4', 'e5']} notazione="lettere" corrente={1} onScegli={nulla} />
          <GraficoPartita valutazioni={[{ cp: 30 }, { cp: 20 }, { cp: 120 }, { cp: -80 }, null, { cp: -500 }, { matto: 2 }, { cp: 900 }]} corrente={corrente} onVai={setCorrente} giudizi={{ 3: '?', 5: '??' }} />
          <BarraValutazione sottile direzione="orizzontale" valutazione={{ cp: -820 }} />
          <div style={{ display: 'flex', gap: 'var(--spazio-4)', height: '200px' }}>
            <BarraValutazione sottile direzione="verticale" valutazione={{ cp: 120 }} />
            <BarraValutazione sottile direzione="verticale" valutazione={null} />
          </div>
        </Sezione>

        <Sezione nome="Scacchiera e frecce">
          <Scacchiera
            fen={FEN}
            bloccata
            frecce={[{ da: 'f3', a: 'g5', tipo: 'maestro' }, { da: 'c4', a: 'f7', tipo: 'errore' }, { da: 'd2', a: 'd3', tipo: 'giusta' }, { da: 'b1', a: 'c3', tipo: 'alternativa' }]}
            ultimaMossa="g8f6"
          />
        </Sezione>

        <Sezione nome="Vuoto, caricamento, errore, avviso">
          <StatoVuoto maestro="bruno" frase={testo('all.niente')} azione={<Pulsante variante="primario">{testo('comune.tornaOggi')}</Pulsante>} />
          <StatoCaricamento scacchiera righe={2} />
          <StatoErrore onRiprova={nulla} />
          <StatoErrore senzaRete onRiprova={nulla} tornaA={null} />
          <Pulsante onClick={() => mostraToast(testo('comune.salvato'))}>{testo('comune.salvato')}</Pulsante>
        </Sezione>

        <Sezione nome="Icone">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spazio-4)' }}>
            {(Object.keys(ICONE_HUB) as NomeSegno[]).map((n) => <span key={n} title={n}><Icona nome={n} /></span>)}
          </div>
        </Sezione>
      </div>
      <AreaToast />
    </main>
  );
}
