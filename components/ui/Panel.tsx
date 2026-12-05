import { cn } from "@/lib/cn";

interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section";
  inset?: boolean;
}

export function Panel({
  as: Tag = "div",
  className,
  inset,
  children,
  ...props
}: PanelProps) {
  return (
    <Tag
      className={cn(
        "bg-surface border border-border-hair rounded-lg shadow-1",
        inset ? "p-0" : "p-[var(--panel-pad)]",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function PanelHeader({
  title,
  meta,
  action,
  className,
}: {
  title: string;
  meta?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("flex items-start justify-between gap-4 mb-5", className)}
    >
      <div className="min-w-0">
        <h3 className="font-display text-md text-text-hi tracking-tight truncate">
          {title}
        </h3>
        {meta && <div className="mt-1 text-xs text-text-lo">{meta}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
