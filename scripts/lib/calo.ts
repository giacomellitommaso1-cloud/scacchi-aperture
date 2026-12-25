// Protezione dal calo (revisione di V1-025): una pubblicazione con meno contenuti di quella presente non scrive niente,
// a meno di `--accetta-calo`.
export function controllaCalo(cosa: string, pubblicate: number, nuove: number, accetta: boolean): void {
  if (nuove < pubblicate && !accetta) {
    throw new Error(`Pubblicazione rifiutata: ${nuove} ${cosa} contro ${pubblicate} pubblicate. I file restano come sono. Se il calo è voluto usa --accetta-calo.`);
  }
}
