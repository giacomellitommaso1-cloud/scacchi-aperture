// Solo per le prove: più schede dello stesso browser, con `navigator.locks` condiviso.
export function browserFinto() {
  const presi = new Map<string, object>();
  return function scheda() {
    const io = {};
    const request = async (nome: string, a: unknown, b?: unknown): Promise<unknown> => {
      const f = (b ?? a) as (blocco: { name: string } | null) => unknown;
      if (presi.has(nome)) {
        if (b !== undefined && (a as LockOptions).ifAvailable) return f(null);
        throw new Error(`coda non simulata: ${nome}`);
      }
      presi.set(nome, io);
      try {
        return await f({ name: nome });
      } finally {
        if (presi.get(nome) === io) presi.delete(nome);
      }
    };
    return {
      locks: { request } as Pick<LockManager, 'request'>,
      /** La scheda muore: il browser libera i suoi blocchi. */
      chiudi(): void {
        for (const [nome, chi] of presi) if (chi === io) presi.delete(nome);
      },
    };
  };
}
