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
  const [liveAll, setLiveAll] = useState(all);
  useEffect(() => {
    const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.next_public_supabase_url || "https://uojlggrggfamzypwqxfn.supabase.co").trim().replace(/\s+/g, "").replace(/\/+$/, "");
    const anon = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.next_public_supabase_anon_key || "sb_publishable_LDgojJT6g82kctRVAHb3VQ_gVn_bFn-").trim().replace(/\s+/g, "");
    if (!url || !anon) return;
    fetch(`${url}/rest/v1/articles?select=*&order=date.desc&limit=80`, {
      headers: { apikey: anon, Authorization: `Bearer ${anon}` }
    })
      .then(r => (r.ok ? r.json() : null))
      .then(rows => {
        if (!Array.isArray(rows)) return;
        const byId = new Map(all.map(a => [a.id, a]));
        for (const r of rows) {
          byId.set(r.id, {
            id: r.id, cat: r.cat, badge: r.badge || "", badgeCls: r.badge_cls || "", renk: r.renk || "",
            title: r.title, dek: r.dek || "", body: r.body || [], sources: r.sources || [],
            date: r.date, source: r.source || "", live: Boolean(r.live)
          });
        }
        setLiveAll([...byId.values()]);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const L = q.trim().toLocaleLowerCase("tr");
  const popular = ["Osimhen", "Okan Buruk", "Barış Alper", "Transfer", "U19", "Süper Lig", "Şampiyonlar Ligi"];
  const timeOf = a => {
    const raw = String(a?.date || "");
    const t = new Date(raw).getTime();
    if (Number.isFinite(t) && /(Z|[+-]\d{2}:?\d{2})$/i.test(raw)) return t;
    const fixed = new Date(raw + (raw.includes("T") ? "+03:00" : "T00:00:00+03:00")).getTime();
    return Number.isFinite(fixed) ? fixed : (Number.isFinite(t) ? t : 0);
  };
  const list = L ? liveAll.filter(a => (a.title + " " + a.dek + " " + (a.body || []).join(" ")).toLocaleLowerCase("tr").includes(L)).sort((a, b) => timeOf(b) - timeOf(a)) : [];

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
