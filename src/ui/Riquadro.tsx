// Riquadro di Oggi (DESIGN_V3 3.4): etichetta in alto, un dato in basso. Va dentro `<GrigliaRiquadri>`.
import type { ComponentChildren } from 'preact';
import { testo } from '../testi';
import { Icona } from './Icona';
import { Miniatura } from './Miniatura';
import { CasellaGiorno, type StatoGiorno } from './Settimana';
import './hub.css';

export type DatoRiquadro =
  | { tipo: 'numero'; valore: string | number }
  | { tipo: 'grafico'; valore: string | number; punti: readonly number[]; nome: string }
  /** Al massimo 3 righe: barre in proporzione al valore più alto. */
  | { tipo: 'barre'; righe: readonly { nome: string; valore: number }[] }
  | { tipo: 'miniatura'; fen: string; orientamento: 'bianco' | 'nero'; nome: string }
  | { tipo: 'azione' }
  /** 35 giorni, 5 righe da 7. */
  | { tipo: 'calendario'; giorni: readonly StatoGiorno[] }
  | { tipo: 'carico' }
  /** Senza dati: una riga di 4 parole al massimo, o niente («—»). Mai zeri inventati. */
  | { tipo: 'senza'; frase?: string }
  | { tipo: 'guasto' };

const giorniFatti = (giorni: readonly StatoGiorno[]) => testo('riquadro.giorniNome', { n: giorni.filter((s) => s === 'vale').length });

function Dato({ dato }: { dato: DatoRiquadro }) {
  switch (dato.tipo) {
    case 'numero':
      return <span class="riquadro-numero">{dato.valore}</span>;
    case 'grafico': {
      const min = Math.min(...dato.punti);
      const scarto = Math.max(...dato.punti) - min || 1;
      const passo = 100 / Math.max(1, dato.punti.length - 1);
      return (
        <>
          {dato.punti.length > 1 && (
            <svg class="riquadro-grafico" viewBox="0 0 100 36" preserveAspectRatio="none" role="img" aria-label={dato.nome}>
              <polyline points={dato.punti.map((v, i) => `${(i * passo).toFixed(1)},${(34 - ((v - min) / scarto) * 32).toFixed(1)}`).join(' ')} />
            </svg>
          )}
          <span class="riquadro-numero">{dato.valore}</span>
        </>
      );
    }
    case 'barre': {
      const righe = dato.righe.slice(0, 3);
      const max = Math.max(1, ...righe.map((r) => r.valore));
      return (
        <span class="riquadro-barre">
          {righe.map((r) => (
            <span key={r.nome} class="riquadro-barra">
              <span>{r.nome}</span>
              <span class="riquadro-pista" aria-hidden="true"><i style={{ width: `${(r.valore / max) * 100}%` }} /></span>
              <b>{r.valore}</b>
            </span>
          ))}
        </span>
      );
    }
    case 'miniatura':
      return <span class="riquadro-miniatura"><Miniatura fen={dato.fen} orientamento={dato.orientamento} etichetta={dato.nome} /></span>;
    case 'azione':
      return <span class="riquadro-azione"><Icona nome="gioca" dimensione={34} /></span>;
    case 'calendario':
      return (
        <>
          <span class="riquadro-calendario" aria-hidden="true">
            {dato.giorni.map((s, i) => <CasellaGiorno key={i} stato={s} />)}
          </span>
          <span class="solo-lettori">{giorniFatti(dato.giorni)}</span>
        </>
      );
    case 'carico':
      return <span class="riquadro-attesa" role="img" aria-label={testo('stato.caricamento')} />;
    case 'senza':
      return dato.frase ? <span class="riquadro-frase">{dato.frase}</span> : <span class="riquadro-numero">{testo('riquadro.trattino')}</span>;
    case 'guasto':
      return <span class="riquadro-frase">{testo('riquadro.guasto')}</span>;
  }
}

interface Props {
  etichetta: string;
  dato: DatoRiquadro;
  /** Occupa due colonne. */
  largo?: boolean;
  href?: string;
  onClick?: () => void;
  /** Nome accessibile, se l'etichetta con il dato non basta (es. il solo pulsante «gioca»). */
  nome?: string;
}

export function Riquadro({ etichetta, dato, largo, href, onClick, nome }: Props) {
  const classe = `riquadro${largo ? ' riquadro-largo' : ''}`;
  const dentro = <><span class="riquadro-etichetta">{etichetta}</span><Dato dato={dato} /></>;
  if (href !== undefined) return <a class={classe} href={href} aria-label={nome} onClick={onClick}>{dentro}</a>;
  if (onClick) return <button type="button" class={classe} aria-label={nome} onClick={onClick}>{dentro}</button>;
  return <div class={classe} role="group" aria-label={nome ?? (dato.tipo === 'calendario' ? `${etichetta}: ${giorniFatti(dato.giorni)}` : etichetta)}>{dentro}</div>;
}

/** 2 colonne sul telefono, di più dove ci stanno; una sola con il testo molto ingrandito. */
export function GrigliaRiquadri({ children }: { children: ComponentChildren }) {
  return <div class="riquadri-contenitore"><div class="riquadri">{children}</div></div>;
}
