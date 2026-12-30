// Ogni schermata che mostra un pannello delle spiegazioni deve dire quale colore si studia (nota sul «tu»).
import { describe, expect, it } from 'vitest';

const sorgenti = import.meta.glob<string>(['./*.tsx', './*/*.tsx'], { query: '?raw', import: 'default', eager: true });

describe('pannello delle spiegazioni nelle schermate', () => {
  it('riceve sempre il colore (`contestoColore`, o `colore` per `Spiega`)', () => {
    const usi = Object.entries(sorgenti)
      .filter(([file]) => !file.includes('.test.'))
      .flatMap(([file, testo]) => testo.split(/<(?:PannelloSpiegazioni|FoglioSpiegazione|Spiega)\b(?!>)/).slice(1).map((dopo) => ({ file, props: dopo.slice(0, dopo.indexOf('/>')) })));
    expect(usi.length).toBeGreaterThanOrEqual(6);
    expect(usi.filter((u) => !/(contestoColore| colore)=/.test(u.props)).map((u) => u.file)).toEqual([]);
  });
});
