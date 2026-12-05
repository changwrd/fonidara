import { cn } from "@/lib/cn";

export type EventKind = "cpi" | "fed" | "etf" | "election" | "custom";
export type EventProximity = "live" | "imminent" | "soon" | "scheduled";

const kindLabel: Record<EventKind, string> = {
  cpi: "CPI",
  fed: "Fed",
  etf: "ETF",
  election: "Election",
  custom: "Event",
};

const proximityStyle: Record<EventProximity, string> = {
  live: "border-short-500/50 bg-short-500/10 text-short-500",
  imminent: "border-warn-500/40 bg-warn-500/10 text-warn-500",
  soon: "border-border-strong bg-surface-2 text-text-mid",
  scheduled: "border-border-hair bg-surface text-text-lo",
};

export function EventChip({
  kind,
  proximity = "scheduled",
  countdown,
  className,
}: {
  kind: EventKind;
  proximity?: EventProximity;
  countdown?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 h-6 px-2 rounded-xs border font-data text-2xs uppercase tracking-wide",
        proximityStyle[proximity],
        className,
      )}
    >
      {proximity === "live" && (
        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
      )}
      <span>{kindLabel[kind]}</span>
      {countdown && (
        <span className="text-text-lo normal-case tracking-normal">
          · {countdown}
        </span>
      )}
    </span>
  );
}
