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

export default function MatchdayBanner({ match, href, bgUrl }) {
  const left = useCountdown(match.kickoff);
  const [loaded, setLoaded] = useState(false);
  const [home, away] = match.title.split(" – ");

  return (
    <section className="matchday-banner" aria-labelledby="matchday-title">
      {bgUrl && (
        <img
          className={"matchday-bg" + (loaded ? " loaded" : "")}
          src={bgUrl}
          alt=""
          fetchPriority="high"
          decoding="async"
          onLoad={() => setLoaded(true)}
        />
      )}
      <span className="matchday-shine" aria-hidden="true" />
      <div className="matchday-top">
        <span className="matchday-tag">Maç Günü</span>
        <span className="matchday-comp">{match.comp}</span>
      </div>
      <div className="matchday-main">
        <p className="matchday-over">Bugün Günlerden</p>
        <h2 id="matchday-title" className="matchday-big">GALATASARAY!</h2>
        <p className="matchday-teams">
          <b>{home}</b>
          <span className="matchday-vs">VS</span>
          <b>{away}</b>
        </p>
        <p className="matchday-meta">
          <Icon name="i-clock" small /> {match.timeText} · {match.place}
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
          <Link className="btn ghost-light" href="/fikstur"><Icon name="i-cal" small /> Fikstür & Puan Durumu</Link>
        </div>
      </div>
    </section>
  );
}
