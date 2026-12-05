import { cn } from "@/lib/cn";

interface DataValueProps {
  value: number | string;
  format?: "usd" | "pct" | "num" | "odds";
  signed?: boolean;
  tone?: "auto" | "neutral" | "long" | "short" | "warn";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "text-sm",
  md: "text-md",
  lg: "text-xl",
  xl: "text-2xl",
};

export function DataValue({
  value,
  format = "num",
  signed,
  tone = "auto",
  size = "md",
  className,
}: DataValueProps) {
  const n = typeof value === "number" ? value : Number(value);
  const formatted = formatValue(n, format);
  const resolvedTone =
    tone === "auto" && signed && Number.isFinite(n)
      ? n > 0
        ? "long"
        : n < 0
          ? "short"
          : "neutral"
      : tone;

  const toneClass =
    resolvedTone === "long"
      ? "text-long-500"
      : resolvedTone === "short"
        ? "text-short-500"
        : resolvedTone === "warn"
          ? "text-warn-500"
          : "text-text-hi";

  return (
    <span
      className={cn(
        "font-data tabular-nums tracking-tight",
        sizeMap[size],
        toneClass,
        className,
      )}
      aria-label={formatted}
    >
      {formatted}
    </span>
  );
}

function formatValue(n: number, format: DataValueProps["format"]) {
  if (!Number.isFinite(n)) return "—";
  switch (format) {
    case "usd":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
        signDisplay: "auto",
      }).format(n);
    case "pct":
      return new Intl.NumberFormat("en-US", {
        style: "percent",
        maximumFractionDigits: 1,
        signDisplay: "auto",
      }).format(n / 100);
    case "odds":
      return new Intl.NumberFormat("en-US", {
        style: "percent",
        maximumFractionDigits: 0,
      }).format(n / 100);
    default:
      return new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2,
        signDisplay: "auto",
      }).format(n);
  }
}
