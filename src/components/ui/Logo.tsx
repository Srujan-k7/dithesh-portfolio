/** Isometric cube mark, drawn as a wireframe. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <path
        d="M16 3.5 27 9.75v12.5L16 28.5 5 22.25V9.75Z"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M5 9.75 16 16l11-6.25M16 16v12.5"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
        strokeLinejoin="round"
        opacity="0.5"
      />
    </svg>
  );
}
