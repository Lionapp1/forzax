"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

export default function Ticker({ items }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (items.length < 2) return;
    const t = setInterval(() => setI(v => (v + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length]);

  const a = items[i % items.length];
  if (!a) return null;
  return (
    <div className="ticker" role="region" aria-label="Son dakika">
      <span className="ticker-tag"><Icon name="i-bolt" small /> SON DAKİKA</span>
      <div className="ticker-view">
        <Link key={a.id} id="tick" href={"/haber/" + a.id}>{a.title}</Link>
      </div>
    </div>
  );
}
