import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";

const faqs = [
  {
    q: "What is Fonidara?",
    a: "Fonidara reads your positions across perp and prediction venues, prices the hedge for the next market-moving event, and lets you execute it in one signed transaction on Solana.",
  },
  {
    q: "Does Fonidara hold my funds?",
    a: "No. Fonidara is non-custodial. Every hedge is built and signed by your wallet. Max loss is enforced on-chain, not only in the interface.",
  },
  {
    q: "Which venues are supported?",
    a: "At launch: Drift for perps and the pm-AMM venue for prediction markets. More venues are added as the indexer expands coverage.",
  },
  {
    q: "What does a hedge cost?",
    a: "Cost, max loss, and payout are shown before you commit to anything. Fonidara charges a small fee per executed hedge, displayed transparently in the quote.",
  },
  {
    q: "Can I automate hedging?",
    a: "Yes. Rules let you pre-commit an action — hedge, reduce leverage, or alert — that fires when an event approaches or odds move past a threshold. Every rule supports a dry run before it is armed.",
  },
];

export default function HelpPage() {
  return (
    <div data-theme="light" className="min-h-dvh bg-bg text-text-hi font-body">
      <header className="h-[var(--nav-h)] border-b border-border-hair px-5 md:px-7 flex items-center justify-between max-w-[var(--content-max)] mx-auto">
        <Link href="/">
          <Wordmark />
        </Link>
        <nav className="flex items-center gap-6 text-sm text-text-mid">
          <Link
            href="/docs"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            Docs
          </Link>
          <Link href="/app" className="text-signal-600">
            Launch app
          </Link>
        </nav>
      </header>
      <main className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-11">
        <h1 className="font-display text-3xl tracking-tight mb-3">Help</h1>
        <p className="text-md text-text-mid mb-11 max-w-[60ch]">
          Answers to the questions we hear most. For anything else, reach the
          team.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-5">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="p-5 rounded-lg border border-border-soft bg-surface"
              >
                <h3 className="font-display text-md mb-2">{f.q}</h3>
                <p className="text-sm text-text-mid">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="space-y-5">
            <div className="p-5 rounded-lg border border-border-soft bg-surface">
              <h3 className="font-display text-md mb-2">Contact</h3>
              <p className="text-sm text-text-mid mb-3">
                For support, partnerships, or treasury plans.
              </p>
              <a
                href="mailto:hello@fonidara.com"
                className="text-sm text-signal-600 hover:text-signal-700 transition-colors duration-fast"
              >
                hello@fonidara.com
              </a>
            </div>
            <div className="p-5 rounded-lg border border-border-soft bg-surface">
              <h3 className="font-display text-md mb-2">Developer resources</h3>
              <p className="text-sm text-text-mid mb-3">
                API reference, SDKs, and the playground.
              </p>
              <Link
                href="/docs"
                className="text-sm text-signal-600 hover:text-signal-700 transition-colors duration-fast"
              >
                Read the docs →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
