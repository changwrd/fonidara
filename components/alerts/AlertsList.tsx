"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { DataValue } from "@/components/ui/DataValue";
import { EmptyState } from "@/components/ui/EmptyState";

export type AlertKind = "event" | "rule" | "fill" | "system";
export type Severity = "high" | "medium" | "low";

export interface Alert {
  id: string;
  kind: AlertKind;
  severity: Severity;
  title: string;
  body: string;
  detail: string;
  value: number | null;
  href: string | null;
  hrefLabel: string | null;
  when: string;
  read: boolean;
}

type Filter = "all" | "unread" | AlertKind;

const severityDot: Record<Severity, string> = {
  high: "bg-short-500",
  medium: "bg-warn-500",
  low: "bg-info-500",
};

const kindLabel: Record<AlertKind, string> = {
  event: "Event risk",
  rule: "Rule",
  fill: "Fill",
  system: "System",
};

export function AlertsList({ initial }: { initial: Alert[] }) {
  const [alerts, setAlerts] = useState(initial);
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const unread = alerts.filter((a) => !a.read).length;

  const shown = useMemo(() => {
    let out = alerts.slice();
    if (filter === "unread") out = out.filter((a) => !a.read);
    else if (filter !== "all") out = out.filter((a) => a.kind === filter);
    return out;
  }, [alerts, filter]);

  function markAllRead() {
    setAlerts((as) => as.map((a) => ({ ...a, read: true })));
  }

  function markRead(id: string) {
    setAlerts((as) => as.map((a) => (a.id === id ? { ...a, read: true } : a)));
  }

  return (
    <div>
      <div className="px-[var(--panel-pad)] pb-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-1.5">
          {(["all", "unread", "event", "rule", "fill"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                filter === f
                  ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                  : "border-border-hair text-text-lo hover:text-text-hi"
              }`}
            >
              {f === "all"
                ? "All"
                : f === "unread"
                  ? `Unread${unread ? ` (${unread})` : ""}`
                  : f === "event"
                    ? "Event risk"
                    : f === "rule"
                      ? "Rules"
                      : "Fills"}
            </button>
          ))}
        </div>
        <button
          onClick={markAllRead}
          disabled={unread === 0}
          className="text-2xs text-signal-600 hover:text-signal-700 disabled:text-text-lo disabled:cursor-default transition-colors duration-fast"
        >
          Mark all read
        </button>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title={filter === "unread" ? "You're caught up" : "Nothing here"}
          body={
            filter === "unread"
              ? "No unread alerts. Fonidara will surface the next one when it matters."
              : "No alerts match this filter."
          }
        />
      ) : (
        <div className="divide-y divide-[var(--border-hair)]">
          {shown.map((a) => {
            const open = expanded === a.id;
            return (
              <div
                key={a.id}
                className={a.read ? "bg-transparent" : "bg-surface-2/40"}
              >
                <button
                  onClick={() => {
                    setExpanded(open ? null : a.id);
                    if (!a.read) markRead(a.id);
                  }}
                  className="w-full text-left flex items-start gap-3 px-[var(--panel-pad)] py-3.5 hover:bg-surface-2/60 transition-colors duration-fast"
                >
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${severityDot[a.severity]}`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-text-hi truncate">
                        {a.title}
                      </span>
                      {!a.read && (
                        <span className="h-1 w-1 rounded-full bg-signal-500 shrink-0" />
                      )}
                    </div>
                    <div className="text-2xs text-text-lo mt-0.5">{a.body}</div>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-1">
                    <span className="text-2xs uppercase tracking-wide text-text-lo">
                      {kindLabel[a.kind]}
                    </span>
                    <span className="text-2xs text-text-lo">{a.when}</span>
                  </div>
                </button>
                {open && (
                  <div className="px-[var(--panel-pad)] pb-4 pl-[calc(var(--panel-pad)+18px)]">
                    <p className="text-sm text-text-mid mb-3">{a.detail}</p>
                    {a.value !== null && (
                      <div className="flex items-center gap-2 text-2xs text-text-lo mb-3">
                        <span className="uppercase tracking-wide">
                          Exposure at trigger
                        </span>
                        <DataValue
                          value={a.value}
                          format="usd"
                          signed
                          size="sm"
                        />
                      </div>
                    )}
                    {a.href && a.hrefLabel && (
                      <ButtonLink href={a.href} variant="secondary" size="sm">
                        {a.hrefLabel}
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
