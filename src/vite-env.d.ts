/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  /** `1` abilita le pagine di sviluppo (es. `?dev=scacchiera`) nella build. Usata solo dai test e2e. */
  readonly VITE_DEV_PAGES?: string;
}
