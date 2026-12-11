"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import { wallpaperUrl } from "../lib/wallpapers";

const FILTERS = [
  { id: "all", label: "Tümü" },
  { id: "phone", label: "Telefon" },
  { id: "desktop", label: "Masaüstü" }
];

export default function WallpapersClient({ items }) {
  const [kind, setKind] = useState("all");
  const [openIndex, setOpenIndex] = useState(-1);

  const list = useMemo(
    () => (kind === "all" ? items : items.filter(w => w.kind === kind)),
    [items, kind]
  );
  const current = openIndex >= 0 ? list[openIndex] : null;

  const close = useCallback(() => setOpenIndex(-1), []);
  const step = useCallback(
    dir => setOpenIndex(i => (i < 0 ? i : (i + dir + list.length) % list.length)),
    [list.length]
  );

  useEffect(() => {
    setOpenIndex(-1);
  }, [kind]);

  useEffect(() => {
    if (!current) return;
    const onKey = e => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [current, close, step]);

  const phones = items.filter(w => w.kind === "phone");
  const desktops = items.filter(w => w.kind === "desktop");

  return (
    <>
      <div className="chiprow wp-filter" aria-label="Duvar kağıdı kategorileri">
        {FILTERS.map(f => (
          <button
            key={f.id}
            type="button"
            className={"chip" + (kind === f.id ? " on" : "")}
            onClick={() => setKind(f.id)}
            aria-pressed={kind === f.id}
          >
            {f.label}
          </button>
        ))}
        <span className="note" style={{ marginLeft: "auto" }}>{list.length} görsel</span>
      </div>

      {kind !== "desktop" && (
        <section aria-labelledby="wp-phone-title">
          <div className="section-h">
            <h2 id="wp-phone-title"><Icon name="i-image" small /> Telefon</h2>
            <span className="note">{phones.length} görsel</span>
          </div>
          <div className="wp-grid phone">
            {(kind === "all" ? phones : list).map(item => (
              <WpButton key={item.file} item={item} onOpen={() => setOpenIndex(list.indexOf(item))} />
            ))}
          </div>
        </section>
      )}

      {kind !== "phone" && (
        <section aria-labelledby="wp-desktop-title">
          <div className="section-h">
            <h2 id="wp-desktop-title"><Icon name="i-image" small /> Masaüstü</h2>
            <span className="note">{desktops.length} görsel</span>
          </div>
          <div className="wp-grid desktop">
            {(kind === "all" ? desktops : list).map(item => (
              <WpButton key={item.file} item={item} onOpen={() => setOpenIndex(list.indexOf(item))} />
            ))}
          </div>
        </section>
      )}

      {current && (
        <div className="wp-viewer" role="dialog" aria-modal="true" aria-label={current.label}>
          <button type="button" className="wp-viewer-close" onClick={close} aria-label="Kapat">
            <Icon name="i-x" />
          </button>
          <button type="button" className="wp-nav prev" onClick={() => step(-1)} aria-label="Önceki görsel">‹</button>
          <button type="button" className="wp-nav next" onClick={() => step(1)} aria-label="Sonraki görsel">›</button>
          <img
            key={current.file}
            className="wp-viewer-img"
            src={wallpaperUrl(current.file, 1600)}
            alt={current.label}
          />
          <div className="wp-viewer-bar">
            <span className="wp-viewer-text">
              <b>{current.label}</b>
              <small>{current.w} × {current.h} · {openIndex + 1}/{list.length}</small>
            </span>
            <a
              className="wp-download big"
              href={wallpaperUrl(current.file, 2400)}
              target="_blank"
              rel="noopener"
            >
              <Icon name="i-image" small /> Tam boy indir
            </a>
          </div>
        </div>
      )}
    </>
  );
}

function WpButton({ item, onOpen }) {
  return (
    <button type="button" className={"wp-card-btn wp-" + item.kind} onClick={onOpen} aria-label={`${item.label} duvar kağıdını aç`}>
      <span className="wp-card-inner">
        <img src={wallpaperUrl(item.file, 700)} alt="" loading="lazy" decoding="async" />
        <span className="wp-cap">
          <span>
            <b>{item.label}</b>
            <small>{item.w} × {item.h}</small>
          </span>
          <span className="wp-download"><Icon name="i-image" small /> Aç</span>
        </span>
      </span>
    </button>
  );
}
