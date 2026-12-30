import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { avviaTema, impostaColori, impostaTema, temaCorrente } from './tema';

function sistema(scuro: boolean) {
  const ascoltatori = new Set<() => void>();
  window.matchMedia = ((q: string) => ({
    matches: q.includes('dark') ? scuro : false,
    media: q,
    addEventListener: (_: string, f: () => void) => ascoltatori.add(f),
    removeEventListener: (_: string, f: () => void) => ascoltatori.delete(f),
  })) as unknown as typeof window.matchMedia;
  return ascoltatori;
}
const barra = () => document.querySelector('meta[name="theme-color"]')!.getAttribute('content');

describe('tema', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#000000" media="(prefers-color-scheme: light)">';
    delete document.documentElement.dataset.tema;
  });
  afterEach(() => { impostaTema('automatico'); impostaColori('registro'); });

  it('impostaTema scrive data-tema e temaCorrente', () => {
    sistema(false);
    impostaTema('scuro');
    expect(document.documentElement.dataset.tema).toBe('scuro');
    expect(temaCorrente.value).toBe('scuro');
  });
  it('la barra del browser segue la raccolta di colori', () => {
    sistema(false);
    impostaTema('scuro');
    impostaColori('legno');
    expect(document.documentElement.dataset.colori).toBe('legno');
    expect(barra()).toBe('#1a130d');
  });
  it('il tema scuro forzato prevale sul sistema chiaro, e viceversa', () => {
    sistema(false);
    impostaTema('scuro');
    expect(barra()).toBe('#0e1929');
    sistema(true);
    impostaTema('chiaro');
    expect(barra()).toBe('#f3f6fa');
  });
  it('in automatico ogni meta tiene il suo media e il colore del suo tema', () => {
    document.head.innerHTML =
      '<meta name="theme-color" content="#000" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#000" media="(prefers-color-scheme: dark)">';
    const asc = sistema(false);
    const stop = avviaTema();
    const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
    expect(temaCorrente.value).toBe('automatico');
    expect(metas.map((m) => m.getAttribute('content'))).toEqual(['#f3f6fa', '#0e1929']);
    expect(metas.map((m) => m.getAttribute('media'))).toEqual(['(prefers-color-scheme: light)', '(prefers-color-scheme: dark)']);
    stop();
    expect(asc.size).toBe(0);
  });
  it('dopo un tema scelto, tornando ad automatico i media tornano', () => {
    sistema(false);
    impostaTema('scuro');
    expect(document.querySelector('meta[name="theme-color"]')!.hasAttribute('media')).toBe(false);
    impostaTema('automatico');
    expect(document.querySelector('meta[name="theme-color"]')!.getAttribute('media')).toBe('(prefers-color-scheme: light)');
  });
});
