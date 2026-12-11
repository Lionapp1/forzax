"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { ago } from "../lib/format";

const KEY = "forzax.posts";

export default function LocalPosts() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(parsed)) setPosts(parsed);
    } catch (_) {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(posts)); } catch (_) {}
  }, [loaded, posts]);

  const submit = event => {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    setPosts(prev => [{ id: Date.now(), text: value, at: new Date().toISOString(), liked: false }, ...prev]);
    setText("");
  };

  const toggleLike = id => {
    setPosts(prev => prev.map(post => post.id === id ? { ...post, liked: !post.liked } : post));
  };
  const remove = id => setPosts(prev => prev.filter(post => post.id !== id));

  return (
    <section className="panel local-posts" aria-labelledby="local-posts-title">
      <div className="ph" id="local-posts-title"><Icon name="i-type" /> Gönderi paylaş</div>
      <form onSubmit={submit} className="composer">
        <textarea
          value={text}
          onChange={event => setText(event.target.value)}
          maxLength={280}
          rows={3}
          placeholder="Galatasaray hakkında düşüncelerini yaz…"
          aria-label="Gönderi metni"
        />
        <div className="composer-foot">
          <span>{text.length}/280</span>
          <button type="submit" className="btn primary" disabled={!text.trim()}>Paylaş</button>
        </div>
      </form>
      <p className="note">Gönderilerin yalnızca bu cihazda saklanır.</p>
      {posts.length > 0 && (
        <ul className="post-list">
          {posts.map(post => (
            <li key={post.id} className="post-item">
              <span className="post-avatar" aria-hidden="true">FX</span>
              <div className="post-main">
                <div className="post-head"><b>Sen</b><span>{ago(post.at)}</span></div>
                <p>{post.text}</p>
                <div className="post-actions">
                  <button type="button" className={"post-like" + (post.liked ? " liked" : "")} onClick={() => toggleLike(post.id)} aria-pressed={post.liked}>
                    <Icon name="i-heart" small /> {post.liked ? "Beğenildi" : "Beğen"}
                  </button>
                  <button type="button" className="post-delete" onClick={() => remove(post.id)}>Sil</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
