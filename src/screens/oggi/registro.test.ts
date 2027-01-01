import { describe, expect, it } from 'vitest';
import { elencoMio, fontiDi, riquadriAttivi, RIQUADRI } from './registro';

const ids = (m: Parameters<typeof riquadriAttivi>[0], s?: Parameters<typeof riquadriAttivi>[1]) => riquadriAttivi(m, s).map((r) => r.id);

describe('registro dei riquadri', () => {
  it('«Pulita» ha settimana e programma e chiede solo piano e serie', () => {
    expect(ids('pulita')).toEqual(['settimana', 'programma']);
    expect([...fontiDi(riquadriAttivi('pulita'))].sort()).toEqual(['piano', 'serie']);
  });
  it('«Completa» è quella di DESIGN_V3 4.1', () => {
    expect(ids('completa')).toEqual(['settimana', 'programma', 'andamento', 'rivedere', 'linee', 'ricordate', 'gravi', 'record', 'sfida']);
  });
  it('id unici e ammessi come chiavi', () => {
    expect(new Set(RIQUADRI.map((r) => r.id)).size).toBe(RIQUADRI.length);
    for (const r of RIQUADRI) expect(r.id).toMatch(/^[a-z][a-z0-9-]{0,29}$/);
  });
  it('id sconosciuti: restano al loro posto e non si vedono', () => {
    const salvati = [{ id: 'sfida', on: true }, { id: 'futuro', on: true }, { id: 'programma', on: true }];
    expect(ids('mia', salvati)).toEqual(['sfida', 'programma']);
    expect(elencoMio('mia', salvati)[1]).toEqual({ id: 'futuro', on: true });
    expect(elencoMio('completa', salvati).at(-1)).toEqual({ id: 'futuro', on: true });
  });
  it('chi aveva acceso un riquadro rimandato non perde gli altri, e la scelta resta salvata', () => {
    const salvati = [{ id: 'linea', on: true }, { id: 'rivedere', on: true }, { id: 'errori', on: true }, { id: 'programma', on: true }];
    expect(ids('mia', salvati)).toEqual(['rivedere', 'programma']);
    expect(elencoMio('mia', salvati).filter((v) => v.id === 'linea' || v.id === 'errori')).toEqual([{ id: 'linea', on: true }, { id: 'errori', on: true }]);
  });
  it('doppioni: vale il primo; i nuovi in fondo, spenti; il programma non si spegne', () => {
    const elenco = elencoMio('mia', [{ id: 'record', on: false }, { id: 'programma', on: false }, { id: 'record', on: true }]);
    expect(elenco.filter((v) => v.id === 'record')).toEqual([{ id: 'record', on: false }]);
    expect(elenco[1]).toEqual({ id: 'programma', on: true });
    expect(elenco).toHaveLength(RIQUADRI.length);
    expect(elenco.slice(2).every((v) => !v.on)).toBe(true);
  });
  it('mai più di 40 voci, e i riquadri dell’app ci sono tutti', () => {
    const tante = Array.from({ length: 40 }, (_, i) => ({ id: `x${i}`, on: true }));
    for (const m of ['mia', 'pulita'] as const) {
      const elenco = elencoMio(m, tante);
      expect(elenco).toHaveLength(40);
      expect(RIQUADRI.every((r) => elenco.some((v) => v.id === r.id))).toBe(true);
    }
  });
  it('«mia» senza elenco salvato è come «Pulita»', () => {
    expect(ids('mia')).toEqual(ids('pulita'));
  });
});
