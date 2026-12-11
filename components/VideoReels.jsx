"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export default function VideoReels({ videos }) {
  const [active, setActive] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef([]);
  const feedRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    setSoundOn(false);
    setPlaying(false);
    setProgress(0);
  }, [active]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) {
        video.muted = !soundOn;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active, soundOn, videos.length]);

  const onScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const feed = feedRef.current;
      if (!feed || !feed.clientHeight) return;
      setActive(Math.min(videos.length - 1, Math.max(0, Math.round(feed.scrollTop / feed.clientHeight))));
    });
  };

  const togglePlay = () => {
    const video = videoRefs.current[active];
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      setSoundOn(true);
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleSound = event => {
    event.stopPropagation();
    const video = videoRefs.current[active];
    if (!video) return;
    const nextSoundOn = !soundOn;
    video.muted = !nextSoundOn;
    setSoundOn(nextSoundOn);
    if (!nextSoundOn) return;
    video.play().catch(() => {});
  };

  const seek = event => {
    const video = videoRefs.current[active];
    const value = Number(event.target.value) / 1000;
    setProgress(value);
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = value * video.duration;
    }
  };

  const goNext = () => {
    const feed = feedRef.current;
    if (!feed || !feed.clientHeight) return;
    const nextIndex = (active + 1) % videos.length;
    feed.scrollTo({ top: nextIndex * feed.clientHeight, behavior: "smooth" });
  };

  return (
    <div className="reels-feed" ref={feedRef} onScroll={onScroll} aria-label="Reels videoları">
      {videos.map((video, index) => {
        const nearActive = Math.abs(index - active) <= 1;
        const isActive = index === active;
        return (
          <section className={"reel-slide" + (isActive ? " active" : "")} key={video.id} aria-label={video.title}>
            <div className="reel-video-wrap">
              {nearActive ? (
                <video
                  ref={el => { videoRefs.current[index] = el; }}
                  src={video.src}
                  poster={video.poster}
                  muted={!soundOn}
                  playsInline
                  onEnded={() => { if (isActive) goNext(); }}
                  preload={isActive ? "auto" : "metadata"}
                  onPlay={() => { if (isActive) setPlaying(true); }}
                  onPause={() => { if (isActive) setPlaying(false); }}
                  onTimeUpdate={event => {
                    const el = event.currentTarget;
                    if (isActive && el.duration > 0) setProgress(el.currentTime / el.duration);
                  }}
                />
              ) : (
                <div className="reel-poster" aria-hidden="true">
                  <img src={video.poster} alt="" loading="lazy" />
                </div>
              )}
            </div>
            {isActive && (
              <>
                <button type="button" className="reel-tap" onClick={togglePlay} aria-label={playing ? "Videoyu duraklat" : "Videoyu sesli oynat"} />
                {!playing && (
                  <span className="reel-center-icon" aria-hidden="true"><Icon name="i-play" /></span>
                )}
                <button type="button" className="reel-sound-btn" onClick={toggleSound} aria-pressed={soundOn} aria-label={soundOn ? "Sessize al" : "Sesi aç"}>
                  <Icon name={soundOn ? "i-volume" : "i-volume-off"} />
                </button>
                <div className="reel-progress">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={Math.round(progress * 1000)}
                    onChange={seek}
                    style={{ "--p": `${progress * 100}%` }}
                    aria-label="Video ilerlemesi"
                  />
                </div>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
