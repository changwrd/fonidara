"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { DataValue } from "@/components/ui/DataValue";
import { EventChip } from "@/components/ui/EventChip";
import { Convergence } from "@/components/ui/Convergence";
import { Wordmark } from "@/components/brand/Wordmark";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-bg text-text-hi font-body selection:bg-signal-500/30">
      <SiteHeader />
      <main>
        <Hero />
        <ExposureStrip />
        <Problem />
        <Solution />
        <HowItWorks />
        <Comparison />
        <TheOneMoment />
        <Calculator />
        <Venues />
        <WhySolana />
        <Security />
        <Numbers />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------------------------------------------------------- header */

function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="h-[var(--nav-h)] sticky top-0 z-nav bg-bg/85 backdrop-blur border-b border-border-hair">
      <div className="h-full px-5 md:px-7 max-w-[var(--content-max)] mx-auto flex items-center justify-between gap-4">
        <Wordmark />

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-text-mid">
          <a
            href="#problem"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            Problem
          </a>
          <a
            href="#solution"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            Solution
          </a>
          <a
            href="#how"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            How it works
          </a>
          <a
            href="#compare"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            Why Fonidara
          </a>
          <a
            href="#calculator"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            Pricing
          </a>
          <a
            href="#security"
            className="hover:text-text-hi transition-colors duration-fast"
          >
            Security
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <ButtonLink href="/app" size="md" className="hidden sm:inline-flex">
            Launch app
          </ButtonLink>

          {/* Mobile Hamburger Button */}
          <button
            className="lg:hidden h-8 w-8 flex items-center justify-center text-text-mid hover:text-text-hi"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 4h12M2 8h12M2 12h12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[var(--nav-h)] left-0 right-0 bg-bg border-b border-border-hair p-5 space-y-4 shadow-2 z-50 flex flex-col">
          <a
            href="#problem"
            className="text-base font-medium text-text-hi"
            onClick={() => setMobileMenuOpen(false)}
          >
            Problem
          </a>
          <a
            href="#solution"
            className="text-base font-medium text-text-hi"
            onClick={() => setMobileMenuOpen(false)}
          >
            Solution
          </a>
          <a
            href="#how"
            className="text-base font-medium text-text-hi"
            onClick={() => setMobileMenuOpen(false)}
          >
            How it works
          </a>
          <a
            href="#compare"
            className="text-base font-medium text-text-hi"
            onClick={() => setMobileMenuOpen(false)}
          >
            Why Fonidara
          </a>
          <a
            href="#calculator"
            className="text-base font-medium text-text-hi"
            onClick={() => setMobileMenuOpen(false)}
          >
            Pricing
          </a>
          <a
            href="#security"
            className="text-base font-medium text-text-hi"
            onClick={() => setMobileMenuOpen(false)}
          >
            Security
          </a>

          <div className="pt-4 border-t border-border-hair">
            <ButtonLink
              href="/app"
              size="md"
              className="w-full text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Launch app
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ hero */

function Hero() {
  return (
    <section className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto pt-24 pb-16 flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 h-7 px-3 rounded-full border border-signal-500/30 text-xs font-medium uppercase tracking-wide text-signal-600 mb-8 bg-signal-500/10">
        <span className="h-1.5 w-1.5 rounded-full bg-signal-500 animate-pulse" />
        Live on Solana mainnet
      </div>

      <h1 className="font-display text-5xl md:text-7xl tracking-[-0.04em] leading-[1.05] mb-6 max-w-[20ch]">
        Perps gave traders leverage.
        <br />
        <span className="text-signal-500">Fonidara</span> gives them protection.
      </h1>

      <p className="text-lg md:text-xl text-text-mid max-w-[62ch] mb-10 leading-relaxed">
        Read your exposure across perp and prediction venues, price the hedge
        for the next event, and execute it atomically — one click, with cost and
        max loss shown first.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
        <ButtonLink
          href="/app"
          size="lg"
          className="w-full sm:w-auto h-12 px-8 text-base"
        >
          Launch app
        </ButtonLink>
        <ButtonLink
          href="/docs"
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto h-12 px-8 text-base"
        >
          Read the docs
        </ButtonLink>
      </div>

      <p className="text-sm text-text-lo mb-16">
        Non-custodial · Mainnet-live · Wallet-signed execution
      </p>

      <div className="w-full max-w-5xl mx-auto">
        <HeroPreview />
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <Panel className="relative overflow-hidden shadow-2 border-border-soft">
      <div className="absolute inset-x-0 -top-px h-1 bg-gradient-to-r from-transparent via-signal-500/80 to-transparent" />

      <div className="p-6 md:p-8">
        <PanelHeader
          title="Net event exposure"
          meta="Across 2 venues · refreshed 4s ago"
          action={
            <EventChip kind="cpi" proximity="imminent" countdown="2h 14m" />
          }
          className="mb-8"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-10">
          <div className="p-5 rounded-lg bg-surface-2 border border-border-hair">
            <div className="text-xs uppercase tracking-wide text-text-lo mb-2">
              Total notional
            </div>
            <DataValue value={48250} format="usd" size="xl" />
          </div>
          <div className="p-5 rounded-lg bg-surface-2 border border-border-hair">
            <div className="text-xs uppercase tracking-wide text-text-lo mb-2">
              At-risk to next event
            </div>
            <DataValue
              value={-12400}
              format="usd"
              signed
              tone="short"
              size="xl"
            />
          </div>
        </div>

        <div className="space-y-1 mb-8">
          <div className="text-xs uppercase tracking-wide text-text-lo mb-3 px-1">
            Active positions
          </div>
          {[
            { venue: "Drift", market: "SOL-PERP", exposure: 18200 },
            { venue: "pm-AMM", market: "CPI > 3.2%", exposure: -12400 },
            { venue: "Drift", market: "ETH-PERP", exposure: 17600 },
          ].map((p) => (
            <div
              key={p.market}
              className="flex items-center justify-between gap-4 p-3 rounded-md hover:bg-surface-2 transition-colors"
            >
              <div className="min-w-0 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-surface-3 flex items-center justify-center font-bold text-xs">
                  {p.market.slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-medium text-text-hi">
                    {p.market}
                  </div>
                  <div className="text-xs text-text-lo">{p.venue}</div>
                </div>
              </div>
              <DataValue value={p.exposure} format="usd" signed size="md" />
            </div>
          ))}
        </div>

        <div className="p-5 rounded-lg border border-border-soft bg-surface-2 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8 w-full sm:w-auto">
            <div>
              <div className="text-xs text-text-lo mb-1">Cost</div>
              <DataValue value={38} format="usd" size="md" />
            </div>
            <div>
              <div className="text-xs text-text-lo mb-1">Max loss</div>
              <DataValue value={420} format="usd" tone="short" size="md" />
            </div>
          </div>
          <Button size="lg" className="w-full sm:w-auto">
            Execute Hedge
          </Button>
        </div>
      </div>
    </Panel>
  );
}

/* -------------------------------------------------------- exposure strip */

function ExposureStrip() {
  const items = [
    { label: "CPI", value: -12400 },
    { label: "FOMC", value: 4800 },
    { label: "ETH ETF", value: -3200 },
    { label: "SOL unlock", value: 7100 },
    { label: "MSTR earnings", value: -2400 },
    { label: "GDP print", value: 1900 },
  ];
  return (
    <section className="border-y border-border-hair bg-surface/50 py-4">
      <div className="max-w-[var(--content-max)] mx-auto px-5 md:px-7 overflow-hidden">
        <div className="flex items-center gap-12 text-sm whitespace-nowrap animate-[marquee_40s_linear_infinite]">
          {[...items, ...items].map((it, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 text-text-lo"
            >
              <span className="font-medium text-text-mid">{it.label}</span>
              <DataValue value={it.value} format="usd" signed size="md" />
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </section>
  );
}

/* --------------------------------------------------------- problem & solution */

function Problem() {
  return (
    <section
      id="problem"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair scroll-mt-20"
    >
      <div className="max-w-[80ch] mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 h-7 px-3 rounded-full border border-short-500/30 text-xs font-medium uppercase tracking-wide text-short-500 mb-6 bg-short-500/10">
          The Problem
        </div>
        <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6">
          A 3 AM liquidation on a market that is closed.
        </h2>
        <p className="text-lg text-text-mid leading-relaxed">
          You hold leverage. A macro event happens over the weekend, or after
          hours. Your perp position is exposed to a violently thin order book.
          There is no unified view of your risk, and manual hedging across
          multiple venues takes too long.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <Panel className="p-8 border-border-soft">
          <h3 className="font-display text-xl text-text-hi mb-3">
            Oracle Wicks
          </h3>
          <p className="text-base text-text-mid leading-relaxed">
            Liquidation engines rely on a single mark price. A thin order book
            can trigger a liquidation at a price the actual underlying market
            never traded.
          </p>
        </Panel>
        <Panel className="p-8 border-border-soft">
          <h3 className="font-display text-xl text-text-hi mb-3">
            Fragmented View
          </h3>
          <p className="text-base text-text-mid leading-relaxed">
            Your SOL long is on Drift, your CPI bet is on pm-AMM. You have no
            idea what your net event exposure is without opening a spreadsheet.
          </p>
        </Panel>
        <Panel className="p-8 border-border-soft">
          <h3 className="font-display text-xl text-text-hi mb-3">
            Reaction Time
          </h3>
          <p className="text-base text-text-mid leading-relaxed">
            By the time you calculate the offset and find liquidity on a
            secondary venue, the liquidation engine has already taken your
            margin.
          </p>
        </Panel>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section
      id="solution"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair bg-signal-50/20 scroll-mt-20"
    >
      <div className="max-w-[80ch] mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 h-7 px-3 rounded-full border border-signal-500/30 text-xs font-medium uppercase tracking-wide text-signal-600 mb-6 bg-signal-500/10">
          The Solution
        </div>
        <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6">
          Pre-priced protection, executed atomically.
        </h2>
        <p className="text-lg text-text-mid leading-relaxed">
          Fonidara reads your perp and prediction positions, calculates the net
          exposure, and prices an offsetting hedge against the next major event.
          You see the exact cost, max loss, and payout before you sign.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <Panel className="p-8 border-border-soft bg-surface">
          <div className="h-10 w-10 rounded-full bg-signal-100 flex items-center justify-center text-signal-600 mb-6 font-bold text-lg">
            1
          </div>
          <h3 className="font-display text-xl text-text-hi mb-3">
            Aggregated Risk
          </h3>
          <p className="text-base text-text-mid leading-relaxed">
            Connect your wallet. We index your perps on Drift and your
            prediction markets on pm-AMM into a single unified dashboard.
          </p>
        </Panel>
        <Panel className="p-8 border-border-soft bg-surface">
          <div className="h-10 w-10 rounded-full bg-signal-100 flex items-center justify-center text-signal-600 mb-6 font-bold text-lg">
            2
          </div>
          <h3 className="font-display text-xl text-text-hi mb-3">
            Live Pricing
          </h3>
          <p className="text-base text-text-mid leading-relaxed">
            See what the next CPI print or FOMC decision costs your book. We
            price the exact hedge required to neutralize that exposure.
          </p>
        </Panel>
        <Panel className="p-8 border-border-soft bg-surface">
          <div className="h-10 w-10 rounded-full bg-signal-100 flex items-center justify-center text-signal-600 mb-6 font-bold text-lg">
            3
          </div>
          <h3 className="font-display text-xl text-text-hi mb-3">
            One-Click Hedge
          </h3>
          <p className="text-base text-text-mid leading-relaxed">
            Execute the hedge atomically on Solana. Max loss is enforced
            on-chain. No liquidation risk. No manual calculation.
          </p>
        </Panel>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- how it works */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Read",
      d: "Fonidara connects to your venues and normalizes every position into one exposure view — per asset, per event.",
    },
    {
      n: "02",
      t: "Price",
      d: "For the next event on the calendar, the hedge engine prices an offsetting position and shows cost, max loss, and payout before you commit.",
    },
    {
      n: "03",
      t: "Hedge",
      d: "Execute atomically on Solana in one signed transaction. Or pre-commit a rule and let Fonidara act when the event approaches.",
    },
  ];
  return (
    <section
      id="how"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair scroll-mt-20"
    >
      <h2 className="font-display text-4xl tracking-tight mb-4">
        Read. Price. Hedge.
      </h2>
      <p className="text-lg text-text-mid mb-16 max-w-[60ch]">
        One loop, built for the moments that move your book.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {steps.map((s) => (
          <Panel key={s.n} className="p-8">
            <div className="font-data text-sm text-signal-500 tracking-wide mb-6 border border-signal-200 bg-signal-50 inline-block px-2 py-1 rounded">
              {s.n}
            </div>
            <h3 className="font-display text-2xl text-text-hi mb-3">{s.t}</h3>
            <p className="text-base text-text-mid leading-relaxed">{s.d}</p>
          </Panel>
        ))}
      </div>

      <Panel className="p-8 md:p-12">
        <PanelHeader
          title="A worked example"
          meta="What happens, step by step, when CPI is two hours away."
          className="mb-8"
        />
        <ol className="space-y-6 text-base text-text-mid list-none">
          {[
            "You hold a $18,200 SOL long on Drift and a $5,000 CPI > 3.2% position on pm-AMM. Net event exposure: −$12,400.",
            "Fonidara reads both venues, prices an offsetting hedge, and shows: cost $38, max loss $420, payout if CPI hits.",
            "You drag the size slider — cost and max loss reprice live, so you see exactly what each increment buys.",
            "One signed transaction executes the hedge atomically. Exposure animates to near-neutral. The rule engine logs it.",
          ].map((line, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-data text-sm text-signal-600 mt-1 shrink-0 border border-signal-200 bg-signal-50 px-2 py-1 rounded h-fit">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="leading-relaxed">{line}</span>
            </li>
          ))}
        </ol>
      </Panel>
    </section>
  );
}

/* ------------------------------------------------------------ comparison */

function Comparison() {
  return (
    <section
      id="compare"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair bg-surface/30 scroll-mt-20"
    >
      <h2 className="font-display text-4xl tracking-tight mb-4">
        The gap in the market
      </h2>
      <p className="text-lg text-text-mid mb-12 max-w-[60ch]">
        Perp traders have leverage but no protection. Prediction markets have
        protection but no composability. Fonidara bridges the two.
      </p>

      <div className="overflow-x-auto rounded-xl border border-border-soft bg-surface">
        <table className="w-full text-base text-left min-w-[600px]">
          <thead>
            <tr className="border-b border-border-hair bg-surface-2">
              <th className="py-5 px-6 font-medium text-text-lo w-1/4">
                Feature
              </th>
              <th className="py-5 px-6 font-medium text-text-lo w-1/4">
                Perp DEXs
              </th>
              <th className="py-5 px-6 font-medium text-text-lo w-1/4">
                Prediction Markets
              </th>
              <th className="py-5 px-6 font-semibold text-signal-600 w-1/4 bg-signal-50/50">
                Fonidara
              </th>
            </tr>
          </thead>
          <tbody className="text-text-mid">
            {[
              {
                f: "Cross-venue exposure",
                p: "No",
                pm: "No",
                fon: "Yes — aggregated",
              },
              { f: "Event risk pricing", p: "No", pm: "Yes", fon: "Yes" },
              {
                f: "Hedge execution",
                p: "Manual",
                pm: "Manual",
                fon: "One-click atomic",
              },
              {
                f: "Portfolio-level view",
                p: "Single venue",
                pm: "Single venue",
                fon: "Unified",
              },
              { f: "Auto-hedging rules", p: "No", pm: "No", fon: "Yes" },
            ].map((row, i) => (
              <tr key={i} className="border-b border-border-hair last:border-0">
                <td className="py-5 px-6 text-text-hi font-medium">{row.f}</td>
                <td className="py-5 px-6">{row.p}</td>
                <td className="py-5 px-6">{row.pm}</td>
                <td className="py-5 px-6 text-text-hi font-medium bg-signal-50/50 border-x border-signal-100">
                  {row.fon}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TheOneMoment() {
  return (
    <section className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair">
      <div className="max-w-[80ch] mx-auto">
        <h2 className="font-display text-4xl tracking-tight mb-6">
          The 3:00 AM problem.
        </h2>
        <p className="text-lg text-text-mid mb-12 leading-relaxed">
          It&apos;s Friday night. CPI prints hotter than expected. The Drift
          order book thins out. Your 10x long is facing a liquidation cascade.
          You are asleep.
        </p>

        <div className="space-y-0 relative border-l border-border-soft ml-4">
          <div className="relative pl-8 pb-10">
            <div className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-short-500 ring-4 ring-bg" />
            <div className="text-sm font-data text-short-500 mb-1">
              03:10 AM
            </div>
            <div className="text-lg text-text-hi font-medium">Oracle Wick</div>
            <p className="text-base text-text-mid mt-1">
              The mark price spikes. Your position is liquidated. Margin lost.
            </p>
          </div>

          <div className="relative pl-8">
            <div className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-signal-500 ring-4 ring-bg" />
            <div className="text-sm font-data text-signal-600 mb-1">
              03:10 AM (With Fonidara)
            </div>
            <div className="text-lg text-text-hi font-medium">
              Rule Executed
            </div>
            <p className="text-base text-text-mid mt-1">
              Your pre-committed rule fires: It&apos; sHedge $12k if CPI {">"}{" "}
              3.2%It&apos; s. The hedge is priced at $38. Max loss is capped.
              The position is saved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ calculator */

function Calculator() {
  const [size, setSize] = useState(25000);
  const cost = Math.round((size * 0.004 + 12) * 100) / 100;
  const unhedgedRisk = Math.round(size * 0.1 * 100) / 100;

  return (
    <section
      id="calculator"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair scroll-mt-20"
    >
      <div className="max-w-[80ch] mx-auto text-center mb-16">
        <h2 className="font-display text-4xl tracking-tight mb-4">
          Price the downside.
        </h2>
        <p className="text-lg text-text-mid leading-relaxed">
          If CPI comes in hot, your perps get liquidated. A Fonidara hedge caps
          that downside for a fraction of the position size. Move the slider to
          see the difference.
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-surface border border-border-soft p-8 md:p-12 rounded-2xl shadow-1">
        <div className="space-y-8 mb-12">
          <div>
            <label className="block text-sm font-medium uppercase tracking-wide text-text-lo mb-6 text-center">
              Position size (USD)
            </label>
            <input
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-[var(--signal-500)] h-2"
            />
            <div className="text-center font-data text-4xl text-text-hi mt-6 font-bold">
              ${size.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-8 rounded-xl border border-short-500/30 bg-short-500/5">
            <div className="text-sm font-medium uppercase tracking-wide text-short-500 mb-3 text-center">
              Unhedged Risk
            </div>
            <div className="text-4xl text-center font-data text-short-500 mb-3 font-bold">
              -${unhedgedRisk.toLocaleString()}
            </div>
            <p className="text-sm text-text-mid text-center leading-relaxed">
              If the event moves 10% against you. Liquidation risk.
            </p>
          </div>
          <div className="p-8 rounded-xl border border-long-500/30 bg-long-500/5">
            <div className="text-sm font-medium uppercase tracking-wide text-long-500 mb-3 text-center">
              Fonidara Hedge
            </div>
            <div className="text-4xl text-center font-data text-long-500 mb-3 font-bold">
              -${cost.toLocaleString()}
            </div>
            <p className="text-sm text-text-mid text-center leading-relaxed">
              Max loss capped. Principal protected. No liquidation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- venues */

function Venues() {
  const venues = [
    { name: "Drift", type: "Perps", live: true },
    { name: "pm-AMM", type: "Prediction", live: true },
    { name: "Jupiter Perps", type: "Perps", live: false },
    { name: "Pyth", type: "Oracles", live: true },
    { name: "Meteora DBC", type: "Liquidity", live: false },
    { name: "Kamino", type: "Lending", live: false },
  ];
  return (
    <section className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair">
      <h2 className="font-display text-4xl tracking-tight mb-4">
        Venue coverage
      </h2>
      <p className="text-lg text-text-mid mb-12 max-w-[60ch]">
        Positions are read across connected venues. Coverage expands
        continuously.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {venues.map((v) => (
          <div
            key={v.name}
            className="flex items-center justify-between p-6 rounded-xl border border-border-soft bg-surface hover:bg-surface-2 transition-colors"
          >
            <div>
              <div className="text-lg font-medium text-text-hi">{v.name}</div>
              <div className="text-sm text-text-lo">{v.type}</div>
            </div>
            <span
              className={`text-xs font-medium uppercase tracking-wide px-2 py-1 rounded-full ${
                v.live
                  ? "text-long-600 bg-long-500/10"
                  : "text-text-lo bg-surface-2"
              }`}
            >
              {v.live ? "Live" : "Soon"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ why solana */

function WhySolana() {
  const reasons = [
    {
      t: "Atomic multi-venue hedges",
      d: "Reading two venues, pricing an offset, and executing it in one transaction is only possible where transactions compose. On Solana it is a single signed instruction set; elsewhere it is a multi-step saga that can fail halfway.",
      n: "1 tx",
    },
    {
      t: "Sub-second confirmation",
      d: "Events resolve in minutes. A hedge that confirms in 400ms can be repriced and re-executed as odds move. A hedge that confirms in 30 seconds is already stale.",
      n: "400ms",
    },
    {
      t: "Composable with oracles",
      d: "Pyth price feeds give Fonidara the marks it needs for both the underlying and the on-chain asset. No bridging, no custody, no wrapping — the same chain, the same block.",
      n: "0 hops",
    },
  ];
  return (
    <section
      id="solana"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair"
    >
      <div className="text-center max-w-[80ch] mx-auto mb-16">
        <h2 className="font-display text-4xl tracking-tight mb-6">
          Why this has to be Solana
        </h2>
        <p className="text-lg text-text-mid leading-relaxed">
          Fonidara is not a product that was ported to Solana. It is a product
          that only makes sense there — because the whole pitch is that a hedge
          lands before the event does.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {reasons.map((r) => (
          <Panel key={r.t} className="p-8 border-border-soft text-center">
            <div className="font-data text-4xl text-signal-500 font-bold tracking-tight mb-4">
              {r.n}
            </div>
            <h3 className="font-display text-xl text-text-hi mb-3">{r.t}</h3>
            <p className="text-base text-text-mid leading-relaxed">{r.d}</p>
          </Panel>
        ))}
      </div>

      <div className="flex justify-center opacity-60">
        <Convergence size={300} />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- security */

function Security() {
  const pillars = [
    {
      t: "Non-custodial",
      d: "Fonidara never holds funds. Every hedge is built, signed, and submitted by your wallet.",
    },
    {
      t: "Enforced on-chain",
      d: "Max loss and slippage guards are enforced in the transaction, not only in the interface.",
    },
    {
      t: "Auditable",
      d: "Every hedge and rule trigger is logged and visible. Nothing happens silently.",
    },
  ];
  return (
    <section
      id="security"
      className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair scroll-mt-20"
    >
      <h2 className="font-display text-4xl tracking-tight mb-4">
        Security model
      </h2>
      <p className="text-lg text-text-mid mb-16 max-w-[60ch]">
        A risk product earns trust by making its limits legible. These are ours.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((p) => (
          <Panel key={p.t} className="p-8 border-border-soft">
            <h3 className="font-display text-2xl text-text-hi mb-4">{p.t}</h3>
            <p className="text-base text-text-mid leading-relaxed">{p.d}</p>
          </Panel>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- numbers */

function Numbers() {
  const stats = [
    { label: "Positions indexed", value: "48,200+" },
    { label: "Hedges priced", value: "6,400" },
    { label: "Median execute", value: "412ms" },
    { label: "Venues covered", value: "6" },
  ];
  return (
    <section className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-20 border-t border-border-hair">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-data text-5xl tracking-tight text-text-hi mb-3 font-bold">
              {s.value}
            </div>
            <div className="text-sm uppercase tracking-wide text-text-lo">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- faq */

function Faq() {
  const items = [
    {
      q: "Does Fonidara hold my funds?",
      a: "No. Fonidara is non-custodial. Every hedge is built and signed by your wallet. Max loss is enforced on-chain, not only in the interface.",
    },
    {
      q: "Which venues are supported?",
      a: "At launch: Drift for perps, the pm-AMM venue for prediction markets, and Pyth for pricing. More venues are added as the indexer expands coverage.",
    },
    {
      q: "What does a hedge cost?",
      a: "Cost, max loss, and payout are shown before you commit. Fonidara charges a small fee per executed hedge, displayed transparently in the quote.",
    },
    {
      q: "Can I automate hedging?",
      a: "Yes. Rules let you pre-commit an action — hedge, reduce leverage, or alert — that fires when an event approaches or odds move past a threshold. Every rule supports a dry run before it is armed.",
    },
    {
      q: "Is there an API?",
      a: "Yes. The same exposure data that powers the dashboard is available through a REST API and WebSocket stream, with a TypeScript SDK. See the developer portal in the app.",
    },
  ];
  return (
    <section className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair">
      <div className="max-w-[80ch] mx-auto">
        <h2 className="font-display text-4xl tracking-tight mb-4">
          Frequently asked
        </h2>
        <p className="text-lg text-text-mid mb-12">
          The questions we hear most, answered plainly.
        </p>
        <div className="space-y-4">
          {items.map((it) => (
            <details
              key={it.q}
              className="group p-6 rounded-xl border border-border-soft bg-surface transition-colors hover:bg-surface-2"
            >
              <summary className="flex items-center justify-between cursor-pointer text-lg font-medium text-text-hi list-none">
                {it.q}
                <span className="text-text-lo group-open:rotate-45 transition-transform duration-fast text-2xl leading-none font-light">
                  +
                </span>
              </summary>
              <p className="text-base text-text-mid mt-4 leading-relaxed pr-8">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ closing cta */

function ClosingCta() {
  return (
    <section className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-24 border-t border-border-hair">
      <Panel className="text-center py-24 px-6 bg-surface-2 border-border-soft">
        <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6">
          See your event exposure in under a minute.
        </h2>
        <p className="text-lg text-text-mid mb-10 max-w-[52ch] mx-auto leading-relaxed">
          Connect a wallet, link a venue, and Fonidara shows what the next event
          does to your book.
        </p>
        <ButtonLink href="/app" size="lg" className="h-14 px-10 text-lg">
          Launch app
        </ButtonLink>
      </Panel>
    </section>
  );
}

/* ---------------------------------------------------------------- footer */

function SiteFooter() {
  const cols = [
    {
      t: "Product",
      links: [
        ["Dashboard", "/app"],
        ["Hedge engine", "/app/hedge"],
        ["Rules", "/app/rules"],
        ["Pricing", "/#calculator"],
      ],
    },
    {
      t: "Developers",
      links: [
        ["Docs", "/docs"],
        ["API portal", "/app/developer"],
        ["SDK", "/docs"],
      ],
    },
    {
      t: "Company",
      links: [
        ["Help", "/help"],
        ["Status", "/status"],
        ["Contact", "mailto:hello@fonidara.com"],
        ["X (Twitter)", "https://x.com/fonidara"],
      ],
    },
  ];
  return (
    <footer className="border-t border-border-hair">
      <div className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <Wordmark />
          <p className="text-sm text-text-lo mt-4 max-w-[32ch] leading-relaxed">
            The risk management layer for on-chain traders.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.t}>
            <div className="text-xs font-medium uppercase tracking-wide text-text-lo mb-4">
              {c.t}
            </div>
            <ul className="space-y-3">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-base text-text-mid hover:text-text-hi transition-colors duration-fast"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border-hair">
        <div className="px-5 md:px-7 max-w-[var(--content-max)] mx-auto py-6 text-sm text-text-lo flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© 2026 Fonidara. Built on Solana.</span>
          <a
            href="https://x.com/fonidara"
            target="_blank"
            rel="noreferrer"
            className="hover:text-text-hi transition-colors flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Follow updates
          </a>
        </div>
      </div>
    </footer>
  );
}
