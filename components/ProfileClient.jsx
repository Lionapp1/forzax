"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { useApp } from "./Providers";
import { getProfile, setProfile, profileHandle } from "../lib/profile";

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={"switch" + (checked ? " on" : "")}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

export default function ProfileClient({ heroesLite = [], heroCount = 0, itemsCount = 0 }) {
  const app = useApp();
  const [name, setName] = useState("ForzaX Oyuncusu");
  const [favHero, setFavHero] = useState("");
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    const p = getProfile();
    setName(p.name);
    setFavHero(p.favHero || "");
    try {
      const l = JSON.parse(localStorage.getItem("forzax.postLikes") || "[]");
      setLikes(Array.isArray(l) ? l.length : 0);
    } catch (_) {}
  }, []);

  const fav = useMemo(() => heroesLite.find(h => h.slug === favHero) || null, [favHero, heroesLite]);
  const savedNews = app.bookmarks.filter(id => !id.startsWith("hero:")).length;
  const savedHeroes = app.bookmarks.filter(id => id.startsWith("hero:")).length;

  function saveName(value) {
    setName(value);
    setProfile({ name: value });
  }

  function saveFav(slug) {
    setFavHero(slug);
    setProfile({ favHero: slug });
    app.toast(slug ? "Favori kahraman güncellendi" : "Favori kahraman kaldırıldı");
  }

  function resetAll() {
    try {
      Object.keys(localStorage).filter(k => k.startsWith("forzax.")).forEach(k => localStorage.removeItem(k));
    } catch (_) {}
    location.reload();
  }

  const menuLinks = [
    ["/esyalar", "Eşyalar", "i-grid", `${itemsCount} eşya, pasifleriyle`],
    ["/kahramanlar#emblemler", "Emblemler", "i-star", "7 emblem seti"],
    ["/reels", "Reels", "i-play", "Kahraman tanıtım videoları"],
    ["/sohbet", "Yapay zekâ sohbeti", "i-chat", "Asistana sor"],
    ["/kayitli", "Kaydedilenler", "i-bookmark", `${app.bookmarks.length} kayıt`]
  ];

  return (
    <div className="profile-wrap">
      <section className="profile-cover" aria-label="Profil">
        <div className="profile-cover-art" aria-hidden="true" />
        <div className="profile-main">
          <span className="profile-avatar" aria-hidden="true">{name.charAt(0).toLocaleUpperCase("tr")}</span>
          <div className="profile-ids">
            <label className="profile-name-label" htmlFor="profile-name">Görünen ad</label>
            <input
              id="profile-name"
              className="profile-name-input"
              value={name}
              maxLength={28}
              onChange={e => saveName(e.target.value)}
              placeholder="Adın"
              autoComplete="nickname"
            />
            <span className="profile-handle">{profileHandle(name)} · ForzaX üyesi</span>
          </div>
        </div>
        <div className="profile-stats">
          <span><b>{likes}</b><small>Beğeni</small></span>
          <span><b>{savedHeroes}</b><small>Kayıtlı kahraman</small></span>
          <span><b>{savedNews}</b><small>Kayıtlı haber</small></span>
          <span><b>{heroCount}</b><small>Kahraman</small></span>
        </div>
      </section>

      <section className="panel profile-section" aria-labelledby="fav-title">
        <div className="ph" id="fav-title"><Icon name="i-heart" /> Favori kahramanım</div>
        <label className="profile-label" htmlFor="fav-hero">Seçtiğin kahraman profilinde görünür</label>
        <select
          id="fav-hero"
          className="profile-select"
          value={favHero}
          onChange={e => saveFav(e.target.value)}
        >
          <option value="">Henüz seçilmedi</option>
          {heroesLite.map(h => <option key={h.slug} value={h.slug}>{h.name}</option>)}
        </select>
        {fav && (
          <Link className="fav-card" href={`/kahraman/${fav.slug}`}>
            <span className="fav-img" style={{ background: fav.gradient }}>
              {fav.image && <img src={fav.image} alt="" loading="lazy" />}
            </span>
            <span className="fav-text">
              <b>{fav.name}</b>
              <small>{fav.strength}</small>
            </span>
            <Icon name="i-chevron" />
          </Link>
        )}
      </section>

      <section className="panel profile-section" aria-labelledby="settings-title">
        <div className="ph" id="settings-title"><Icon name="i-user" /> Ayarlar</div>

        <div className="setting-row">
          <span><b>Tema</b><small>Açık, koyu veya sistem</small></span>
          <div className="segmented" role="group" aria-label="Tema">
            {[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={app.theme === value ? "on" : ""}
                aria-pressed={app.theme === value}
                onClick={() => app.setTheme(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="setting-row">
          <span><b>Yazı tipi</b><small>Okuma alanında editoryal yazı tipi</small></span>
          <Switch checked={app.serif} onChange={app.setSerif} label="Editoryal yazı tipi" />
        </div>

        <div className="setting-row">
          <span><b>Yazı boyutu</b><small>{app.fs}px</small></span>
          <input
            className="setting-range"
            type="range"
            min={15}
            max={23}
            step={1}
            value={app.fs}
            aria-label="Yazı boyutu"
            onChange={e => app.setFs(Number(e.target.value))}
          />
        </div>

        <div className="setting-row">
          <span><b>Bildirimler</b><small>Yeni içeriklerden haberdar et (yalnızca izin verirsen)</small></span>
          <Switch checked={app.notify} onChange={app.setNotify} label="Bildirimler" />
        </div>

        <div className="setting-row danger">
          <span><b>Verilerimi sıfırla</b><small>Beğeniler, kayıtlar ve profil bu cihazdan silinir</small></span>
          <button type="button" className="btn danger-btn" onClick={resetAll}>Sıfırla</button>
        </div>
      </section>

      <nav className="panel profile-menu" aria-label="Profil bağlantıları">
        {menuLinks.map(([href, label, icon, note]) => (
          <Link key={href} href={href} className="profile-menu-row">
            <Icon name={icon} /> <span><b>{label}</b><small>{note}</small></span> <Icon name="i-chevron" />
          </Link>
        ))}
      </nav>
    </div>
  );
}
