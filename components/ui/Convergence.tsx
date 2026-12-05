export function Convergence({
  className,
  size = 160,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size / 2}
      viewBox="0 0 160 80"
      fill="none"
      className={className}
      aria-hidden
    >
      <path d="M0 12 L80 68" stroke="var(--border-strong)" strokeWidth="1" />
      <path d="M160 12 L80 68" stroke="var(--border-strong)" strokeWidth="1" />
      {/* Changed from gold to brand-500 */}
      <circle cx="80" cy="68" r="3" fill="var(--brand-500)" />
      <circle
        cx="80"
        cy="68"
        r="8"
        stroke="var(--brand-500)"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
    </svg>
  );
}
