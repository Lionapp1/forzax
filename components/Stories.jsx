"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import { CATS } from "../lib/articles";

const GROUPS = [
  { id: "gs", label: "Galatasaray", icon: "i-shield", test: () => true },
  { id: "u19", label: "U19", icon: "i-star", test: a => a.cat === "u19" || /u19|u-19/.test(`${a.title} ${a.dek}`.toLocaleLowerCase("tr")) },
  { id: "transfer", label: "Transfer", icon: "i-swaps", test: a => a.cat === "transfer" },
  { id: "mac", label: "Maç", icon: "i-ball", test: a => a.cat === "mac" },
  { id: "sakatlik", label: "Sakatlık", icon: "i-heart", test: a => /sakat|rehabilitasyon|tedavi|ameliyat/.test(`${a.title} ${a.dek} ${a.badge || ""}`.toLocaleLowerCase("tr")) },
  { id: "okan", label: "Okan Buruk", icon: "i-bolt", test: a => /okan buruk|teknik direktör/.test(`${a.title} ${a.dek}`.toLocaleLowerCase("tr")) },
  { id: "yonetim", label: "Yönetim", icon: "i-shield", test: a => /yönetim|başkan|sportif a.ş|maruf güneş/.test(`${a.title} ${a.dek}`.toLocaleLowerCase("tr")) },
  { id: "taraftar", label: "Taraftar", icon: "i-star", test: a => /taraftar|tribün|bayrak|tezahürat/.test(`${a.title} ${a.dek}`.toLocaleLowerCase("tr")) }
];

export default function Stories({ articles }) {
  const router = useRouter();
  const touchXRef = useRef(null);
  const swipeAtRef = useRef(0);
  const suppressPopRef = useRef(false);
  const stories = useMemo(() => {
    const sorted = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date));
    return GROUPS
      .map(group => ({ ...group, slides: sorted.filter(group.test).slice(0, 3) }))
      .filter(story => story.slides.length);
  }, [articles]);

  const [open, setOpen] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState([]);
  const [seenLoaded, setSeenLoaded] = useState(false);

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("forzax.storiesSeen") || "[]");
      if (Array.isArray(parsed)) setSeen(parsed);
    } catch (_) {}
    setSeenLoaded(true);
  }, []);

  useEffect(() => {
    if (!seenLoaded) return;
    try { localStorage.setItem("forzax.storiesSeen", JSON.stringify(seen)); } catch (_) {}
  }, [seen, seenLoaded]);

  const story = stories[storyIndex];
  const slide = story?.slides[slideIndex];

  const openStory = index => {
    const id = stories[index]?.id;
    if (id) setSeen(prev => prev.indexOf(id) >= 0 ? prev : [...prev, id]);
    setStoryIndex(index);
    setSlideIndex(0);
    setPaused(false);
    setOpen(true);
  };
  const close = () => setOpen(false);
  const next = () => {
    if (!story) return;
    if (slideIndex < story.slides.length - 1) setSlideIndex(slideIndex + 1);
    else if (storyIndex < stories.length - 1) { setStoryIndex(storyIndex + 1); setSlideIndex(0); }
    else close();
  };
  const prev = () => {
    if (!story) return;
    if (slideIndex > 0) setSlideIndex(slideIndex - 1);
    else if (storyIndex > 0) { setStoryIndex(storyIndex - 1); setSlideIndex(stories[storyIndex - 1].slides.length - 1); }
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = event => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  });

  useEffect(() => {
    if (!open) return;
    try { window.history.pushState({ storyViewer: true }, ""); } catch (_) {}
    const onPop = () => close();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      try {
        if (!suppressPopRef.current && window.history.state && window.history.state.storyViewer) window.history.back();
      } catch (_) {}
      suppressPopRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open || paused) return;
    const timer = setTimeout(next, 5000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, paused, slideIndex, storyIndex]);

  if (!stories.length) return null;

  return (
    <>
      <div className="stories-row" aria-label="Hikayeler">
        {stories.map((item, index) => (
          <button key={item.id} type="button" className={"story-item" + (seen.indexOf(item.id) >= 0 ? " seen" : "")} onClick={() => openStory(index)} aria-label={`${item.label} hikayelerini aç`}>
            <span className="story-ring"><Icon name={item.icon} /></span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {open && story && slide && (
        <div className="story-viewer" role="dialog" aria-modal="true" aria-label={`${story.label} hikayesi`} onClick={event => { if (event.target === event.currentTarget) close(); }}>
          <div className={"story-slidebox" + (paused ? " paused" : "")}>
            <div className={"story-slide " + (slide.renk || "")}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              onTouchStart={e => { setPaused(true); touchXRef.current = e.touches[0].clientX; }}
              onTouchEnd={e => {
                setPaused(false);
                if (touchXRef.current === null) return;
                const dx = e.changedTouches[0].clientX - touchXRef.current;
                touchXRef.current = null;
                if (dx < -60) { swipeAtRef.current = Date.now(); next(); }
                else if (dx > 60) { swipeAtRef.current = Date.now(); prev(); }
              }}
              onClick={event => {
                if (event.target.closest("button, a")) return;
                if (Date.now() - swipeAtRef.current < 450) return;
                const id = slide.id;
                suppressPopRef.current = true;
                close();
                router.push(`/haber/${id}`);
              }}            >
              <div className="story-progress" aria-hidden="true">
                {story.slides.map((item, index) => (
                  <span key={item.id} className={index < slideIndex ? "done" : index === slideIndex ? "active" : ""} />
                ))}
              </div>
              <div className="story-top">
                <span className="story-owner"><Icon name={story.icon} small /> {story.label}</span>
                <button type="button" className="iconbtn story-close" onClick={close} aria-label="Hikayeyi kapat"><Icon name="i-x" /></button>
              </div>
              <div className="story-word" aria-hidden="true">Forza<span>X</span></div>
              <div className="story-content">
                <span className="tag">{slide.badge || CATS[slide.cat]?.ad || "Haber"}</span>
                <h2>{slide.title}</h2>
                <p>{slide.dek}</p>
                <div className="story-foot">
                  <span>{slide.source ? `${slide.source} · ` : ""}{CATS[slide.cat]?.ad || ""}</span>
                  <Link className="btn solid" href={"/haber/" + slide.id} onClick={() => { suppressPopRef.current = true; close(); }}>Haberi aç</Link>
                </div>
              </div>
              <button type="button" className="story-nav prev" onClick={prev} aria-label="Önceki hikaye">‹</button>
              <button type="button" className="story-nav next" onClick={next} aria-label="Sonraki hikaye">›</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
