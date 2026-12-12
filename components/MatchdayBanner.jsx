"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

function useCountdown(targetIso) {
  const target = new Date(targetIso).getTime();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = target - now;
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return {
    saat: Math.floor(s / 3600),
    dk: String(Math.floor((s % 3600) / 60)).padStart(2, "0"),
    sn: String(s % 60).padStart(2, "0")
  };
}

export default function MatchdayBanner({ match, href }) {
  const left = useCountdown(match.kickoff);

  return (
    <section className="matchday-banner" aria-labelledby="matchday-title">
      <span className="matchday-shine" aria-hidden="true" />
      <span className="tag">Maç Günü</span>
      <h2 id="matchday-title">BUGÜN GÜNLERDEN GALATASARAY!</h2>
      <p className="matchday-match">
        <b>{match.title}</b>
        <small>{match.comp} · {match.timeText} · {match.place}</small>
      </p>
      {left ? (
        <div className="matchday-count" aria-label="Maça kalan süre">
          <span><b>{left.saat}</b><small>saat</small></span>
          <span><b>{left.dk}</b><small>dk</small></span>
          <span><b>{left.sn}</b><small>sn</small></span>
        </div>
      ) : (
        <p className="matchday-now">Maç saati geldi — konsantrasyon tam, hedef üç puan!</p>
      )}
      <div className="matchday-actions">
        <Link className="btn solid light" href={href}>
          <Icon name="i-ball" small /> Maça Doğru
        </Link>
        <Link className="btn ghost-light" href="/fikstur">Fikstür & Puan Durumu</Link>
      </div>
    </section>
  );
}
