import { useEffect, useState } from 'preact/hooks';

/** Se la finestra risponde adesso alla media query; si aggiorna da sé. */
export function useMedia(query: string): boolean {
  const [si, setSi] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const aggiorna = () => setSi(mq.matches);
    aggiorna();
    mq.addEventListener('change', aggiorna);
    return () => mq.removeEventListener('change', aggiorna);
  }, []);
  return si;
}
