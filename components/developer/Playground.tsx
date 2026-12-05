"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const ENDPOINTS = [
  { id: "exposure", method: "GET", path: "/v1/exposure", body: null },
  { id: "events", method: "GET", path: "/v1/events", body: null },
  {
    id: "quote",
    method: "POST",
    path: "/v1/hedge/quote",
    body: `{\n  "eventId": "cpi",\n  "size": 12400,\n  "side": "long"\n}`,
  },
];

export function Playground() {
  const [endpointId, setEndpointId] = useState("exposure");
  const [body, setBody] = useState(ENDPOINTS[0].body ?? "");
  const [response, setResponse] = useState<string | null>(null);
  const [timing, setTiming] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const endpoint = ENDPOINTS.find((e) => e.id === endpointId)!;

  function pick(id: string) {
    const e = ENDPOINTS.find((x) => x.id === id)!;
    setEndpointId(id);
    setBody(e.body ?? "");
    setResponse(null);
    setTiming(null);
  }

  async function send() {
    setLoading(true);
    setResponse(null);
    const start = performance.now();
    await new Promise((r) => setTimeout(r, 600));
    const data =
      endpoint.id === "exposure"
        ? {
            wallet: "7xKq…3fPn",
            notional: 48250,
            atRisk: -12400,
            openHedges: 3,
            riskScore: 68,
            positions: [
              { venue: "Drift", market: "SOL-PERP", exposure: 18200 },
              { venue: "pm-AMM", market: "CPI > 3.2%", exposure: -12400 },
              { venue: "Drift", market: "ETH-PERP", exposure: 17600 },
            ],
          }
        : endpoint.id === "events"
          ? [
              {
                id: "e1",
                label: "US CPI print",
                when: "Today · 13:30 UTC",
                exposure: -12400,
              },
              {
                id: "e2",
                label: "FOMC decision",
                when: "Wed · 19:00 UTC",
                exposure: 4800,
              },
              {
                id: "e3",
                label: "Spot ETH ETF ruling",
                when: "Fri · 21:00 UTC",
                exposure: -3200,
              },
            ]
          : {
              id: "q_cpi_12400",
              venue: "pm-AMM",
              market: "CPI > 3.2%",
              side: "long",
              size: 12400,
              cost: 38,
              maxLoss: 421.6,
              payout: 11408,
              expiresAt: new Date(Date.now() + 30_000).toISOString(),
            };
    setTiming(Math.round(performance.now() - start));
    setResponse(JSON.stringify(data, null, 2));
    setLoading(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div>
        <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
          Endpoint
        </div>
        <div className="space-y-1.5 mb-4">
          {ENDPOINTS.map((e) => (
            <button
              key={e.id}
              onClick={() => pick(e.id)}
              className={`w-full flex items-center gap-3 h-9 px-3 rounded-md border text-left transition-colors duration-fast ${
                endpointId === e.id
                  ? "border-signal-500/60 bg-signal-500/5"
                  : "border-border-hair hover:bg-surface-2"
              }`}
            >
              <span
                className={`text-2xs font-data font-semibold ${e.method === "GET" ? "text-long-500" : "text-warn-500"}`}
              >
                {e.method}
              </span>
              <span className="text-sm font-data text-text-mid">{e.path}</span>
            </button>
          ))}
        </div>

        {endpoint.body && (
          <>
            <div className="text-2xs uppercase tracking-wide text-text-lo mb-2">
              Request body
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={6}
              className="w-full p-3 rounded-md bg-surface-2 border border-border-soft text-xs font-data text-text-hi focus:outline-none focus:ring-2 focus:ring-signal-500/60 mb-4"
            />
          </>
        )}

        <Button onClick={send} loading={loading} size="md" className="w-full">
          Send request
        </Button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="text-2xs uppercase tracking-wide text-text-lo">
            Response
          </div>
          {timing !== null && (
            <span className="text-2xs font-data text-text-lo">{timing}ms</span>
          )}
        </div>
        <pre className="text-xs font-data text-text-mid bg-surface-2 border border-border-hair rounded-md p-4 overflow-x-auto min-h-[280px]">
          {response ?? "// Response appears here"}
        </pre>
      </div>
    </div>
  );
}
