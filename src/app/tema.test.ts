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
  it('in automatico segue il sistema e smette dopo la pulizia', () => {
    const asc = sistema(false);
    const stop = avviaTema();
    expect(temaCorrente.value).toBe('automatico');
    expect(barra()).toBe('#2F6B4F');
    sistema(true);
    asc.forEach((f) => f());
    expect(barra()).toBe('#14181F');
    stop();
    expect(asc.size).toBe(0);
  });
});
