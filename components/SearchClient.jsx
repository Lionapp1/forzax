"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import NewsRow from "./NewsRow";

export default function SearchClient({ initialQ, all }) {
  const [q, setQ] = useState(initialQ || "");
  useEffect(() => {
    if (initialQ) return;
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("q");
      if (fromUrl) setQ(fromUrl);
    } catch (_) {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const L = q.trim().toLocaleLowerCase("tr");
  const popular = ["Osimhen", "Okan Buruk", "Barış Alper", "Transfer", "U19", "Süper Lig", "Şampiyonlar Ligi"];
  const list = L ? all.filter(a => (a.title + " " + a.dek + " " + (a.body || []).join(" ")).toLocaleLowerCase("tr").includes(L)) : [];

  useEffect(() => {
    const timer = setTimeout(() => {
      const url = "/arama" + (q.trim() ? "?q=" + encodeURIComponent(q.trim()) : "");
      window.history.replaceState(null, "", url);
    }, 250);
    return () => clearTimeout(timer);
  }, [q]);

  return (
    <>
      <form className="searchbox art" role="search" onSubmit={e => e.preventDefault()}>
        <Icon name="i-search" />
        <input id="q" type="search" value={q} onChange={e => setQ(e.target.value)}
          placeholder="Örn. Osimhen, Barış Alper" aria-label="Haber ara" autoFocus />
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      {L ? (
        <>
          <div className="section-h">
            <h2>Sonuçlar</h2>
          </div>
          {list.length ? (
            <div className="card listcard">{list.map(a => <NewsRow key={a.id} a={a} highlight={L} />)}</div>
          ) : (
            <div className="empty">
              <Icon name="i-search" />
              <b>Sonuç bulunamadı</b>
              Farklı veya daha kısa bir anahtar kelime deneyin.
            </div>
          )}
        </>
      ) : (
        <section className="panel search-start" aria-labelledby="popular-search-title">
          <div className="ph" id="popular-search-title"><Icon name="i-trend" /> Popüler aramalar</div>
          <div className="search-tags">
            {popular.map(term => (
              <button key={term} type="button" className="chip" onClick={() => setQ(term)}>{term}</button>
            ))}
          </div>
          <p className="note">Başlık, özet ve haber metinlerinde arama yapın.</p>
        </section>
      )}
    </>
  );
}
