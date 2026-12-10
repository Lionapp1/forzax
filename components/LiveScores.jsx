"use client";

import { useCallback, useEffect, useState } from "react";
import Icon from "./Icon";

const LEAGUES = [
  { slug: "tur.1", label: "Süper Lig" },
  { slug: "uefa.champions", label: "Şampiyonlar Ligi" },
  { slug: "uefa.europa", label: "Avrupa Ligi" },
  { slug: "fifa.worldq.uefa", label: "Milli Takım" }
];

function fold(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en");
}

function isRelevantTeam(name) {
  const team = fold(name);
  return /galatasaray|fenerbahce|besiktas|trabzonspor|turkiye|turkey/.test(team);
}

function parseEvent(event, leagueLabel) {
  const competition = event.competitions?.[0];
  const competitors = competition?.competitors || [];
  const home = competitors.find(c => c.homeAway === "home") || competitors[0];
  const away = competitors.find(c => c.homeAway === "away") || competitors[1];
  if (!home || !away) return null;

  const homeName = home.team?.displayName || "Ev sahibi";
  const awayName = away.team?.displayName || "Deplasman";
  if (!isRelevantTeam(homeName) && !isRelevantTeam(awayName)) return null;

  const state = event.status?.type?.state || "";
  const start = new Date(event.date).getTime();
  const isLive = state === "in";
  const isRecentFinal = state === "post" && !Number.isNaN(start) && Date.now() - start <= 24 * 60 * 60 * 1000;
  if (!isLive && !isRecentFinal) return null;

  const scorers = (competition.details || [])
    .filter(detail => detail.scoringPlay && detail.athletesInvolved?.length)
    .map(detail => {
      const athlete = detail.athletesInvolved[0];
      const suffix = detail.ownGoal ? " (KK)" : detail.penaltyKick ? " (P)" : "";
      return {
        side: detail.team?.id === away.team?.id ? "away" : "home",
        name: `${athlete.displayName || "Gol"}${suffix}`,
        minute: detail.clock?.displayValue || ""
      };
    })
    .sort((a, b) => {
      const number = value => parseInt(value, 10) || 0;
      return number(a.minute) - number(b.minute);
    });

  return {
    id: event.id,
    league: leagueLabel,
    home: homeName,
    away: awayName,
    homeScore: parseInt(home.score, 10) || 0,
    awayScore: parseInt(away.score, 10) || 0,
    state: isLive ? "live" : "final",
    statusText: event.status?.type?.shortDetail || event.status?.displayClock || (isLive ? "Canlı" : "Maç Sonu"),
    date: start,
    scorers
  };
}

export default function LiveScores({ fallbackMatches = [] }) {
  const [matches, setMatches] = useState(fallbackMatches);

  const load = useCallback(async signal => {
    const results = await Promise.allSettled(
      LEAGUES.map(async league => {
        const response = await fetch(
          `https://site.api.espn.com/apis/site/v2/sports/soccer/${league.slug}/scoreboard`,
          { signal }
        );
        if (!response.ok) throw new Error("scoreboard");
        const data = await response.json();
        return (data.events || []).map(event => parseEvent(event, league.label)).filter(Boolean);
      })
    );

    const byId = new Map();
    for (const result of results) {
      if (result.status !== "fulfilled") continue;
      for (const match of result.value) byId.set(match.id, match);
    }

    const next = [...byId.values()].sort((a, b) => {
      if (a.state !== b.state) return a.state === "live" ? -1 : 1;
      return b.date - a.date;
    });
    setMatches(next.length ? next : fallbackMatches);
  }, [fallbackMatches]);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).catch(() => {});
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") load(controller.signal).catch(() => {});
    }, 60000);
    const onVisible = () => {
      if (document.visibilityState === "visible") load(controller.signal).catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      controller.abort();
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  if (!matches.length) return null;
  const liveCount = matches.filter(match => match.state === "live").length;

  return (
    <section className="live-scores" aria-labelledby="live-scores-title">
      <div className="section-h live-scores-head">
        <h2 id="live-scores-title">Canlı Skorlar</h2>
        <span className="live-badge"><i aria-hidden="true" /> {liveCount ? `${liveCount} maç canlı` : "Son skorlar"}</span>
      </div>
      <div className="live-grid">
        {matches.map(match => (
          <article className="match-card" key={match.id}>
            <div className="match-meta">
              <span>{match.league}</span>
              <span className={"match-status " + match.state}>{match.statusText}</span>
            </div>
            <div className="match-score-row">
              <span className="match-team">{match.home}</span>
              <span className="match-score">{match.homeScore} - {match.awayScore}</span>
              <span className="match-team away">{match.away}</span>
            </div>
            {match.scorers.length > 0 && (
              <ul className="goal-list" aria-label="Gol atanlar">
                {match.scorers.map((goal, index) => (
                  <li key={`${goal.name}-${goal.minute}-${index}`} style={{ animationDelay: `${index * 0.22}s` }}>
                    <Icon name="i-ball" small />
                    <span>{goal.name}</span>
                    <b>{goal.minute}</b>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
