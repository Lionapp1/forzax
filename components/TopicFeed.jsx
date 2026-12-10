"use client";

import { useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import NewsRow from "./NewsRow";

const TOPICS = [
  { id: "osimhen", label: "Osimhen", terms: ["osimhen"] },
  { id: "yonetim", label: "Yönetim", terms: ["yönetim", "başkan", "divan", "sportif a.ş", "maruf güneş", "yönetim kurulu"] },
  { id: "okan", label: "Okan Buruk", terms: ["okan buruk", "teknik direktör"] },
  { id: "taraftar", label: "Taraftar", terms: ["taraftar", "tribün", "bayrak", "tezahürat"] },
  { id: "sakatlik", label: "Sakatlık", terms: ["sakat", "rehabilitasyon", "tedavi", "ameliyat", "doktor onayı"] },
  { id: "transfer", label: "Transfer", cat: "transfer", terms: ["transfer", "bonservis", "imza"] },
  { id: "mac", label: "Maç", cat: "mac", terms: ["maç", "gol", "beraberlik", "galibiyet"] },
  { id: "cl", label: "Şampiyonlar Ligi", terms: ["şampiyonlar ligi", "uefa"] },
  { id: "lig", label: "Süper Lig", terms: ["süper lig"] }
];

function matchesTopic(article, topic) {
  if (topic.cat && article.cat === topic.cat) return true;
  const text = `${article.title} ${article.dek} ${article.badge || ""} ${article.source || ""}`.toLocaleLowerCase("tr");
  return topic.terms.some(term => text.includes(term));
}

export default function TopicFeed({ articles }) {
  const [selected, setSelected] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("forzax.topics") || "[]");
      if (Array.isArray(parsed)) {
        setSelected(parsed.filter(id => TOPICS.some(topic => topic.id === id)));
      }
    } catch (_) { /* kayıt yoksa boş seçimle devam et */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem("forzax.topics", JSON.stringify(selected)); } catch (_) {}
    if (selected.length) document.body.dataset.topicFilter = "on";
    else delete document.body.dataset.topicFilter;
    return () => { delete document.body.dataset.topicFilter; };
  }, [loaded, selected]);

  const matched = useMemo(() => {
    if (!selected.length) return [];
    const topics = TOPICS.filter(topic => selected.indexOf(topic.id) >= 0);
    return articles
      .filter(article => topics.some(topic => matchesTopic(article, topic)))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);
  }, [articles, selected]);

  const toggle = id => {
    setSelected(prev => prev.indexOf(id) >= 0 ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <section className="panel topic-panel" aria-labelledby="topic-feed-title">
      <div className="ph" id="topic-feed-title"><Icon name="i-star" /> Sana özel akış</div>
      <p className="topic-desc">İlgilendiğin konuları seç; haberler bu seçime göre gelsin.</p>
      <div className="topic-chips" aria-label="İlgi alanları">
        {TOPICS.map(topic => {
          const on = selected.indexOf(topic.id) >= 0;
          return (
            <button
              key={topic.id}
              type="button"
              className={"chip" + (on ? " on" : "")}
              aria-pressed={on}
              onClick={() => toggle(topic.id)}
            >
              {topic.label}
            </button>
          );
        })}
      </div>
      {selected.length > 0 ? (
        matched.length ? (
          <div className="topic-results">
            <div className="card listcard">
              {matched.map(article => <NewsRow key={article.id} a={article} />)}
            </div>
          </div>
        ) : (
          <p className="note">Seçtiğiniz konularda şu an taze haber yok. Yeni haberler düştükçe burada görünecek.</p>
        )
      ) : (
        <p className="note">Seçim yapmazsan canlı akış ve manşet görünür.</p>
      )}
    </section>
  );
}
