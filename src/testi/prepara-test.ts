// Caricato prima di ogni file di test (vitest.config.ts): i componenti hanno i testi italiani, come nell'app.
import { caricaLingua } from '.';

await caricaLingua('it');
