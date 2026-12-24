// `apriStorage` (V1-041): un'apertura fallita non resta in memoria, così «Riprova» ci riprova davvero.
import { describe, expect, it, vi } from 'vitest';

const openStorage = vi.fn();
vi.mock('../storage', () => ({ openStorage }));
vi.mock('../engine', () => ({ creaGestoreMotoreCompleto: vi.fn(), creaMotoreAutomatico: vi.fn() }));

describe('apriStorage', () => {
  it('dopo un fallimento ritenta; riuscita, non riapre più', async () => {
    const archivio = { nome: 'finto' };
    openStorage.mockRejectedValueOnce(new Error('occupato')).mockResolvedValue(archivio);
    const { apriStorage } = await import('./motore-completo');
    await expect(apriStorage()).rejects.toThrow('occupato');
    await expect(apriStorage()).resolves.toBe(archivio);
    await expect(apriStorage()).resolves.toBe(archivio);
    expect(openStorage).toHaveBeenCalledTimes(2);
  });
});
