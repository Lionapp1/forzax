"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import { thumbOf } from "../lib/wallpapers";

const FILTERS = [
  { id: "all", label: "Tümü" },
  { id: "phone", label: "Telefon" },
  { id: "desktop", label: "Masaüstü" }
];

function slugify(text) {
  return (text || "galatasaray")
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i").replaceAll("ş", "s").replaceAll("ğ", "g")
    .replaceAll("ü", "u").replaceAll("ö", "o").replaceAll("ç", "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "galatasaray";
}

async function downloadWallpaper(item) {
  const url = thumbOf(item.url, 2400);
  const filename = `forzax-${slugify(item.label)}-${item.kind === "phone" ? "telefon" : "masaüstü"}.jpg`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("fetch failed");
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
  } catch (_) {
    window.open(url, "_blank", "noopener");
  }
}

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
            src={thumbOf(current.url, 1600)}
            alt={current.label}
          />
          <div className="wp-viewer-bar">
            <span className="wp-viewer-text">
              <b>{current.label}</b>
              <small>{current.w} × {current.h} · {openIndex + 1}/{list.length}</small>
            </span>
            <button type="button" className="wp-download big" onClick={() => downloadWallpaper(current)}>
              <Icon name="i-image" small /> Galeriye indir
            </button>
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
        <img src={thumbOf(item.url, 700)} alt="" loading="lazy" decoding="async" style={item.focus ? { objectPosition: item.focus } : undefined} />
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
