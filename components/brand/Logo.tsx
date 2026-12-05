import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="Fonidara"
    >
      {/* The Convergence Mark */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 160 80"
        fill="none"
        aria-hidden
        className="shrink-0 -ml-1"
      >
        <path
          d="M0 12 L80 68"
          stroke="var(--text-hi)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M160 12 L80 68"
          stroke="var(--text-hi)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="80" cy="68" r="14" fill="#e11d48" />
      </svg>

      {/* The Wordmark */}
      <span className="font-display text-lg tracking-[-0.03em] text-text-hi font-semibold">
        Fonidara
      </span>
    </span>
  );
}
