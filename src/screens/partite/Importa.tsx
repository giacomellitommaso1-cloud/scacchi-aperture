// Importazione (SPEC_ANALISI 1): nome utente di Chess.com o Lichess, oppure PGN. Niente parte senza un tocco. L'elenco
// trovato resta in memoria (con i nomi): si salva solo la partita che si tocca.
import { signal } from '@preact/signals';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { apriStorage } from '../../app/archivio';
import { tornaA } from '../../app/router';
import { GAME_IMPORT } from '../../core/analisi/parametri';
import type { Color, ImportedGame } from '../../core/model/types';
import { archivioPartite } from '../../partite/archivio';
import { creaImportatore, ErroreImportazione, importaPgn, NOME_SITO, salvaPartita, type Cursore } from '../../partite/importa';
import type { PartitaTrovata } from '../../partite/tipi';
import { testo } from '../../testi';
import { Pulsante, Segmentato, StatoCaricamento } from '../../ui/Componenti';
import { Comprimibile } from '../../ui/Controlli';
import { FoglioInferiore } from '../../ui/Sovrapposti';
import { Barra } from '../../ui/Titoli';
import { famiglieItaliane, Nome, nomeMostrato } from '../nomi-aperture';
import { aperturaDi, avvisoDi, cadenzaDi, caricaAperture, dataDi, indirizzoAnalisi, type Aperture, type Avviso } from './dati';

type Sorgente = 'chesscom' | 'lichess' | 'pgn';

interface Trovate {
  partite: PartitaTrovata[];
  altre: Cursore | null;
  nascoste: number;
  illeggibili: number;
  oltreLimite: number;
}

const A_VOLTA = 30;

// In memoria finché l'app è aperta: tornando dall'analisi la ricerca è ancora lì. Mai salvato.
const importatore = creaImportatore();
const sorgente = signal<Sorgente>('chesscom');
const scritto = signal<Partial<Record<Sorgente, string>>>({});
const trovate = signal<Partial<Record<Sorgente, Trovate>>>({});
const avvisi = signal<Partial<Record<Sorgente, Avviso>>>({});
let mostrateUltime = A_VOLTA;

export function dimenticaRicerche(): void {
  scritto.value = {};
  trovate.value = {};
  avvisi.value = {};
}

const metti = <T,>(s: typeof trovate | typeof avvisi | typeof scritto, k: Sorgente, v: T | undefined) => {
  s.value = { ...s.value, [k]: v } as never;
};

/** I secondi che mancano a `fino`, contati mentre passano. */
function useAttesa(fino: number | undefined): number {
  const resta = () => (fino ? Math.max(0, Math.ceil((fino - Date.now()) / 1000)) : 0);
  const [, ridisegna] = useState(0);
  useEffect(() => {
    if (!resta()) return;
    const id = window.setInterval(() => { ridisegna((n) => n + 1); if (!resta()) clearInterval(id); }, 500);
    return () => clearInterval(id);
  }, [fino]);
  return resta();
}

function Riga({ p, salvata, aperture, onScegli }: { p: PartitaTrovata; salvata: boolean; aperture: Aperture; onScegli: () => void }) {
  // Rigiocare una partita costa: solo per le righe disegnate, una volta.
  const a = useMemo(() => { try { return aperturaDi(p.mosse().moves, aperture.perChiave); } catch { return undefined; } }, [p, aperture]);
  const cadenza = cadenzaDi(p);
  const dentro = (
    <>
      <span class="partita-nomi" data-dato>{testo('partite.riga', { bianco: p.nomi.w ?? '?', nero: p.nomi.b ?? '?', risultato: p.result })}</span>
      {a && <span class="partita-apertura" data-dato><Nome n={nomeMostrato(a, famiglieItaliane(aperture.elenco))} /></span>}
      <span class="partita-coda">
        {p.playedAt && <span data-dato>{dataDi(p.playedAt)}</span>}
        {cadenza && <span data-dato>{cadenza}</span>}
        {p.troppoCorta && <span>{testo('partite.troppoCorta')}</span>}
        {salvata && <span>{testo('partite.giaSalvata')}</span>}
      </span>
    </>
  );
  return (
    <li class="partita">
      {p.troppoCorta && !salvata
        ? <div class="partita-apri partita-ferma">{dentro}</div>
        : <button type="button" class="partita-apri" onClick={onScegli}>{dentro}</button>}
    </li>
  );
}

/** `accanto`: sul PC sta a sinistra dell'elenco, senza la sua barra. `versione` cambia quando si toglie una partita. */
export function Importa({ accanto = false, versione = 0 }: { accanto?: boolean; versione?: number }) {
  const s = sorgente.value;
  const sito = s === 'pgn' ? null : s;
  const esito = trovate.value[s];
  const avviso = avvisi.value[s];
  const attesa = useAttesa(avviso?.fino);
  const [inCorso, setInCorso] = useState(false);
  const [salvate, setSalvate] = useState<ReadonlySet<string>>(new Set());
  const [aperture, setAperture] = useState<Aperture>({ elenco: [], perChiave: new Map() });
  const [mostrate, setMostrate] = useState(mostrateUltime);
  const [colorePer, setColorePer] = useState<PartitaTrovata | null>(null);
  const [annuncio, setAnnuncio] = useState('');
  const annulla = useRef<AbortController | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const vivo = useRef(true);
  const salvando = useRef(false);

  useEffect(() => {
    vivo.current = true;
    void caricaAperture().then((a) => { if (vivo.current) setAperture(a); });
    void (async () => {
      const storage = await apriStorage();
      const meta = await storage.meta.get();
      if (!vivo.current) return;
      // Il nome ricordato si scrive nel campo: la ricerca parte solo col tocco.
      scritto.value = { chesscom: meta.accounts?.chesscom, lichess: meta.accounts?.lichess, ...scritto.peek() };
    })().catch(() => { /* senza archivio si cerca lo stesso */ });
    return () => { vivo.current = false; annulla.current?.abort('lascia'); };
  }, []);

  useEffect(() => {
    void apriStorage()
      .then((s) => s.games.list())
      .then((partite) => { if (vivo.current) setSalvate(new Set(partite.filter((g) => !g.deleted).map((g) => g.id))); })
      .catch(() => { /* senza archivio si cerca lo stesso */ });
  }, [versione]);

  const cambiaMostrate = (n: number) => { mostrateUltime = n; setMostrate(n); };

  const mettiTrovate = (k: Sorgente, t: Trovate) => {
    metti(trovate, k, t);
    setAnnuncio(t.partite.length ? testo('partite.trovate', { n: t.partite.length }) : testo('partite.nessuna'));
  };

  /** Una ricerca (o la pagina dopo) su un sito. */
  const chiedi = async (k: 'chesscom' | 'lichess', cursore: Cursore | null) => {
    if (annulla.current) return;
    const c = (annulla.current = new AbortController());
    setInCorso(true);
    setAnnuncio('');
    metti(avvisi, k, undefined);
    const nome = (scritto.peek()[k] ?? '').trim();
    try {
      const p = cursore ? await importatore.altre(cursore, c.signal) : await importatore.cerca(k, nome, c.signal);
      const prima = cursore ? trovate.peek()[k] : undefined;
      const visti = new Set(prima?.partite.map((x) => x.id));
      if (!cursore) cambiaMostrate(A_VOLTA);
      mettiTrovate(k, {
        partite: [...(prima?.partite ?? []), ...p.partite.filter((x) => !visti.has(x.id))],
        altre: p.altre,
        nascoste: (prima?.nascoste ?? 0) + p.nascoste,
        illeggibili: (prima?.illeggibili ?? 0) + p.illeggibili,
        oltreLimite: 0,
      });
      // Il nome si ricorda (solo qui) quando il sito l'ha riconosciuto.
      if (!cursore) {
        void apriStorage()
          .then(async (st) => st.meta.update({ accounts: { ...(await st.meta.get()).accounts, [k]: nome } }))
          .catch(() => { /* non ricordato */ });
      }
    } catch (e) {
      // Uscendo dalla schermata o cambiando sorgente non resta un messaggio di ricerca interrotta.
      if (!(e instanceof ErroreImportazione && e.tipo === 'annullata' && c.signal.reason === 'lascia')) metti(avvisi, k, avvisoDi(e, k));
    } finally {
      if (annulla.current === c) {
        annulla.current = null;
        if (vivo.current) setInCorso(false);
      }
    }
  };

  const leggiTesto = async (t: string) => {
    metti(avvisi, 'pgn', undefined);
    metti(trovate, 'pgn', undefined);
    setAnnuncio('');
    try {
      const p = await importaPgn(t);
      cambiaMostrate(A_VOLTA);
      mettiTrovate('pgn', { partite: p.partite, altre: null, nascoste: p.nascoste, illeggibili: 0, oltreLimite: p.oltreLimite });
    } catch (e) {
      metti(avvisi, 'pgn', avvisoDi(e, null));
    }
  };

  const scegliFile = async (e: Event) => {
    const campo = e.currentTarget as HTMLInputElement;
    const f = campo.files?.[0];
    campo.value = '';
    if (!f) return;
    if (f.size > GAME_IMPORT.maxPgnBytes) {
      metti(trovate, 'pgn', undefined);
      metti(avvisi, 'pgn', avvisoDi(new ErroreImportazione('pgn-troppo-grande', ''), null));
      return;
    }
    try {
      const t = await f.text();
      metti(scritto, 'pgn', t);
      await leggiTesto(t);
    } catch {
      metti(avvisi, 'pgn', avvisoDi(new ErroreImportazione('pgn-illeggibile', ''), null));
    }
  };

  const salva = async (p: PartitaTrovata, colore: Color) => {
    if (salvando.current) return; // doppio tocco
    salvando.current = true;
    metti(avvisi, s, undefined);
    try {
      const g: ImportedGame = await salvaPartita(archivioPartite(await apriStorage()), p, colore);
      if (vivo.current) window.location.hash = indirizzoAnalisi(g.id);
    } catch (e) {
      metti(avvisi, s, e instanceof ErroreImportazione ? avvisoDi(e, sito) : { frase: testo('partite.nonSalvata'), pgn: false });
    } finally {
      salvando.current = false;
    }
  };

  const scegli = (p: PartitaTrovata) => {
    if (salvate.has(p.id)) window.location.hash = indirizzoAnalisi(p.id);
    else if (p.myColor) void salva(p, p.myColor);
    else setColorePer(p);
  };

  const cambia = (v: Sorgente) => {
    if (v === sorgente.peek()) return;
    annulla.current?.abort('lascia');
    annulla.current = null;
    setInCorso(false);
    setAnnuncio('');
    cambiaMostrate(A_VOLTA);
    sorgente.value = v;
  };

  const nomeSito = sito ? NOME_SITO[sito] : '';
  const invia = (e: Event) => {
    e.preventDefault();
    if (inCorso || attesa) return;
    if (sito) void chiedi(sito, null);
    else void leggiTesto(scritto.peek().pgn ?? '');
  };

  return (
    <div class="partite importa" {...(accanto ? { role: 'region', 'aria-label': testo('partite.importa') } : {})}>
      {!accanto && <Barra titolo={testo('partite.importa')} href="#/partite" onIndietro={(e) => tornaA(e, 'partite')} />}
      <Segmentato<Sorgente>
        etichetta={testo('partite.sorgente')} valore={s} onCambia={cambia}
        opzioni={[
          { valore: 'chesscom', etichetta: testo('partite.chesscom') },
          { valore: 'lichess', etichetta: testo('partite.lichess') },
          { valore: 'pgn', etichetta: testo('partite.pgn') },
        ]}
      />
      <form class="importa-modulo" onSubmit={invia} noValidate>
        {sito ? (
          <label class="campo" key={sito}>
            <span>{testo('partite.nome')}</span>
            <input
              type="text" value={scritto.value[sito] ?? ''} maxLength={60} enterKeyHint="search"
              autoComplete="off" autoCapitalize="none" autoCorrect="off" spellcheck={false}
              aria-describedby={avviso ? 'importa-avviso' : undefined}
              onInput={(e) => metti(scritto, sito, e.currentTarget.value)}
            />
          </label>
        ) : (
          <label class="campo" key="pgn">
            <span>{testo('partite.testoPgn')}</span>
            <textarea
              rows={6} value={scritto.value.pgn ?? ''} autoCapitalize="none" spellcheck={false}
              aria-describedby={avviso ? 'importa-avviso' : undefined}
              onInput={(e) => metti(scritto, 'pgn', e.currentTarget.value)}
            />
          </label>
        )}
        <div id="importa-avviso" class="importa-avvisi">
          {avviso && <p class="partite-avviso" role="alert">{avviso.frase}</p>}
          {attesa > 0 && <p class="importa-attesa">{testo('partite.attendi', { n: attesa })}</p>}
          {avviso?.pgn && sito && <Pulsante onClick={() => cambia('pgn')}>{testo('partite.pgn')}</Pulsante>}
        </div>
        <div class="importa-azioni">
          <Pulsante variante="primario" tipo="submit" disabilitato={attesa > 0} inCorso={inCorso}>{testo(sito ? 'partite.cerca' : 'partite.leggi')}</Pulsante>
          {!sito && (
            <>
              <Pulsante onClick={() => file.current?.click()}>{testo('partite.file')}</Pulsante>
              <input ref={file} class="solo-lettori" type="file" accept=".pgn,application/x-chess-pgn,text/plain" tabIndex={-1} aria-hidden="true" data-testid="file-pgn" onChange={(e) => { void scegliFile(e); }} />
            </>
          )}
          {inCorso && <Pulsante variante="testuale" onClick={() => annulla.current?.abort()}>{testo('partite.ferma')}</Pulsante>}
        </div>
      </form>
      {sito && <p class="importa-nota">{testo('partite.nota', { sito: nomeSito })}</p>}
      <Comprimibile titolo={testo('partite.privacy')} livello={2}>
        <p class="importa-nota">{sito ? testo('partite.privacySito', { sito: nomeSito }) : testo('partite.privacyPgn')}</p>
      </Comprimibile>
      <p class="solo-lettori" role="status">{inCorso ? testo('partite.cercando') : annuncio}</p>
      {inCorso && <StatoCaricamento etichetta={testo('partite.cercando')} />}
      {esito && (
        <section class="importa-trovate" aria-label={testo('partite.titolo')}>
          {!esito.partite.length && !esito.nascoste && !esito.illeggibili && <p>{testo('partite.nessuna')}</p>}
          {esito.nascoste > 0 && <p>{testo('partite.varianti', { n: esito.nascoste })}</p>}
          {esito.illeggibili > 0 && <p>{testo('partite.illeggibili', { n: esito.illeggibili })}</p>}
          {esito.oltreLimite > 0 && <p>{testo('partite.limite', { n: GAME_IMPORT.maxPgnGames })}</p>}
          <ul class="elenco-partite">
            {esito.partite.slice(0, mostrate).map((p) => (
              <Riga key={p.id} p={p} salvata={salvate.has(p.id)} aperture={aperture} onScegli={() => scegli(p)} />
            ))}
          </ul>
          {esito.partite.length > mostrate
            ? <Pulsante onClick={() => cambiaMostrate(mostrate + A_VOLTA)}>{testo('partite.mostra')}</Pulsante>
            : esito.altre && sito && <Pulsante inCorso={inCorso} disabilitato={attesa > 0} onClick={() => { void chiedi(sito, esito.altre); }}>{testo('partite.altre')}</Pulsante>}
        </section>
      )}
      <FoglioInferiore aperto={colorePer !== null} titolo={testo('partite.colore')} etichettaChiudi={testo('comune.chiudi')} onChiudi={() => setColorePer(null)}>
        <div class="importa-colori">
          {(['w', 'b'] as const).map((c) => {
            const nome = colorePer?.nomi[c];
            return (
              <Pulsante key={c} largo onClick={() => { const p = colorePer!; setColorePer(null); void salva(p, c); }}>
                {nome ? testo(c === 'w' ? 'partite.bianco' : 'partite.nero', { nome }) : testo(c === 'w' ? 'colore.bianco' : 'colore.nero')}
              </Pulsante>
            );
          })}
        </div>
      </FoglioInferiore>
    </div>
  );
}
