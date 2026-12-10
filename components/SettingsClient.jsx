"use client";

import Link from "next/link";
import { useApp } from "./Providers";
import Icon from "./Icon";

export default function SettingsClient() {
  const { theme, setTheme, serif, setSerif, fs, setFs, notify, setNotify, bookmarks, clearBookmarks, toast } = useApp();

  return (
    <>
      <div className="panel settings">
        <div className="ph"><Icon name="i-sun" /> Görünüm</div>
        <div className="setrow">
          <Icon name="i-moon" />
          <div className="tx"><b>Tema</b><small>Cihaz temasını izleyin veya sabit bir tema seçin</small></div>
          <div className="seg art" aria-label="Tema seçimi">
            {[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([v, label]) => (
              <button type="button" key={v} className={"txt" + (theme === v ? " on" : "")} data-th={v} aria-pressed={theme === v} onClick={() => setTheme(v)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-type" />
          <div className="tx"><b>Kitap yazı tipi</b><small>Haber metinlerinde serif yazı tipini kullanın</small></div>
          <button type="button" className="switch" role="switch" aria-checked={serif} aria-label={serif ? "Kitap yazı tipini kapat" : "Kitap yazı tipini aç"}
            onClick={() => setSerif(v => !v)} />
        </div>
        <div className="setrow">
          <Icon name="i-a" />
          <div className="tx"><b>Yazı boyutu</b><small>Haber metinlerinde uygulanır</small></div>
          <div className="seg art" aria-label="Yazı boyutu seçimi">
            {[[17, "A−"], [19, "A"], [22, "A+"]].map(([v, label]) => (
              <button type="button" key={v} className={fs === v ? "on" : ""} data-fs={v} aria-pressed={fs === v} onClick={() => setFs(v)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-bookmark" />
          <div className="tx"><b>Kayıtlı haberler</b><small>Bu cihazda {bookmarks.length} kayıtlı haber saklanıyor</small></div>
          <div className="setrow-actions">
            <Link className="btn" href="/kayitli">Görüntüle</Link>
            <button type="button" className="btn" id="clearbm" onClick={clearBookmarks}>Tümünü sil</button>
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-bolt" />
          <div className="tx"><b>Yeni haber bildirimi</b><small>Yeni haberler düştüğünde uygulama içinde haber ver</small></div>
          <button
            type="button"
            className="switch"
            role="switch"
            aria-checked={notify}
            aria-label="Yeni haber bildirimini aç veya kapat"
            onClick={async () => {
              const next = !notify;
              setNotify(next);
              if (next && "Notification" in window && Notification.permission === "default") {
                try {
                  const permission = await Notification.requestPermission();
                  if (permission === "denied") toast("Tarayıcı bildirimi kapalı; uygulama içi bildirim açık kalır");
                } catch (_) {}
              }
            }}
          />
        </div>
      </div>
    </>
  );
}
