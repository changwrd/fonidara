import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";

const SECTIONS = [
  { id: "getting-started", label: "Getting started" },
  { id: "concepts", label: "Concepts" },
  { id: "api", label: "API reference" },
  { id: "sdk", label: "SDK" },
  { id: "webhooks", label: "Webhooks" },
  { id: "errors", label: "Errors" },
];

export default function DocsPage() {
  return (
    <div data-theme="light" className="min-h-dvh bg-bg text-text-hi font-body">
      <header className="h-[var(--nav-h)] border-b border-border-hair sticky top-0 bg-bg/85 backdrop-blur z-nav">
        <div className="max-w-[var(--content-max)] mx-auto px-5 md:px-7 h-full flex items-center justify-between">
          <Link
            href="/"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-500/60"
          >
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-6 text-sm text-text-mid">
            <Link href="/docs" className="text-text-hi">
              Docs
            </Link>
            <Link
              href="/help"
              className="hover:text-text-hi transition-colors duration-fast"
            >
              Help
            </Link>
            <Link
              href="/status"
              className="hover:text-text-hi transition-colors duration-fast"
            >
              Status
            </Link>
            <Link href="/app" className="text-signal-600">
              Launch app
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-[var(--content-max)] mx-auto px-5 md:px-7 py-11 grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-11">
        <aside className="hidden lg:block">
          <nav className="sticky top-[calc(var(--nav-h)+24px)] space-y-1">
            <div className="text-2xs uppercase tracking-wide text-text-lo mb-3">
              On this page
            </div>
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="block h-8 leading-8 px-3 rounded-md text-sm text-text-mid hover:text-text-hi hover:bg-surface-2 transition-colors duration-fast"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="max-w-[76ch]">
          <h1 className="font-display text-3xl tracking-tight mb-3">
            Documentation
          </h1>
          <p className="text-md text-text-mid mb-11">
            Everything you need to read exposure, price a hedge, and integrate
            Fonidara into a wallet, bot, or treasury.
          </p>

          {/* ---------------- Getting started ---------------- */}
          <Section id="getting-started" title="Getting started">
            <p>
              Fonidara exposes the same aggregated exposure data that powers the
              dashboard. You connect a wallet, link venues, and the API returns
              normalized positions, net exposure, and a risk score — ready to
              price a hedge against.
            </p>

            <ol className="mt-5 space-y-3 text-sm text-text-mid list-decimal pl-5">
              <li>
                Create an API key in the{" "}
                <Link
                  href="/app/developer"
                  className="text-signal-600 hover:text-signal-700"
                >
                  developer portal
                </Link>
                . Keys are shown once and are scoped.
              </li>
              <li>
                Fetch your aggregated exposure with{" "}
                <Code>GET /v1/exposure</Code>.
              </li>
              <li>
                Price an offsetting position with{" "}
                <Code>POST /v1/hedge/quote</Code>.
              </li>
              <li>
                Execute through your own wallet, or build the transaction
                Fonidara returns and sign it client-side.
              </li>
            </ol>

            <CodeBlock lang="curl">{`curl https://api.fonidara.com/v1/exposure \\
  -H "Authorization: Bearer fnd_live_..."`}</CodeBlock>
          </Section>

          {/* ---------------- Concepts ---------------- */}
          <Section id="concepts" title="Concepts">
            <Concept title="Exposure">
              Exposure is the signed notional value of a position as it relates
              to a specific event. A $18,200 SOL long and a $12,400 CPI position
              net to a combined exposure of −$12,400 to the CPI print. Fonidara
              reports exposure per asset and per event; the event view is what
              the hedge engine prices against.
            </Concept>
            <Concept title="Hedge quote">
              A hedge quote is a priced offsetting position: a cost, a maximum
              loss, and a payout if the event resolves in your favor. Quotes are
              valid for 30 seconds and re-price as the underlying odds or marks
              move.
            </Concept>
            <Concept title="Risk score">
              A composite 0–100 figure combining concentration, leverage, and
              event proximity. It is not a prediction; it is a relative measure
              of how much an upcoming event could move your book.
            </Concept>
            <Concept title="Rules">
              A rule is a pre-committed action — hedge, reduce leverage, or
              alert — that fires when a condition is met. Conditions are event
              proximity, odds threshold, or exposure threshold. Every rule
              supports a dry run before it is armed.
            </Concept>
          </Section>

          {/* ---------------- API ---------------- */}
          <Section id="api" title="API reference">
            <p className="mb-6">
              The REST API is versioned under <Code>/v1</Code>. All requests
              require a bearer token. Responses are JSON; errors use a
              consistent shape (see{" "}
              <a
                href="#errors"
                className="text-signal-600 hover:text-signal-700"
              >
                Errors
              </a>
              ).
            </p>

            <Endpoint
              method="GET"
              path="/v1/exposure"
              desc="Aggregated positions, net exposure, and risk score for the authenticated wallet."
              response={`{
  "notional": 48250,
  "atRisk": -12400,
  "openHedges": 3,
  "riskScore": 68,
  "positions": [
    { "venue": "Drift", "market": "SOL-PERP", "exposure": 18200 }
  ]
}`}
            />

            <Endpoint
              method="GET"
              path="/v1/events"
              desc="Upcoming events with the wallet's exposure to each."
              response={`[
  {
    "id": "e1",
    "label": "US CPI print",
    "when": "2026-11-21T13:30:00Z",
    "exposure": -12400
  }
]`}
            />

            <Endpoint
              method="POST"
              path="/v1/hedge/quote"
              desc="Price an offsetting position. Returns cost, max loss, payout, and an expiry."
              request={`{
  "eventId": "cpi",
  "size": 12400,
  "side": "long"
}`}
              response={`{
  "id": "q_cpi_12400",
  "venue": "pm-AMM",
  "cost": 38,
  "maxLoss": 421.6,
  "payout": 11408,
  "expiresAt": "2026-11-21T13:28:30Z"
}`}
            />

            <Endpoint
              method="WS"
              path="/v1/stream"
              desc="Live exposure and quote updates over a WebSocket. Auth is via the same bearer token, passed as a query parameter for browser clients."
              response={`{ "type": "exposure", "atRisk": -12400, "ts": 1763727600000 }`}
            />
          </Section>

          {/* ---------------- SDK ---------------- */}
          <Section id="sdk" title="SDK">
            <p className="mb-5">
              The TypeScript SDK wraps the REST and WebSocket surfaces with
              typed responses. A Python SDK is available for bots and backend
              integrations.
            </p>
            <CodeBlock lang="bash">{`npm install @fonidara/sdk`}</CodeBlock>
            <CodeBlock lang="typescript">{`import { Fonidara } from "@fonidara/sdk";

const fd = new Fonidara({ apiKey: process.env.FONIDARA_KEY! });

const exposure = await fd.exposure.get();
const quote = await fd.hedge.quote({ eventId: "cpi", size: 12400, side: "long" });

// Live updates
fd.stream.on("exposure", (e) => console.log(e.atRisk));`}</CodeBlock>
            <CodeBlock lang="python">{`from fonidara import Fonidara

fd = Fonidara(api_key=os.environ["FONIDARA_KEY"])
exposure = fd.exposure.get()
quote = fd.hedge.quote(event_id="cpi", size=12400, side="long")`}</CodeBlock>
          </Section>

          {/* ---------------- Webhooks ---------------- */}
          <Section id="webhooks" title="Webhooks">
            <p className="mb-5">
              Configure a webhook in{" "}
              <Link
                href="/app/settings"
                className="text-signal-600 hover:text-signal-700"
              >
                Settings → Notifications
              </Link>{" "}
              to receive alert payloads. Delivery is signed with HMAC-SHA256
              over the raw body using your signing secret.
            </p>
            <CodeBlock lang="typescript">{`// Verify a webhook delivery
import crypto from "node:crypto";

const expected = crypto
  .createHmac("sha256", process.env.FONIDARA_WEBHOOK_SECRET!)
  .update(rawBody)
  .digest("hex");

if (expected !== req.headers["x-fonidara-signature"]) {
  return res.status(401).end();
}`}</CodeBlock>
          </Section>

          {/* ---------------- Errors ---------------- */}
          <Section id="errors" title="Errors">
            <p className="mb-5">
              Every error returns a JSON body with a stable <Code>code</Code>, a
              human-readable <Code>message</Code>, and an optional{" "}
              <Code>details</Code> object.
            </p>
            <div className="rounded-lg border border-border-soft overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-2xs uppercase tracking-wide text-text-lo bg-surface-2">
                    <th className="text-left font-normal px-4 py-2">Code</th>
                    <th className="text-left font-normal px-4 py-2">Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["unauthorized", "Missing or invalid bearer token."],
                    [
                      "forbidden",
                      "Key lacks the required scope (read, quote, or execute).",
                    ],
                    [
                      "quote_expired",
                      "The hedge quote is older than 30 seconds. Re-price.",
                    ],
                    [
                      "insufficient_exposure",
                      "No offsetting exposure exists for the requested hedge.",
                    ],
                    [
                      "rate_limited",
                      "Exceeded the plan's request rate. Retry after the Retry-After header.",
                    ],
                  ].map(([code, meaning], i) => (
                    <tr
                      key={code}
                      className={i > 0 ? "border-t border-border-hair" : ""}
                    >
                      <td className="px-4 py-2.5">
                        <code className="text-xs font-data text-signal-700">
                          {code}
                        </code>
                      </td>
                      <td className="px-4 py-2.5 text-text-mid">{meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <div className="mt-11 pt-6 border-t border-border-hair text-xs text-text-lo">
            Missing something?{" "}
            <Link
              href="/help"
              className="text-signal-600 hover:text-signal-700"
            >
              Ask the team
            </Link>
            .
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- subcomponents */

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-11 scroll-mt-[calc(var(--nav-h)+24px)]">
      <h2 className="font-display text-xl tracking-tight mb-4">{title}</h2>
      <div className="text-sm text-text-mid space-y-3 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function Concept({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <h3 className="text-sm text-text-hi font-medium mb-1.5">{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded-xs bg-surface-2 text-xs font-data text-text-hi">
      {children}
    </code>
  );
}

function CodeBlock({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative my-4">
      <div className="absolute top-2.5 left-3 text-2xs uppercase tracking-wide text-text-lo">
        {lang}
      </div>
      <pre className="text-xs font-data text-text-mid bg-surface-2 border border-border-hair rounded-md p-4 pt-8 overflow-x-auto">
        {children}
      </pre>
    </div>
  );
}

function Endpoint({
  method,
  path,
  desc,
  request,
  response,
}: {
  method: "GET" | "POST" | "WS";
  path: string;
  desc: string;
  request?: string;
  response: string;
}) {
  const methodColor =
    method === "GET"
      ? "text-long-500"
      : method === "POST"
        ? "text-warn-500"
        : "text-info-500";
  return (
    <div className="mb-6 rounded-lg border border-border-soft bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border-hair flex items-center gap-3">
        <span className={`text-2xs font-data font-semibold ${methodColor}`}>
          {method}
        </span>
        <code className="text-sm font-data text-text-hi">{path}</code>
      </div>
      <div className="p-4">
        <p className="text-sm text-text-mid mb-3">{desc}</p>
        {request && (
          <>
            <div className="text-2xs uppercase tracking-wide text-text-lo mb-1.5">
              Request
            </div>
            <pre className="text-xs font-data text-text-mid bg-surface-2 border border-border-hair rounded p-3 overflow-x-auto mb-3">
              {request}
            </pre>
          </>
        )}
        <div className="text-2xs uppercase tracking-wide text-text-lo mb-1.5">
          Response
        </div>
        <pre className="text-xs font-data text-text-mid bg-surface-2 border border-border-hair rounded p-3 overflow-x-auto">
          {response}
        </pre>
      </div>
    </div>
  );
}
