import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { avviaTema, impostaTema, temaCorrente } from './tema';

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
  afterEach(() => impostaTema('automatico'));

  it('impostaTema scrive data-tema e temaCorrente', () => {
    sistema(false);
    impostaTema('scuro');
    expect(document.documentElement.dataset.tema).toBe('scuro');
    expect(temaCorrente.value).toBe('scuro');
  });
  it('il tema scuro forzato prevale sul sistema chiaro, e viceversa', () => {
    sistema(false);
    impostaTema('scuro');
    expect(barra()).toBe('#14181F');
    sistema(true);
    impostaTema('chiaro');
    expect(barra()).toBe('#2F6B4F');
  });
  it('in automatico ogni meta tiene il suo media e il colore del suo tema', () => {
    document.head.innerHTML =
      '<meta name="theme-color" content="#000" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#000" media="(prefers-color-scheme: dark)">';
    const asc = sistema(false);
    const stop = avviaTema();
    const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
    expect(temaCorrente.value).toBe('automatico');
    expect(metas.map((m) => m.getAttribute('content'))).toEqual(['#2F6B4F', '#14181F']);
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
