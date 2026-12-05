import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { DataValue } from "@/components/ui/DataValue";

const OVERALL = { status: "operational", since: "Nov 18, 2026" };

const SERVICES = [
  { name: "Dashboard API", status: "operational", latency: 42, uptime: 99.98 },
  {
    name: "Position indexer",
    status: "operational",
    latency: null,
    uptime: 99.95,
  },
  { name: "Hedge pricing", status: "operational", latency: 61, uptime: 99.97 },
  { name: "Rules engine", status: "operational", latency: null, uptime: 99.99 },
  {
    name: "Wallet connection",
    status: "operational",
    latency: null,
    uptime: 100,
  },
  { name: "WebSocket stream", status: "degraded", latency: 240, uptime: 99.71 },
];

const INCIDENTS = [
  {
    date: "Nov 20, 2026",
    title: "Elevated WebSocket latency",
    status: "Monitoring",
    body: "Some clients are seeing reconnect delays of up to 240ms on the live exposure stream. REST endpoints are unaffected. Root cause is under investigation; a fix is rolling out.",
  },
  {
    date: "Nov 14, 2026",
    title: "Hedge pricing latency during CPI",
    body: "Resolved in 11 minutes. Upstream RPC congestion during the CPI print briefly slowed hedge pricing. No executions were affected.",
    status: "Resolved",
  },
  {
    date: "Nov 02, 2026",
    title: "Scheduled maintenance — indexer",
    body: "Planned 20-minute maintenance window to upgrade the position indexer. Completed with no data loss.",
    status: "Completed",
  },
];

const statusColor: Record<string, string> = {
  operational: "text-long-500",
  degraded: "text-warn-500",
  outage: "text-short-500",
  resolved: "text-text-lo",
  completed: "text-text-lo",
  monitoring: "text-warn-500",
};

const statusDot: Record<string, string> = {
  operational: "bg-long-500",
  degraded: "bg-warn-500",
  outage: "bg-short-500",
};

export default function StatusPage() {
  return (
    <div data-theme="light" className="min-h-dvh bg-bg text-text-hi font-body">
      <header className="h-[var(--nav-h)] border-b border-border-hair">
        <div className="max-w-[var(--content-max)] mx-auto px-5 md:px-7 h-full flex items-center justify-between">
          <Link
            href="/"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60"
          >
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-6 text-sm text-text-mid">
            <Link
              href="/docs"
              className="hover:text-text-hi transition-colors duration-fast"
            >
              Docs
            </Link>
            <Link
              href="/help"
              className="hover:text-text-hi transition-colors duration-fast"
            >
              Help
            </Link>
            <Link href="/app" className="text-signal-600">
              Launch app
            </Link>
          </nav>
        </div>
      </header>

      <main className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-11">
        <div className="flex items-center gap-3 mb-3">
          <span
            className={`h-2 w-2 rounded-full ${statusDot[OVERALL.status]} animate-pulse`}
          />
          <h1 className="font-display text-3xl tracking-tight">
            {OVERALL.status === "operational"
              ? "All systems operational"
              : "Some systems degraded"}
          </h1>
        </div>
        <p className="text-md text-text-mid mb-11 max-w-[62ch]">
          Current health of the services that read positions, price hedges, and
          execute trades. Operational since {OVERALL.since}.
        </p>

        {/* Services */}
        <div className="rounded-lg border border-border-soft bg-surface overflow-hidden mb-11">
          <div className="px-5 py-3 border-b border-border-hair flex items-center justify-between text-2xs uppercase tracking-wide text-text-lo">
            <span>Service</span>
            <div className="flex items-center gap-8">
              <span>Latency</span>
              <span>30d uptime</span>
              <span className="w-16 text-right">Status</span>
            </div>
          </div>
          {SERVICES.map((s, i) => (
            <div
              key={s.name}
              className={`flex items-center justify-between gap-4 px-5 py-4 ${i > 0 ? "border-t border-border-hair" : ""}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`h-1.5 w-1.5 rounded-full shrink-0 ${statusDot[s.status]}`}
                />
                <span className="text-sm text-text-hi truncate">{s.name}</span>
              </div>
              <div className="flex items-center gap-8 text-xs shrink-0">
                <span className="font-data text-text-lo w-12 text-right">
                  {s.latency !== null ? `${s.latency}ms` : "—"}
                </span>
                <span className="font-data text-text-mid w-16 text-right">
                  {s.uptime.toFixed(2)}%
                </span>
                <span
                  className={`w-16 text-right capitalize ${statusColor[s.status]}`}
                >
                  {s.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Incident history */}
        <h2 className="font-display text-xl tracking-tight mb-5">
          Incident history
        </h2>
        <div className="space-y-4">
          {INCIDENTS.map((inc) => (
            <div
              key={inc.title}
              className="p-5 rounded-lg border border-border-soft bg-surface"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="text-2xs uppercase tracking-wide text-text-lo">
                  {inc.date}
                </div>
                <span
                  className={`text-2xs uppercase tracking-wide capitalize ${statusColor[inc.status.toLowerCase()]}`}
                >
                  {inc.status}
                </span>
              </div>
              <h3 className="font-display text-md mb-2">{inc.title}</h3>
              <p className="text-sm text-text-mid leading-relaxed">
                {inc.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-11 pt-6 border-t border-border-hair text-xs text-text-lo">
          Subscribe to updates at{" "}
          <a
            href="mailto:status@fonidara.com"
            className="text-signal-600 hover:text-signal-700"
          >
            status@fonidara.com
          </a>
          . Last checked a few seconds ago.
        </div>
      </main>
    </div>
  );
}
