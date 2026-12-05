import { DataValue } from "./DataValue";
import { cn } from "@/lib/cn";

// components/ui/Stat.tsx
export function Stat({
  label,
  value,
  format,
  signed,
  tone,
  delta,
  size = "lg",
  className,
}: {
  label: string;
  value: number;
  format?: "usd" | "pct" | "num";
  signed?: boolean;
  tone?: "auto" | "neutral" | "long" | "short" | "warn";
  delta?: { value: number; format?: "usd" | "pct" };
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-2xs uppercase tracking-wide text-text-lo">
        {label}
      </span>
      <div className="flex items-baseline gap-2">
        <DataValue
          value={value}
          format={format}
          signed={signed}
          tone={tone}
          size={size}
        />
        {delta && (
          <DataValue
            value={delta.value}
            format={delta.format}
            signed
            size="sm"
            tone="auto"
          />
        )}
      </div>
    </div>
  );
}
