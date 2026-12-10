"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import NewsRow from "./NewsRow";
import { PageHeader } from "./ArticleBits";

export default function SearchClient({ initialQ, all }) {
  const [q, setQ] = useState(initialQ || "");
  const L = q.trim().toLocaleLowerCase("tr");
  const list = L ? all.filter(a => (a.title + " " + a.dek + " " + (a.body || []).join(" ")).toLocaleLowerCase("tr").includes(L)) : all;

  useEffect(() => {
    const timer = setTimeout(() => {
      const url = "/arama" + (q.trim() ? "?q=" + encodeURIComponent(q.trim()) : "");
      window.history.replaceState(null, "", url);
    }, 250);
    return () => clearTimeout(timer);
  }, [q]);

  return (
    <>
      <PageHeader icon="i-search" title="Haber ara" description="Başlık, özet ve haber metinlerinde arama yapın." />
      <form className="searchbox art" role="search" onSubmit={e => e.preventDefault()}>
        <Icon name="i-search" />
        <input id="q" type="search" value={q} onChange={e => setQ(e.target.value)}
          placeholder="Örn. Osimhen, Barış Alper" aria-label="Haber ara" autoFocus />
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      <div className="section-h">
        <h2>{L ? "Sonuçlar" : "Gündemdekiler"}</h2>
        <span className="meta">{list.length} haber</span>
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
  );
}
