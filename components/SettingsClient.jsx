"use client";

import Link from "next/link";
import { useApp } from "./Providers";
import Icon from "./Icon";
import { PageHeader } from "./ArticleBits";
import SocialLinks from "./SocialLinks";

export default function SettingsClient() {
  const { theme, setTheme, serif, setSerif, fs, setFs, bookmarks, clearBookmarks } = useApp();

  return (
    <>
      <PageHeader icon="i-settings" title="Okuma ayarları" description="Tercihleriniz yalnızca bu cihazda saklanır." />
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
          <div className="tx"><b>Yazı boyutu</b><small>Haber sayfasındaki A− / A+ düğmeleriyle de ayarlayabilirsiniz</small></div>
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
      </div>
      <div className="panel settings-social">
        <div className="ph"><Icon name="i-share" /> Sosyal medya</div>
        <SocialLinks />
        <p className="note">Instagram ve Threads&apos;te @forzagundem hesabını takip edebilirsiniz.</p>
      </div>
    </>
  );
}
