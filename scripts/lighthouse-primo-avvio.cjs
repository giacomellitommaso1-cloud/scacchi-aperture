// `puppeteerScript` di Lighthouse CI (lighthouserc.cjs). Senza questo ogni pagina misurata sarebbe la schermata di
// benvenuto: il primo avvio risulta fatto, tranne negli indirizzi con `?primo-avvio`, che la misurano apposta.
// Lighthouse tra una misura e l'altra svuota cache e service worker, non localStorage: il segno resta.
const CHIAVE = 'scacchi-aperture:primo-avvio'; // CHIAVE_PRIMO_AVVIO di src/app/primo-avvio.ts (controllato da un test)

module.exports = async (browser, { url }) => {
  const pagina = await browser.newPage();
  // Un file statico della stessa origine: l'app non parte e non lascia dati propri.
  await pagina.goto(new URL('favicon.svg', url.split(/[?#]/)[0]).href);
  await pagina.evaluate((chiave, nuovo) => {
    if (nuovo) localStorage.removeItem(chiave);
    else localStorage.setItem(chiave, '1');
  }, CHIAVE, new URL(url).searchParams.has('primo-avvio'));
  await pagina.close();
};
