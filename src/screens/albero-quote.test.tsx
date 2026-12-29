// Le percentuali dell'Albero: su tutte le partite delle fasce che hanno la posizione, come in Esplora. L'albero unico tiene per
// ogni risposta il numero della fascia più bassa che la include: mostrato, confronterebbe giocatori diversi.
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { describe, expect, it, vi } from 'vitest';
import type { FileAlberoUnito, PositionBucketFile } from '../core/model/types';
import { partiteMossa } from '../core/repertoire';
import { statisticheDi } from '../core/statistiche-fasce';

const leggi = <T,>(f: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${f}`)).toString()) as T;
const posizioni = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<PositionBucketFile>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
vi.mock('../data', async (originale) => ({ ...(await originale<object>()), dati: () => ({ posizione: async (k: string) => posizioni.get(k) ?? null }) }));
const { Albero } = await import('./Albero');

const albero = leggi<FileAlberoUnito>('rep/w-italian-game.json.gz').tree;
const percento = (q: number): string => (q < 0.01 ? 'meno dell’1%' : `${Math.round(q * 100)}%`);

describe('percentuali dell’albero', () => {
  it('le risposte vicine vengono tutte dalle stesse partite', async () => {
    const radice = document.body.appendChild(document.createElement('div'));
    await act(() => render(<Albero albero={albero} scelto={undefined} aperture={[]} onCambia={async () => {}} />, radice));
    const righe = () => [...radice.querySelectorAll<HTMLElement>('[role="treeitem"]')].filter((x) => x.getAttribute('aria-label')!.includes(', avversario'));
    await vi.waitFor(() => expect(righe().every((x) => /, avversario, (\d+%|meno)/.test(x.getAttribute('aria-label')!))).toBe(true));
    let diverse = 0;
    expect(righe().length).toBeGreaterThan(1);
    for (const riga of righe()) {
      let n = 0;
      let padre = 0;
      for (const uci of riga.dataset['id']!.split(' ')) {
        padre = n;
        n = albero.nodes.findIndex((x) => x.parent === n && x.via === uci);
      }
      const somma = statisticheDi(posizioni.get(albero.nodes[padre]!.key), 'tutti')!;
      const attesa = percento(partiteMossa({ ...somma, src: somma.src.join(' ') }, albero.nodes[n]!.via!, false)! / somma.games);
      expect(riga.getAttribute('aria-label')).toContain(`avversario, ${attesa}`);
      if (attesa !== percento(albero.nodes[padre]!.opp!.find((m) => m.uci === albero.nodes[n]!.via)!.freq)) diverse++;
    }
    // La prova vale solo se almeno un numero è diverso da quello scritto nell'albero.
    expect(diverse).toBeGreaterThan(0);
    render(null, radice);
  });
});
