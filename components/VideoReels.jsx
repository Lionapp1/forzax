"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const YT_ORIGIN = "https://www.youtube-nocookie.com";

export default function VideoReels({ videos }) {
  const [active, setActive] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasInfo, setHasInfo] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const frameRefs = useRef([]);
  const feedRef = useRef(null);
  const rafRef = useRef(0);
  const activeRef = useRef(0);
  const scrubbingRef = useRef(false);
  const baseRef = useRef({ time: 0, at: 0, duration: 0 });
  const durationRef = useRef(0);
  useEffect(() => { durationRef.current = duration; }, [duration]);

  useEffect(() => {
    activeRef.current = active;
    setSoundOn(false);
    setPlaying(false);
    setHasInfo(false);
    setProgress(0);
    setCurrentTime(0);
    baseRef.current = { time: 0, at: 0, duration: 0 };
    setDuration(videos[active]?.durationSec || 0);
    setUserPaused(false);
    scrubbingRef.current = false;
  }, [active, videos]);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("v");
    if (!id) return;
    const index = videos.findIndex(video => video.id === id);
    if (index <= 0) return;
    setActive(index);
    requestAnimationFrame(() => {
      const feed = feedRef.current;
      if (feed) feed.scrollTop = index * feed.clientHeight;
    });
  }, [videos]);

  const sendTo = (index, func, args = []) => {
    const win = frameRefs.current[index]?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: "command", func, args }), YT_ORIGIN);
  };

  const goNext = () => {
    const feed = feedRef.current;
    if (!feed || !feed.clientHeight) return;
    const nextIndex = (activeRef.current + 1) % videos.length;
    feed.scrollTo({ top: nextIndex * feed.clientHeight, behavior: "smooth" });
  };

  useEffect(() => {
    frameRefs.current.forEach((frame, index) => {
      const win = frame?.contentWindow;
      if (!win) return;
      win.postMessage(
        JSON.stringify({ event: "command", func: index === active ? "playVideo" : "pauseVideo", args: [] }),
        YT_ORIGIN
      );
    });
  }, [active]);

  useEffect(() => {
    const onMessage = event => {
      if (!event.origin.includes("youtube")) return;
      let data;
      try { data = typeof event.data === "string" ? JSON.parse(event.data) : event.data; } catch (_) { return; }
      const index = frameRefs.current.findIndex(frame => frame?.contentWindow === event.source);
      if (index !== activeRef.current) return;

      // getCurrentTime/getDuration komutlarina YouTube sayi olarak cevap verir
      if (typeof data === "number" && Number.isFinite(data)) {
        const dur = baseRef.current.duration || durationRef.current;
        if (dur > 0 && data >= 0 && data <= dur + 2) {
          baseRef.current = { time: data, at: performance.now(), duration: dur };
          if (!scrubbingRef.current) { setCurrentTime(data); setProgress(Math.min(1, data / dur)); }
          setHasInfo(true);
        } else if (data > 0 && data <= 86400 && !baseRef.current.duration) {
          // sure cevabi olabilir: mevcut sureden buyukse sureyi guncelle
          if (data > (durationRef.current || 0)) { setDuration(data); baseRef.current.duration = data; }
        }
        return;
      }

      const info = data?.info;
      if (!info) return;
      setHasInfo(true);
      if (typeof info.playerState === "number") {
        setPlaying(info.playerState === 1);
        if (info.playerState === 1) {
          baseRef.current.at = performance.now();
          if (typeof info.currentTime === "number") baseRef.current.time = info.currentTime;
        }
        if (info.playerState === 0) goNext();
      }
      if (typeof info.muted === "boolean") setSoundOn(!info.muted);
      if (typeof info.duration === "number" && info.duration > 0) {
        setDuration(info.duration);
        baseRef.current.duration = info.duration;
      }
      if (typeof info.currentTime === "number" && (baseRef.current.duration || info.duration) > 0) {
        const dur = info.duration || baseRef.current.duration;
        baseRef.current = { time: info.currentTime, at: performance.now(), duration: dur };
        if (!scrubbingRef.current) {
          setCurrentTime(info.currentTime);
          setProgress(Math.min(1, Math.max(0, info.currentTime / dur)));
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [videos.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      frameRefs.current.forEach((frame, i) => {
        if (!frame) return;
        if (i === activeRef.current) {
          if (!userPaused) sendTo(i, "playVideo");
          sendTo(i, "getCurrentTime");
          sendTo(i, "getDuration");
        } else {
          sendTo(i, "pauseVideo");
        }
      });
    }, 500);
    return () => clearInterval(timer);
  }, [active, userPaused]);

  // Pürüzsüz ilerleme: son bilgi ile performans sayaci arasinda enterpolasyon
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const b = baseRef.current;
      if (playing && !scrubbingRef.current && b.duration > 0 && b.at > 0) {
        const t = Math.min(b.duration, b.time + (performance.now() - b.at) / 1000);
        setCurrentTime(t);
        setProgress(Math.min(1, t / b.duration));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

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
    scrubbingRef.current = false;
    if (playing) {
      sendTo(active, "pauseVideo");
      setPlaying(false);
      setUserPaused(true);
    } else {
      sendTo(active, "playVideo");
      if (!soundOn) {
        sendTo(active, "unMute");
        setSoundOn(true);
      }
      setPlaying(true);
      setUserPaused(false);
    }
  };

  const toggleSound = event => {
    event.stopPropagation();
    sendTo(active, "playVideo");
    sendTo(active, soundOn ? "mute" : "unMute");
    setSoundOn(prev => !prev);
    setPlaying(true);
    setUserPaused(false);
  };

  const fmt = sec => {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s2 = Math.floor(sec % 60);
    return `${m}:${String(s2).padStart(2, "0")}`;
  };

  const seek = event => {
    const value = Number(event.target.value) / 1000;
    const total = duration || videos[active]?.durationSec || 0;
    setProgress(value);
    setCurrentTime(value * total);
    if (total > 0) sendTo(active, "seekTo", [value * total, true]);
  };

  const scrollToSlide = index => {
    const feed = feedRef.current;
    if (!feed || !feed.clientHeight) return;
    const clamped = Math.min(videos.length - 1, Math.max(0, index));
    feed.scrollTo({ top: clamped * feed.clientHeight, behavior: "smooth" });
  };

  const onFeedKeyDown = event => {
    if (event.key === "ArrowDown" || event.key === "PageDown") {
      event.preventDefault();
      scrollToSlide(active + 1);
    } else if (event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      scrollToSlide(active - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToSlide(videos.length - 1);
    }
  };

  return (
    <div className="reels-feed" ref={feedRef} onScroll={onScroll} onKeyDown={onFeedKeyDown} tabIndex={0} aria-label="Reels videoları">
      {videos.map((video, index) => {
        const nearActive = Math.abs(index - active) <= 2;
        const isActive = index === active;
        return (
          <section className={"reel-slide" + (isActive ? " active" : "")} key={video.id} aria-label={video.title}>
            <div className="reel-video-wrap">
              {nearActive ? (
                <iframe
                  ref={el => { frameRefs.current[index] = el; }}
                  title={video.title}
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&mute=1&enablejsapi=1&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&fs=0&disablekb=1&vq=hd1080`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading="eager"
                />
              ) : (
                <div className="reel-poster" aria-hidden="true">
                  <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
                </div>
              )}
              <span className="reel-mask-top" aria-hidden="true" />
              <span className="reel-mask-bottom" aria-hidden="true" />
              {nearActive && !isActive && (
                <div className="reel-paused-cover" aria-hidden="true">
                  <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" />
                </div>
              )}
              {isActive && playing === false && (
                <span className="reel-center-icon" aria-hidden="true">
                  {hasInfo ? <Icon name="i-play" /> : <span className="reel-spinner" />}
                </span>
              )}
            </div>
            {isActive && (
              <>
                <button type="button" className="reel-tap" onClick={togglePlay} aria-label={playing ? "Videoyu duraklat" : "Videoyu sesli oynat"} />
                <button type="button" className="reel-sound-btn" onClick={toggleSound} aria-pressed={soundOn} aria-label={soundOn ? "Sessize al" : "Sesi aç"}>
                  <Icon name={soundOn ? "i-volume" : "i-volume-off"} />
                </button>
                <div className="reel-progress">
                  <span className="reel-times">{fmt(currentTime)} / {fmt(duration || videos[active]?.durationSec || 0)}</span>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={Math.round(progress * 1000)}
                    onChange={seek}
                    onPointerDown={() => { scrubbingRef.current = true; }}
                    onPointerUp={() => { scrubbingRef.current = false; }}
                    onPointerCancel={() => { scrubbingRef.current = false; }}
                    onBlur={() => { scrubbingRef.current = false; }}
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
