"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

// Bir sonraki maç: Eyüpspor - Galatasaray, 12 Aralık 2026 19.00 (TSİ = 16.00Z)
const TARGET = new Date("2026-12-12T16:00:00Z").getTime();

function parts(ms) {
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    gun: Math.floor(s / 86400),
    saat: Math.floor((s % 86400) / 3600),
    dk: Math.floor((s % 3600) / 60),
    sn: s % 60
  };
}

export default function MatchCountdown({ href }) {
  const [left, setLeft] = useState(() => parts(TARGET - Date.now()));

  useEffect(() => {
    const tick = () => setLeft(parts(TARGET - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="match-card" aria-labelledby="match-title">
      <span className="tag">Sıradaki Maç · Süper Lig 15. Hafta</span>
      <h2 id="match-title">Eyüpspor - Galatasaray</h2>
      <p className="match-meta">12 Aralık Cumartesi · 19.00 · Recep Tayyip Erdoğan Stadyumu</p>
      {left ? (
        <div className="match-count" aria-label="Maça kalan süre">
          <span><b>{left.gun}</b><small>gün</small></span>
          <span><b>{String(left.saat).padStart(2, "0")}</b><small>saat</small></span>
          <span><b>{String(left.dk).padStart(2, "0")}</b><small>dk</small></span>
          <span><b>{String(left.sn).padStart(2, "0")}</b><small>sn</small></span>
        </div>
      ) : (
        <p className="match-live">Maç günü geldi — gelişmeler haberlerde!</p>
      )}
      {href && (
        <Link className="btn solid" href={href}>
          <Icon name="i-ball" small /> Maça Doğru haberi
        </Link>
      )}
    </section>
  );
}
