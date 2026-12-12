"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import { getNotifState, subscribeNotifs, markRead, markAllRead, clearAll } from "../lib/notifications";

export default function NotificationsClient() {
  const router = useRouter();
  const [inbox, setInbox] = useState([]);

  useEffect(() => {
    const sync = () => setInbox(getNotifState().items);
    sync();
    return subscribeNotifs(sync);
  }, []);

  const unread = inbox.filter(i => !i.read).length;
  const fmtDate = iso => {
    try { return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso)); } catch (_) { return ""; }
  };

  return (
    <div className="notif-wrap">
      <section aria-labelledby="inbox-title">
        <div className="section-h">
          <h2 id="inbox-title"><Icon name="i-bell" small /> Bildirimlerin</h2>
          {inbox.length > 0 && (
            <span className="inbox-actions">
              {unread > 0 && <button type="button" className="link" onClick={() => markAllRead()}>Tümünü okundu işaretle</button>}
              <button type="button" className="link danger-link" onClick={() => clearAll()}>Temizle</button>
            </span>
          )}
        </div>
        <p className="note inbox-intro">Yeni haberler düştükçe burada listelenecek{unread > 0 ? ` — ${unread} okunmamış bildirimin var` : ""}.</p>
        {inbox.length ? (
          <div className="notif-list">
            {inbox.map(item => (
              <button
                key={item.id}
                type="button"
                className={"notif-row inbox-row" + (item.read ? "" : " unread")}
                onClick={() => { markRead(item.id); setInbox(getNotifState().items); router.push(`/haber/${item.id}`); }}
              >
                <span className="notif-row-main">
                  <b>{item.title}</b>
                  <small>{fmtDate(item.date)}{item.read ? "" : " · Yeni"}</small>
                </span>
                {!item.read && <span className="unread-dot" aria-label="Okunmadı" />}
                <Icon name="i-chevron" />
              </button>
            ))}
          </div>
        ) : (
          <p className="note">Henüz bildirimin yok. Bildirimleri Ayarlar'dan açarsan yeni haberler burada belirecek.</p>
        )}
      </section>
    </div>
  );
}
