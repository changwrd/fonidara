"use client";

import { useEffect, useState } from "react";

export function Countdown({ inMs }: { inMs: number }) {
  const [left, setLeft] = useState<string>("—");

  useEffect(() => {
    const target = Date.now() + inMs;

    function tick() {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLeft("Live");
        return;
      }
      const h = Math.floor(ms / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      const s = Math.floor((ms % 60_000) / 1000);
      setLeft(
        `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`,
      );
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [inMs]);

  return <span className="font-data tabular-nums">{left}</span>;
}
