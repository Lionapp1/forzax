"use client";

import { useApp } from "./Providers";
import Icon from "./Icon";
import { PageHeader } from "./ArticleBits";

export default function SettingsClient() {
  const { theme, setTheme, serif, setSerif, fs, setFs, bookmarks, clearBookmarks } = useApp();

  return (
    <>
      <PageHeader icon="i-settings" title="Okuma ayarları" description="Okuma tercihlerin yalnızca bu cihazda saklanır." />
      <div className="panel settings">
        <div className="ph"><Icon name="i-sun" /> Görünüm</div>
        <div className="setrow">
          <Icon name="i-moon" />
          <div className="tx"><b>Tema</b><small>Cihaz ayarını izle veya sabitle</small></div>
          <div className="seg art">
            {[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([v, label]) => (
              <button type="button" key={v} className={"txt" + (theme === v ? " on" : "")} data-th={v} onClick={() => setTheme(v)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-type" />
          <div className="tx"><b>Kitap yazı tipi</b><small>Haber metinlerinde serif yazı tipi kullan</small></div>
          <button type="button" className="switch" role="switch" aria-checked={serif} aria-label="Kitap fontu"
            onClick={() => setSerif(v => !v)} />
        </div>
        <div className="setrow">
          <Icon name="i-a" />
          <div className="tx"><b>Yazı boyutu</b><small>Haber sayfasındaki A− / A+ düğmeleriyle de değiştirilebilir</small></div>
          <div className="seg art">
            {[[17, "A−"], [19, "A"], [22, "A+"]].map(([v, label]) => (
              <button type="button" key={v} className={fs === v ? "on" : ""} data-fs={v} onClick={() => setFs(v)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-bookmark" />
          <div className="tx"><b>Kayıtlı haberler</b><small>Bu cihazda {bookmarks.length} kayıtlı haber</small></div>
          <button type="button" className="btn" id="clearbm" onClick={clearBookmarks}>Tüm kayıtları sil</button>
        </div>
      </div>
    </>
  );
}
