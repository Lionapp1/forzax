"use client";

import { useApp } from "./Providers";
import Icon from "./Icon";
import { PageHeader } from "./ArticleBits";

export default function SettingsClient() {
  const { theme, setTheme, serif, setSerif, fs, setFs, bookmarks, clearBookmarks } = useApp();

  return (
    <>
      <PageHeader icon="i-settings" title="Okuma ayarları" description="Tercihler yalnızca bu cihazda saklanır." />
      <div className="panel settings">
        <div className="ph"><Icon name="i-sun" /> Görünüm</div>
        <div className="setrow">
          <Icon name="i-moon" />
          <div className="tx"><b>Tema</b><small>Cihazını takip et ya da sabitle</small></div>
          <div className="seg art">
            {[["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(([v, label]) => (
              <button type="button" key={v} className={"txt" + (theme === v ? " on" : "")} data-th={v} onClick={() => setTheme(v)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-type" />
          <div className="tx"><b>Kitap fontu</b><small>Haber metinlerinde serif yazı tipi</small></div>
          <button type="button" className="switch" role="switch" aria-checked={serif} aria-label="Kitap fontu"
            onClick={() => setSerif(v => !v)} />
        </div>
        <div className="setrow">
          <Icon name="i-a" />
          <div className="tx"><b>Yazı boyutu</b><small>Haber sayfasındaki A− / A+ ile de ayarlanır</small></div>
          <div className="seg art">
            {[[17, "A−"], [19, "A"], [22, "A+"]].map(([v, label]) => (
              <button type="button" key={v} className={fs === v ? "on" : ""} data-fs={v} onClick={() => setFs(v)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="setrow">
          <Icon name="i-bookmark" />
          <div className="tx"><b>Kayıtlı haberler</b><small>Cihazda saklanan {bookmarks.length} kayıt</small></div>
          <button type="button" className="btn" id="clearbm" onClick={clearBookmarks}>Tümünü sil</button>
        </div>
      </div>
    </>
  );
}
