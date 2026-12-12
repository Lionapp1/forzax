import Link from "next/link";
import { getStandings, getScorers, getFixtures } from "../../lib/standings";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Fikstür & Puan Durumu",
  description: "Galatasaray'ın maç programı, son sonuçları ve Süper Lig 2026/27 puan durumu: Aslan 35 puanla zirvede.",
  alternates: { canonical: "/fikstur" }
};

const gd = t => (t.gf - t.ga > 0 ? `+${t.gf - t.ga}` : `${t.gf - t.ga}`);

export default async function FixturesPage() {
  const [standings, scorers, fx] = await Promise.all([getStandings(), getScorers(), getFixtures()]);
  const gs = standings.find(t => t.team === "Galatasaray") || standings[0];
  return (
    <>
      <section className="squad-hero" aria-labelledby="fikstur-title">
        <span className="tag">Süper Lig 2026/27 · 14. hafta sonu</span>
        <h1 id="fikstur-title">Fikstür & Puan Durumu</h1>
        <p>Galatasaray {gs.w} galibiyet, {gs.d} beraberlik, {gs.l} mağlubiyetle {gs.pts} puanda {gs.pos === 1 ? "zirvede" : `${gs.pos}. sırada`}. Sıradaki maçlar ve sonuçlar aşağıda.</p>
        <Link className="btn solid" href="/kesfet"><Icon name="i-news" small /> Maç haberleri</Link>
      </section>

      <section aria-labelledby="upcoming-title">
        <div className="section-h">
          <h2 id="upcoming-title"><Icon name="i-cal" small /> Yaklaşan Maçlar</h2>
        </div>
        <div className="fixt-list">
          {fx.upcoming.map(m => (
            <div className="fixt-row" key={m.who}>
              <span className="fdate"><b>{m.gun}</b><small>{m.ay}</small></span>
              <span className="who">{m.who}<small>{m.note}</small></span>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="table-title">
        <div className="section-h">
          <h2 id="table-title"><Icon name="i-chart" small /> Puan Durumu</h2>
          <span className="note">Canlı puan durumu</span>
        </div>
        <div className="table-wrap">
          <table className="standings">
            <thead>
              <tr><th>#</th><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>Puan</th></tr>
            </thead>
            <tbody>
              {standings.map(t => (
                <tr key={t.team} className={(t.team === "Galatasaray" ? "gs-row " : "") + ("zone-" + (t.zone || "none"))}>
                  <td className="pos">{t.pos}</td>
                  <td className="team-name">{t.team}</td>
                  <td>{t.p}</td><td>{t.w}</td><td>{t.d}</td><td>{t.l}</td>
                  <td>{gd(t)}</td>
                  <td className="pts">{t.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-legend">
          <span><i className="lg cl"></i>Şampiyonlar Ligi lig aşaması</span>
          <span><i className="lg clq"></i>Şampiyonlar Ligi elemeleri</span>
          <span><i className="lg el"></i>Avrupa Ligi elemeleri</span>
          <span><i className="lg uecl"></i>Konferans Ligi elemeleri</span>
          <span><i className="lg rel"></i>Düşme hattı</span>
        </div>
      </section>

      <section aria-labelledby="results-title">
        <div className="section-h">
          <h2 id="results-title"><Icon name="i-ball" small /> Son Sonuçlar</h2>
        </div>
        <div className="result-list">
          {fx.results.map(m => {
            const [home, away] = m.who.split(" – ");
            const [hs, as_] = m.score.split(" - ").map(Number);
            const gsHome = home === "Galatasaray";
            const gsGoals = gsHome ? hs : as_;
            const oppGoals = gsHome ? as_ : hs;
            const cls = gsGoals > oppGoals ? "win" : gsGoals < oppGoals ? "loss" : "draw";
            return (
              <article className="result-row" key={m.who}>
                <span className="fdate"><b>{m.gun}</b><small>{m.ay}</small></span>
                <div className="result-main">
                  <div className="result-teams">
                    <span className={"rt" + (gsHome ? " gs" : "")}>{home}</span>
                    <span className={"result-score " + cls}>{m.score}</span>
                    <span className={"rt" + (!gsHome ? " gs" : "")}>{away}</span>
                  </div>
                  <small className="result-note">{m.note}</small>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="scorers-title">
        <div className="section-h">
          <h2 id="scorers-title"><Icon name="i-bolt" small /> Gol Krallığı</h2>
        </div>
        <div className="scorer-list">
          {scorers.map((s, i) => (
            <div className={"scorer-row" + (s.team === "Galatasaray" ? " gs" : "")} key={s.name}>
              <span className="scorer-pos">{i + 1}</span>
              <span className="scorer-name">{s.name}<small>{s.team}</small></span>
              <b>{s.goals} gol</b>
            </div>
          ))}
        </div>
        <p className="note">Victor Osimhen, sakatlığı nedeniyle maç kaçırmasına rağmen zirveyle arasında 2 gol var.</p>
      </section>
    </>
  );
}
