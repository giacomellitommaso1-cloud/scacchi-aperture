// Riordino dei riquadri (DESIGN_V3 4.4): «su» e «giù» per ogni riquadro acceso, annuncio del nuovo posto e «Ripristina».
// Il trascinamento era facoltativo e non c'è.
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { tornaA } from '../../app/router';
import { testo } from '../../testi';
import { Pulsante, PulsanteIcona } from '../../ui/Componenti';
import { Barra } from '../../ui/Titoli';
import { elencoMio, RIQUADRI } from '../oggi/registro';
import type { PropsPagina } from './tipi';
import { NonSalvato } from './Voci';

const NOTI = new Map(RIQUADRI.map((r) => [r.id, r]));

export function Ordina({ i, salva, fallito }: PropsPagina) {
  const voci = elencoMio(i.modello, i.riquadri ?? undefined);
  // Si vedono i riquadri accesi; quelli spenti e quelli che questa versione non conosce restano dove sono.
  const visibili = voci.filter((v) => v.on && NOTI.has(v.id));
  const [annuncio, setAnnuncio] = useState('');
  const mosso = useRef<string | undefined>(undefined);
  const lista = useRef<HTMLOListElement>(null);
  // La riga spostata può perdere il fuoco nello spostamento: torna sul pulsante premuto.
  useLayoutEffect(() => {
    if (mosso.current) lista.current?.querySelector<HTMLElement>(mosso.current)?.focus();
    mosso.current = undefined;
  });

  const sposta = (n: number, verso: -1 | 1) => {
    const altro = visibili[n + verso];
    const questo = visibili[n]!;
    if (!altro) return;
    const nuove = voci.map((v) => (v.id === questo.id ? altro : v.id === altro.id ? questo : v));
    mosso.current = `[data-id="${questo.id}"] .${verso < 0 ? 'pers-su' : 'pers-giu'}`;
    setAnnuncio(testo('ordine.posto', { nome: testo(NOTI.get(questo.id)!.titolo), n: n + verso + 1, totale: visibili.length }));
    salva({ modello: 'mia', riquadri: nuove });
  };

  const ripristina = () => {
    // Torna «Pulita». Restano solo le voci che questa versione non conosce (le ha messe una più nuova).
    const ignote = (i.riquadri ?? []).some((v) => !NOTI.has(v.id));
    setAnnuncio(`${testo('pers.ripristina')}: ${testo('pers.pulita')}`);
    salva({ modello: 'pulita', riquadri: ignote ? elencoMio('pulita', i.riquadri!) : null });
  };

  return (
    <div class="pers-pagina">
      <Barra titolo={testo('ordine.titolo')} href="#/personalizza" onIndietro={(e) => tornaA(e, 'personalizza')} />
      <NonSalvato fallito={fallito} />
      <ol class="pers-ordine" ref={lista}>
        {visibili.map((v, n) => {
          const nome = testo(NOTI.get(v.id)!.titolo);
          return (
            <li key={v.id} data-id={v.id}>
              <span class="pers-ordine-nome">{nome}</span>
              <PulsanteIcona class="pers-su" icona="sposta_su" etichetta={testo('ordine.su', { nome })} disabilitato={n === 0} onClick={() => sposta(n, -1)} />
              <PulsanteIcona class="pers-giu" icona="sposta_giu" etichetta={testo('ordine.giu', { nome })} disabilitato={n === visibili.length - 1} onClick={() => sposta(n, 1)} />
            </li>
          );
        })}
      </ol>
      <p class="solo-lettori" role="status">{annuncio}</p>
      <div class="pers-fondo">
        <Pulsante variante="testuale" class="pers-pieno" onClick={ripristina}>{testo('pers.ripristina')}</Pulsante>
        <Pulsante variante="primario" class="pers-pieno" href="#/personalizza" onClick={(e) => tornaA(e, 'personalizza')}>{testo('comune.fatto')}</Pulsante>
      </div>
    </div>
  );
}
