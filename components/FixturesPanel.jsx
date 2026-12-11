import Icon from "./Icon";

const FIX = [
  ["23", "Ara", "Muş Spor – Galatasaray", "Ziraat Türkiye Kupası · 5. eleme turu"],
  ["4", "Oca", "Galatasaray – Konyaspor", "Süper Kupa · Yarı final"],
  ["19", "Oca", "Galatasaray – Feyenoord", "Şampiyonlar Ligi"],
  ["27", "Oca", "Paris SG – Galatasaray", "Şampiyonlar Ligi · Lig aşaması, son hafta"]
];

export default function FixturesPanel() {
  return (
    <section className="panel" aria-labelledby="fixtures-title">
      <div className="ph" id="fixtures-title"><Icon name="i-cal" /> Yaklaşan karşılaşmalar</div>
      <div className="fixt">
        {FIX.map(f => (
          <div className="frow" key={f[0] + f[2]}>
            <div className="fdate"><b>{f[0]}</b><span>{f[1]}</span></div>
            <div className="who">{f[2]}<small>{f[3]}</small></div>
          </div>
        ))}
      </div>
      <p className="note">Tarihler haber kaynaklarına göre derlenmiştir; değişebilir.</p>
    </section>
  );
}
