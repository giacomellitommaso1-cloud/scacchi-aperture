// @vitest-environment happy-dom
import { render } from 'preact';
import { act } from 'preact/test-utils';
import { expect, it, vi } from 'vitest';
import { Finito } from './Finito';

it('«Fatto per oggi»: la zona status nasce vuota e si riempie dopo, così viene annunciata', async () => {
  vi.useFakeTimers();
  const c = document.createElement('div');
  await act(() => {
    render(<Finito resoconto={{ mosse: { giuste: 0, totale: 0 }, nuove: 0, puzzle: { risolti: 4, totale: 5 } }} settimana={null} saluto={null} onChiudi={() => undefined} />, c);
  });
  const stato = c.querySelector('[role="status"]')!;
  expect(stato.textContent).toBe('');
  await act(() => { vi.advanceTimersByTime(200); });
  expect(c.querySelector('[role="status"]')).toBe(stato);
  expect(stato.textContent).toBe('Fatto per oggi');
  render(null, c);
  vi.useRealTimers();
});
