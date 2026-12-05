import { DataValue } from "@/components/ui/DataValue";

export function ExposureBars({
  before,
  after,
}: {
  before: number;
  after: number;
}) {
  const max = Math.max(Math.abs(before), Math.abs(after), 1);
  const beforePct = (Math.abs(before) / max) * 100;
  const afterPct = (Math.abs(after) / max) * 100;

  return (
    <div className="space-y-3">
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-2xs uppercase tracking-wide text-text-lo">
            Current
          </span>
          <DataValue value={before} format="usd" signed size="sm" />
        </div>
        <div className="h-2 rounded-full bg-surface-3 overflow-hidden">
          <div
            className={`h-full ${before < 0 ? "bg-short-500" : "bg-long-500"}`}
            style={{ width: `${beforePct}%` }}
          />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-2xs uppercase tracking-wide text-text-lo">
            After hedge
          </span>
          <DataValue value={after} format="usd" signed size="sm" />
        </div>
        <div className="h-2 rounded-full bg-surface-3 overflow-hidden">
          <div
            className={`h-full ${after < 0 ? "bg-short-500" : "bg-long-500"}`}
            style={{ width: `${afterPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
