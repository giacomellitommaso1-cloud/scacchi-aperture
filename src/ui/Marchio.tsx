/** Monogramma: casella verde con il contorno di un cavallo stilizzato (DESIGN 4.11). */
export function Marchio({ dimensione = 32 }: { dimensione?: number }) {
  return (
    <svg class="marchio" width={dimensione} height={dimensione} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path
        d="M9 24v-3.5l4.5-4.5-2-3.5 3-4.5h6.5l2.5 4.5V24z"
        fill="none"
        stroke="var(--colore-su-primario)"
        stroke-width="2"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      <circle cx="17" cy="11.5" r="1" fill="var(--colore-su-primario)" />
    </svg>
  );
}
