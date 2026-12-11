"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const STORAGE_KEY = "forzax.chat";
const WELCOME = {
  role: "assistant",
  content:
    "Merhaba! Ben ForzaX asistanıyım. Mobile Legends hakkında her şeyi sorabilirsin: kahraman buildleri, counterlar, yetenekler, eşya pasifleri, emblemler...\nÖrnek: \"Layla'ya hangi eşyalar alınır?\"",
  source: "site"
};
const SUGGESTIONS = [
  "Layla build öner",
  "Fanny'e counter kim?",
  "Berserker Öfkesi ne işe yarar?",
  "En iyi suikastçılar kimler?",
  "Tank emblemi ne verir?",
  "Hayabusa yeteneklerini anlat"
];
const SOURCE_LABELS = {
  opencode: "OpenCode Free",
  free: "Ücretsiz yapay zekâ",
  site: "Site bilgisi"
};

export default function ChatClient() {
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) setMessages(saved.slice(-40));
    } catch (_) {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40))); } catch (_) {}
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    const next = [...messages.filter(m => m.content), { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12).map(m => ({ role: m.role, content: m.content })) })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error("bad response");
      setMessages([...next, { role: "assistant", content: data.reply, source: data.source || "site" }]);
    } catch (_) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Bağlantı sorunu oldu, tekrar dener misin? Kahraman adı yazarsan site bilgisinden de cevap verebilirim.",
          source: "site"
        }
      ]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    setMessages([WELCOME]);
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }

  return (
    <div className="chat-shell">
      <div className="chat-head">
        <span className="chat-avatar" aria-hidden="true"><Icon name="i-sparkle" /></span>
        <div className="chat-head-text">
          <b>ForzaX Asistan</b>
          <span>Ücretsiz yapay zekâ · OpenCode Free modelleri</span>
        </div>
        <button type="button" className="chat-reset" onClick={reset}>Yeni sohbet</button>
      </div>

      <div className="chat-list" ref={listRef} role="log" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={"chat-row " + m.role}>
            {m.role === "assistant" && (
              <span className="chat-avatar sm" aria-hidden="true"><Icon name="i-sparkle" /></span>
            )}
            <div className="chat-bubble-wrap">
              <div className={"chat-bubble " + m.role}>{m.content}</div>
              {m.role === "assistant" && m.source && i > 0 && (
                <span className="chat-source">{SOURCE_LABELS[m.source] || "Site bilgisi"}</span>
              )}
            </div>
          </div>
        ))}
        {busy && (
          <div className="chat-row assistant">
            <span className="chat-avatar sm" aria-hidden="true"><Icon name="i-sparkle" /></span>
            <div className="chat-bubble assistant typing" aria-label="Asistan yazıyor">
              <i></i><i></i><i></i>
            </div>
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="chat-chips">
          {SUGGESTIONS.map(s => (
            <button key={s} type="button" className="chip" onClick={() => send(s)} disabled={busy}>{s}</button>
          ))}
        </div>
      )}

      <form
        className="chat-form"
        onSubmit={e => { e.preventDefault(); send(); }}
      >
        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
          }}
          placeholder="Mesaj yaz... (ör. Gusion build)"
          aria-label="Sohbet mesajı"
        />
        <button type="submit" className="chat-send" disabled={busy || !input.trim()} aria-label="Gönder">
          <Icon name="i-send" />
        </button>
      </form>
    </div>
  );
}
