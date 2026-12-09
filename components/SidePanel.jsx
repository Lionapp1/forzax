import Link from "next/link";
import Icon from "./Icon";
import SocialLinks from "./SocialLinks";

const FORM = [["AEK", "3-3", "D", "Avrupa"], ["Rizespor", "3-2", "W", "Lig"], ["Beşiktaş", "1-1", "D", "Lig"], ["A. Villa", "1-0", "W", "Avrupa"]];
const FIX = [
  ["23", "Ara", "Muş Spor - Galatasaray", "Z. Türkiye Kupası · 5. ET"],
  ["4", "Oca", "Galatasaray - Konyaspor", "Süper Kupa · YF"],
  ["19", "Oca", "Galatasaray - Feyenoord", "Şampiyonlar Ligi"],
  ["27", "Oca", "Paris SG - Galatasaray", "ŞL · son hafta"]
];

export default function SidePanel() {
  return (
    <aside className="side">
      <div className="panel">
        <div className="ph"><Icon name="i-chart" /> Cimbom&apos;un durumu</div>
        <div className="team">
          <svg className="crest" viewBox="0 0 30 34" aria-hidden="true">
            <path d="M15 1 28 6v10c0 8-5.5 14.5-13 17C7.5 30.5 2 24 2 16V6z" fill="#a4121c" />
            <path d="M15 4.4 25 8.2v7.8c0 6.3-4.2 11.5-10 13.8z" fill="#f6b73c" />
          </svg>
          <div><b>Galatasaray</b><small>2026/27 sezonu · 9 Aralık 2026</small></div>
        </div>
        <div className="stats">
          <div className="stat"><b>35</b><span>puan</span></div>
          <div className="stat"><b>1.</b><span>Süper Lig</span></div>
          <div className="stat"><b>10</b><span>Avrupa puanı</span></div>
        </div>
        <div className="form">
          {FORM.map(f => (
            <div className="fmatch" key={f[0]}>
              <span className={"res " + f[2]}>{f[2]}</span>
              <b>{f[1]}</b><small>{f[0]}</small>
            </div>
          ))}
        </div>
        <p className="note">Yeniden eskiye son dört maç. Galibiyet, beraberlik ve mağlubiyet için W / D / L kullanıldı.</p>
      </div>
      <div className="panel">
        <div className="ph"><Icon name="i-cal" /> Yaklaşan maçlar</div>
        <div className="fixt">
          {FIX.map(f => (
            <div className="frow" key={f[0] + f[2]}>
              <div className="fdate"><b>{f[0]}</b><span>{f[1]}</span></div>
              <div className="who">{f[2]}<small>{f[3]}</small></div>
            </div>
          ))}
        </div>
        <p className="note">Tarihler haber kaynaklarına göre derlenmiştir; değişebilir.</p>
      </div>
      <div className="panel">
        <div className="ph"><Icon name="i-share" /> Bizi takip et</div>
        <SocialLinks />
        <p className="note">Instagram ve Threads&apos;de @forzagundem</p>
      </div>
      <Link className="promo" href="/ayarlar">
        <Icon name="i-type" />
        <div><b>İstediğin gibi oku</b><p>Yazı boyutu, kitap fontu ve koyu mod.</p></div>
      </Link>
    </aside>
  );
}
