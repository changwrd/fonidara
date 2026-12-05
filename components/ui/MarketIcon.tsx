/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/cn";

// CoinGecko CDN is highly reliable and covers almost all assets.
const LOGO_MAP: Record<string, string> = {
  SOL: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
  ETH: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
  BTC: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
  USDC: "https://assets.coingecko.com/coins/images/6319/large/usdc.png",
  USDT: "https://assets.coingecko.com/coins/images/325/large/Tether.png",
  JUP: "https://assets.coingecko.com/coins/images/34188/large/jup.png",
  JTO: "https://assets.coingecko.com/coins/images/33228/large/jto.png",
  PYTH: "https://assets.coingecko.com/coins/images/31924/large/pyth.png",
  BONK: "https://assets.coingecko.com/coins/images/28600/large/bonk.jpg",
  RNDR: "https://assets.coingecko.com/coins/images/11636/large/rndr.png",
  ARB: "https://assets.coingecko.com/coins/images/16547/large/photo_2023-03-29_21.47.00.jpeg",
  OP: "https://assets.coingecko.com/coins/images/25244/large/Optimism.png",
  AVAX: "https://assets.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png",
  LINK: "https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png",
  XRP: "https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png",
  DOGE: "https://assets.coingecko.com/coins/images/5/large/dogecoin.png",
  WIF: "https://assets.coingecko.com/coins/images/33566/large/dogwifhat.jpg",
  TNSR: "https://assets.coingecko.com/coins/images/35945/large/tnsr.jpg",
  RAY: "https://assets.coingecko.com/coins/images/13928/large/PSigc4ie_400x400.jpg",
  W: "https://assets.coingecko.com/coins/images/35087/large/wom.jpg",
};

export function MarketIcon({
  symbol,
  label,
  className,
}: {
  symbol: string;
  label?: string;
  className?: string;
}) {
  // Normalize: strip "-PERP", "-SPOT", etc.
  const baseSymbol = symbol.split("-")[0].toUpperCase();
  const logoUrl = LOGO_MAP[baseSymbol];

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={baseSymbol}
          className="h-5 w-5 rounded-full object-contain bg-surface-2 shrink-0"
          loading="lazy"
        />
      ) : (
        // Fallback for prediction markets (CPI, FOMC) or unknown assets
        <div className="h-5 w-5 rounded-full bg-signal-100 text-signal-700 flex items-center justify-center text-[9px] font-bold font-data shrink-0">
          {baseSymbol.slice(0, 3)}
        </div>
      )}
      <div className="flex flex-col min-w-0">
        {label && (
          <span className="text-sm text-text-hi truncate">{label}</span>
        )}
        <span
          className={cn(
            "font-data text-text-mid",
            label ? "text-[10px]" : "text-sm",
          )}
        >
          {baseSymbol}
        </span>
      </div>
    </div>
  );
}
