/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  /** `1` abilita le pagine di sviluppo (es. `?dev=scacchiera`) nella build. Usata solo dai test e2e. */
  readonly VITE_DEV_PAGES?: string;
}

/** I testi di Primi passi, per lingua (vite-primi-passi.ts). `null` se non sono approvati. */
declare module 'virtual:primi-passi/it' {
  const dati: import('./screens/primi-passi-testi').TestiPrimiPassi | null;
  export default dati;
}
declare module 'virtual:primi-passi/en' {
  const dati: import('./screens/primi-passi-testi').TestiPrimiPassi | null;
  export default dati;
}
