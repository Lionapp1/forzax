"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export default function VideoReels({ videos }) {
  const [active, setActive] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const frameRefs = useRef([]);
  const feedRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    setSoundOn(false);
  }, [active]);

  const onScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const feed = feedRef.current;
      if (!feed || !feed.clientHeight) return;
      setActive(Math.min(videos.length - 1, Math.max(0, Math.round(feed.scrollTop / feed.clientHeight))));
    });
  };

  const toggleSound = () => {
    const win = frameRefs.current[active]?.contentWindow;
    if (!win) return;
    const send = func => win.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "https://www.youtube-nocookie.com"
    );
    send("playVideo");
    send(soundOn ? "mute" : "unMute");
    setSoundOn(prev => !prev);
  };

  return (
    <div className="reels-feed" ref={feedRef} onScroll={onScroll} aria-label="Reels videoları">
      {videos.map((video, index) => {
        const nearActive = Math.abs(index - active) <= 1;
        return (
          <section className={"reel-slide" + (index === active ? " active" : "")} key={video.id} aria-label={video.title}>
            <div className="reel-video-wrap">
              {nearActive ? (
                <iframe
                  ref={el => { frameRefs.current[index] = el; }}
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=${index === active ? 1 : 0}&mute=1&enablejsapi=1&loop=1&playlist=${video.id}&controls=0&playsinline=1&rel=0&modestbranding=1`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading={index === active ? "eager" : "lazy"}
                />
              ) : (
                <div className="reel-poster" aria-hidden="true">
                  <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
                  <span className="reel-play"><Icon name="i-play" /></span>
                </div>
              )}
            </div>
            <div className="reel-overlay">
              <div className="reel-info">
                <span className="tag">{video.tag}</span>
                <h2>{video.title}</h2>
              </div>
              {index === active && (
                <button type="button" className="reel-sound" onClick={toggleSound} aria-pressed={soundOn} aria-label={soundOn ? "Sessize al" : "Sesi aç"}>
                  <Icon name={soundOn ? "i-volume" : "i-volume-off"} />
                </button>
              )}
            </div>
            {index === 0 && <div className="reel-hint" aria-hidden="true">Kaydırmak için yukarı kaydır</div>}
          </section>
        );
      })}
    </div>
  );
}
