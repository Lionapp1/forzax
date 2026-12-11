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
      className="switch"
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

function SectionTitle({ icon, children }) {
  return <h2 className="settings-h"><Icon name={icon} small /> {children}</h2>;
}

export default function SettingsClient({ playersLite = [], playerCount = 0 }) {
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

  const fav = useMemo(() => playersLite.find(h => h.slug === favHero) || null, [favHero, playersLite]);
  const savedNews = app.bookmarks.filter(id => !id.startsWith("hero:")).length;

  function saveName(value) {
    setName(value);
    setProfile({ name: value });
  }

  function saveFav(slug) {
    setFavHero(slug);
    setProfile({ favHero: slug });
    app.toast(slug ? "Favori futbolcu güncellendi" : "Favori futbolcu kaldırıldı");
  }

  function resetAll() {
    try {
      Object.keys(localStorage).filter(k => k.startsWith("forzax.")).forEach(k => localStorage.removeItem(k));
    } catch (_) {}
    location.reload();
  }

  const menuLinks = [
    ["/kesfet", "Gündem (Keşfet)", "i-news", "Maç, transfer, U19 ve gündem"],
    ["/kadro", "Kadro & Yönetim", "i-shield", "Oyuncular, Okan Buruk ve başkan"],
    ["/reels", "Reels", "i-play", "Marşlar, maç özetleri"],
    ["/duvar-kagitlari", "Duvar Kağıtları", "i-image", "Telefon ve masaüstü için yüksek çözünürlük"],
    ["/kayitli", "Kaydedilenler", "i-bookmark", `${app.bookmarks.length} kayıt`],
    ["/hakkimizda", "Hakkımızda", "i-star", "ForzaX nedir?"],
    ["/gizlilik-politikasi", "Gizlilik ve KVKK", "i-shield", "Verilerin bu cihazda kalır"]
  ];

  return (
    <div className="settings-wrap">
      <section className="panel settings-card profile-head-card" aria-labelledby="account-title">
        <SectionTitle icon="i-user">Hesabım</SectionTitle>
        <div className="profile-main" style={{ marginTop: 0, padding: 0 }}>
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
        <div className="profile-stats" style={{ padding: "14px 0 0" }}>
          <span><b>{likes}</b><small>Beğeni</small></span>
          <span><b>{savedNews}</b><small>Kayıtlı haber</small></span>
          <span><b>{playerCount}</b><small>Futbolcu</small></span>
        </div>

        <label className="profile-label" htmlFor="fav-player">Favori futbolcum</label>
        <select
          id="fav-player"
          className="profile-select"
          value={favHero}
          onChange={e => saveFav(e.target.value)}
        >
          <option value="">Henüz seçilmedi</option>
          {playersLite.map(h => <option key={h.slug} value={h.slug}>{h.name} — {h.pos}</option>)}
        </select>
        {fav && (
          <Link className="fav-card" href="/kadro">
            <span className="fav-img">
              {fav.photo ? <img src={fav.photo} alt="" loading="lazy" /> : fav.name.charAt(0)}
            </span>
            <span className="fav-text">
              <b>{fav.name}</b>
              <small>{fav.pos} · {fav.nat}</small>
            </span>
            <Icon name="i-chevron" />
          </Link>
        )}
      </section>

      <section className="panel settings-card" aria-labelledby="appearance-title">
        <SectionTitle icon="i-sun">Görünüm</SectionTitle>

        <div className="setting-row" style={{ borderTop: 0, paddingTop: 4 }}>
          <span><b>Tema</b><small>Açık, koyu veya sistem ayarını takip et</small></span>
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
          <span><b>Yazı tipi</b><small>Haber okuma alanında editoryal yazı tipi</small></span>
          <Switch checked={app.serif} onChange={app.setSerif} label="Editoryal yazı tipi" />
        </div>

        <div className="setting-row">
          <span><b>Yazı boyutu</b><small>{app.fs} piksel</small></span>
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
        <p className="sample-text" style={{ fontSize: app.fs }}>Örnek metin: Galatasaray, RAMS Park'ta taraftarıyla buluşuyor.</p>
      </section>

      <section className="panel settings-card" aria-labelledby="notif-title">
        <SectionTitle icon="i-bolt">Bildirimler</SectionTitle>
        <div className="setting-row" style={{ borderTop: 0, paddingTop: 4 }}>
          <span><b>Yeni haber bildirimi</b><small>Yalnızca izin verirsen; tarayıcı ayarlarından her zaman kapatabilirsin</small></span>
          <Switch checked={app.notify} onChange={app.setNotify} label="Bildirimler" />
        </div>
      </section>

      <section className="panel settings-card" aria-labelledby="data-title">
        <SectionTitle icon="i-bookmark">Verilerim</SectionTitle>
        <div className="setting-row" style={{ borderTop: 0, paddingTop: 4 }}>
          <span><b>Kaydedilenler</b><small>{app.bookmarks.length} içerik bu cihazda saklanıyor</small></span>
          <Link className="link" href="/kayitli">Gör<Icon name="i-chevron" small /></Link>
        </div>
        <div className="setting-row danger">
          <span><b>Verilerimi sıfırla</b><small>Beğeniler, kayıtlar ve profil bu cihazdan tamamen silinir</small></span>
          <button type="button" className="danger-btn" onClick={resetAll}>Sıfırla</button>
        </div>
      </section>

      <nav className="panel profile-menu settings-card" aria-label="Uygulama bağlantıları">
        <SectionTitle icon="i-grid">Uygulama</SectionTitle>
        {menuLinks.map(([href, label, icon, note]) => (
          <Link key={href} href={href} className="profile-menu-row">
            <Icon name={icon} /> <span><b>{label}</b><small>{note}</small></span> <Icon name="i-chevron" />
          </Link>
        ))}
      </nav>

      <p className="settings-version">ForzaX · Galatasaray Haberleri — taraftar uygulaması</p>
    </div>
  );
}
