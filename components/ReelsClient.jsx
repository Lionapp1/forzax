"use client";

import { useMemo, useState } from "react";
import VideoReels from "./VideoReels";
import { REELS, REEL_KINDS } from "../lib/reels";
import Icon from "./Icon";

export default function ReelsClient() {
  const [kind, setKind] = useState("all");
  const videos = useMemo(
    () => (kind === "all" ? REELS : REELS.filter(v => v.kind === kind)),
    [kind]
  );

  return (
    <>
      <div className="chiprow reels-filter" aria-label="Reels kategorileri">
        {REEL_KINDS.map(k => (
          <button
            key={k.id}
            type="button"
            className={"chip" + (kind === k.id ? " on" : "")}
            onClick={() => setKind(k.id)}
            aria-pressed={kind === k.id}
          >
            {k.id === "sarki" && <Icon name="i-volume" small />}
            {k.id === "mac" && <Icon name="i-ball" small />}
            {k.id === "haber" && <Icon name="i-news" small />}
            {k.id === "all" && <Icon name="i-grid" small />}
            {k.label}
          </button>
        ))}
      </div>
      <VideoReels key={kind} videos={videos} />
    </>
  );
}
