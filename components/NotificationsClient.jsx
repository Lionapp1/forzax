"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { useApp } from "./Providers";
import { VAPID_PUBLIC_KEY, urlBase64ToUint8Array, saveSubscription, deleteSubscription } from "../lib/push";

export default function NotificationsClient({ latest }) {
  const app = useApp();
  const [perm, setPerm] = useState("default");
  const [subscribed, setSubscribed] = useState(false);
  const [supported, setSupported] = useState(true);

  const refreshState = useCallback(async () => {
    if (!("Notification" in window) || !("pushManager" in window)) { setSupported(false); return; }
    setPerm(Notification.permission);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      setSubscribed(Boolean(sub));
    } catch (_) {}
  }, []);

  useEffect(() => { refreshState(); }, [refreshState]);

  async function setEnabled(next) {
    if (!next) {
      app.setNotify(false);
      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        if (sub) {
          await deleteSubscription(sub.endpoint);
          await sub.unsubscribe();
        }
      } catch (_) {}
      setSubscribed(false);
      app.toast("Bildirimler kapatıldı");
      return;
    }
    if (!supported) { app.toast("Bu cihaz bildirimleri desteklemiyor"); return; }
    let permission = Notification.permission;
    if (permission === "default") {
      permission = await Notification.requestPermission();
      setPerm(permission);
    }
    if (permission === "denied") {
      app.toast("Tarayıcı bildirimi engelliyor — cihaz ayarlarından açabilirsin");
      return;
    }
    if (permission !== "granted") return;
    try {
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
        });
      }
      await saveSubscription(sub);
      setSubscribed(true);
    } catch (_) {
      setSubscribed(false);
    }
    app.setNotify(true);
    app.toast("Bildirimler açıldı");
  }

  async function sendTest() {
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification("ForzaX — Test bildirimi", {
        body: "Bildirimler çalışıyor. Yeni haberler burada belirecek.",
        icon: "/icon-192.png",
        badge: "/icon-192.png",
        tag: "forzax-test",
        data: { url: "/" }
      });
      app.toast("Test bildirimi gönderildi");
    } catch (_) {
      app.toast("Bildirim gösterilemedi");
    }
  }

  const statusText = !supported
    ? "Bu cihaz bildirimleri desteklemiyor"
    : perm === "denied"
      ? "Tarayıcıda engelli — cihaz ayarlarından açabilirsin"
      : subscribed
        ? "Aktif — yeni haberler telefonuna bildirim olarak gelecek"
        : app.notify
          ? "Ayar açık ama abonelik kurulmamış — açmak için düğmeye dokun"
          : "Kapalı — açmak için düğmeye dokun";

  return (
    <div className="notif-wrap">
      <section className="panel notif-card" aria-labelledby="notif-status-title">
        <div className="ph" id="notif-status-title"><Icon name="i-bolt" small /> Bildirim durumu</div>
        <div className="notif-status-row">
          <span className="notif-dot" data-state={subscribed ? "on" : "off"} aria-hidden="true" />
          <div className="notif-status-text">
            <b>{subscribed ? "Bildirimler aktif" : "Bildirimler kapalı"}</b>
            <small>{statusText}</small>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={app.notify && subscribed}
            aria-label="Yeni haber bildirimleri"
            className="switch"
            onClick={() => setEnabled(!(app.notify && subscribed))}
          >
            <span />
          </button>
        </div>
        {subscribed && (
          <button type="button" className="danger-btn" onClick={sendTest}>Test bildirimi gönder</button>
        )}
      </section>

      <section className="panel notif-card" aria-labelledby="notif-how-title">
        <div className="ph" id="notif-how-title"><Icon name="i-bolt" small /> Nasıl çalışır?</div>
        <ol className="notif-steps">
          <li>Akışı her 5 dakikada bir kontrol ederiz; yeni haber düşerse telefonuna bildirim gelir.</li>
          <li>Bildirime dokununca haber doğrudan açılır.</li>
          <li>İstediğin an buradan kapatabilirsin; izin tarayıcı ayarlarından da geri alınabilir.</li>
        </ol>
      </section>

      <section aria-labelledby="notif-latest-title">
        <div className="section-h">
          <h2 id="notif-latest-title"><Icon name="i-news" small /> Son Bildirim Haberleri</h2>
        </div>
        <div className="notif-list">
          {latest.map(a => (
            <Link key={a.id} href={`/haber/${a.id}`} className="notif-row">
              <span className="notif-row-main">
                <b>{a.title}</b>
                <small>{a.source || "ForzaX"} · {a.dateText}</small>
              </span>
              <Icon name="i-chevron" />
            </Link>
          ))}
        </div>
        <p className="note">Yeni haber bildirimi bu listedeki gibi, haberin başlığıyla telefonuna düşer.</p>
      </section>
    </div>
  );
}
