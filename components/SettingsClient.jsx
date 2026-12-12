"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { useApp } from "./Providers";
import { getProfile, setProfile } from "../lib/profile";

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
  const [favHero, setFavHero] = useState("");
  const [notifStatus, setNotifStatus] = useState("Kontrol ediliyor");

  useEffect(() => {
    const p = getProfile();
    setFavHero(p.favHero || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fav = useMemo(() => playersLite.find(h => h.slug === favHero) || null, [favHero, playersLite]);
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
    ["/fikstur", "Fikstür & Puan Durumu", "i-cal", "Maçlar, sonuçlar ve lig tablosu"],
    ["/bildirimler", "Bildirimler", "i-bell", "Yeni haber bildirimleri"],
    ["/kayitli", "Kaydedilenler", "i-bookmark", `${app.bookmarks.length} kayıt`],
    ["/hakkimizda", "Hakkımızda", "i-star", "ForzaX nedir?"],
    ["/gizlilik-politikasi", "Gizlilik ve KVKK", "i-shield", "Verilerin bu cihazda kalır"]
  ];

  return (
    <div className="settings-wrap">
      <section className="panel settings-card" aria-labelledby="appearance-title">
        <SectionTitle icon="i-sun">Görünüm</SectionTitle>

        <div className="setting-row" style={{ borderTop: 0, paddingTop: 4 }}>
          <span><b><Icon name="i-moon" small />Tema</b><small>Açık, koyu veya sistem ayarını takip et</small></span>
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
          <span><b><Icon name="i-type" small />Yazı tipi</b><small>Haber okuma alanında editoryal yazı tipi</small></span>
          <Switch checked={app.serif} onChange={app.setSerif} label="Editoryal yazı tipi" />
        </div>

        <div className="setting-row">
          <span><b><Icon name="i-a" small />Yazı boyutu</b><small>{app.fs} piksel</small></span>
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

      <section className="panel settings-card" aria-labelledby="fav-title">
        <SectionTitle icon="i-heart">Favori Futbolcum</SectionTitle>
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

      <section className="panel settings-card" aria-labelledby="notif-title">
        <SectionTitle icon="i-bolt">Bildirimler</SectionTitle>
        <div className="setting-row" style={{ borderTop: 0, paddingTop: 4 }}>
          <span><b><Icon name="i-bell" small />Bildirim durumu</b><small>{notifStatus}</small></span>
          <Link className="link" href="/bildirimler">Sayfa<Icon name="i-chevron" small /></Link>
        </div>
      </section>

      <section className="panel settings-card" aria-labelledby="data-title">
        <SectionTitle icon="i-bookmark">Verilerim</SectionTitle>
        <div className="setting-row" style={{ borderTop: 0, paddingTop: 4 }}>
          <span><b><Icon name="i-bookmark" small />Kaydedilenler</b><small>{app.bookmarks.length} içerik bu cihazda saklanıyor</small></span>
          <Link className="link" href="/kayitli">Gör<Icon name="i-chevron" small /></Link>
        </div>
        <div className="setting-row danger">
          <span><b><Icon name="i-x" small />Verilerimi sıfırla</b><small>Beğeniler, kayıtlar ve profil bu cihazdan tamamen silinir</small></span>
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
