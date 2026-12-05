"use client";

import { useState } from "react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { Stat } from "@/components/ui/Stat";
import { Playground } from "@/components/developer/Playground";
import { KeysTable } from "@/components/developer/KeysTable";

const ENDPOINTS = [
  {
    method: "GET",
    path: "/v1/exposure",
    desc: "Aggregated positions, net exposure, and risk score for a wallet.",
  },
  {
    method: "GET",
    path: "/v1/events",
    desc: "Upcoming events with the wallet's exposure to each.",
  },
  {
    method: "POST",
    path: "/v1/hedge/quote",
    desc: "Price an offsetting position. Returns cost, max loss, payout.",
  },
  {
    method: "WS",
    path: "/v1/stream",
    desc: "Live exposure and quote updates over WebSocket.",
  },
];

const SNIPPETS: Record<string, string> = {
  curl: `curl https://api.fonidara.com/v1/exposure \\
  -H "Authorization: Bearer fnd_live_..."`,
  typescript: `import { Fonidara } from "@fonidara/sdk";

const fd = new Fonidara({ apiKey: process.env.FONIDARA_KEY! });
const exposure = await fd.exposure.get({ wallet });`,
  python: `from fonidara import Fonidara

fd = Fonidara(api_key=os.environ["FONIDARA_KEY"])
exposure = fd.exposure.get(wallet=wallet)`,
};

export default function DeveloperPage() {
  const [lang, setLang] = useState<keyof typeof SNIPPETS>("curl");

  return (
    <div className="space-y-5">
      <Panel>
        <PanelHeader
          title="Developer"
          meta="The same exposure data that powers the dashboard, available to wallets, bots, and platforms."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <Stat label="Requests today" value={1240} />
          <Stat label="Rate limit" value={600} />
          <Stat label="Error rate" value={0.2} format="pct" />
          <Stat label="Median latency" value={42} />
        </div>
      </Panel>

      <Panel>
        <PanelHeader
          title="API keys"
          meta="Keys are hashed at rest, scoped, and rotatable."
        />
        <KeysTable />
      </Panel>

      <Panel>
        <PanelHeader
          title="Playground"
          meta="Send a real request against the sandbox and inspect the response."
        />
        <Playground />
      </Panel>

      <Panel>
        <PanelHeader title="Quickstart" meta="Copy a snippet and go." />
        <div className="flex items-center gap-1.5 mb-3">
          {(["curl", "typescript", "python"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`h-7 px-2.5 rounded-sm text-2xs uppercase tracking-wide border transition-colors duration-fast ${
                lang === l
                  ? "border-signal-500/60 bg-signal-500/10 text-signal-600"
                  : "border-border-hair text-text-lo hover:text-text-hi"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="relative">
          <pre className="text-xs font-data text-text-mid bg-surface-2 border border-border-hair rounded-md p-4 overflow-x-auto">
            {SNIPPETS[lang]}
          </pre>
          <button
            onClick={() => navigator.clipboard?.writeText(SNIPPETS[lang])}
            className="absolute top-2.5 right-2.5 text-2xs text-text-lo hover:text-text-hi bg-surface-2 rounded px-1.5 py-0.5"
          >
            Copy
          </button>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title="Endpoints" meta="The core surface." />
        <div className="divide-y divide-[var(--border-hair)]">
          {ENDPOINTS.map((e) => (
            <div key={e.path} className="flex items-start gap-3 py-3">
              <span
                className={`text-2xs font-data font-semibold w-8 shrink-0 mt-0.5 ${e.method === "GET" ? "text-long-500" : e.method === "POST" ? "text-warn-500" : "text-info-500"}`}
              >
                {e.method}
              </span>
              <div className="min-w-0 flex-1">
                <code className="text-sm font-data text-text-hi">{e.path}</code>
                <p className="text-2xs text-text-lo mt-0.5">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <PanelHeader
          title="Why integrate"
          meta="What partners build with Fonidara."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              t: "Wallets",
              d: "Surface event risk and one-click hedging inside the wallet, without building an indexer or a pricing engine.",
            },
            {
              t: "Trading bots",
              d: "Read aggregated exposure and price hedges programmatically, with the same enforcement the app uses.",
            },
            {
              t: "DAOs and treasuries",
              d: "Monitor collective exposure and require approval-gated hedges before major events.",
            },
          ].map((c) => (
            <div key={c.t}>
              <h3 className="font-display text-md text-text-hi mb-1.5">
                {c.t}
              </h3>
              <p className="text-sm text-text-mid">{c.d}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
