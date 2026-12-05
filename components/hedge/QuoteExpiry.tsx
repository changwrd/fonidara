"use client";

import { useEffect, useState } from "react";

export function QuoteExpiry({
  expiresAt,
  onExpire,
}: {
  expiresAt: string;
  onExpire: () => void;
}) {
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const target = new Date(expiresAt).getTime();
    function tick() {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLeft(0);
        onExpire();
        return;
      }
      setLeft(Math.ceil(ms / 1000));
    }
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [expiresAt, onExpire]);

  return (
    <span className="font-data tabular-nums text-2xs text-text-lo">
      Quote valid {left}s
    </span>
  );
}
