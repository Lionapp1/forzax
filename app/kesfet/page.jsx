import Link from "next/link";
import { CATS } from "../../lib/articles";
import { getAllArticles, newsTime } from "../../lib/news";
import { getFixtures } from "../../lib/standings";
import { PLAYERS } from "../../lib/team";
import { STANDINGS } from "../../lib/standings";
import Icon from "../../components/Icon";
import { Chips, Cover } from "../../components/ArticleBits";
import NewsRow from "../../components/NewsRow";
import { RSS_ALTERNATE } from "../../lib/site";

export const metadata = {
  title: "Keşfet",
  description: "Galatasaray gündemini keşfet: maç, transfer, U19 haberleri, kadro yıldızları ve duvar kağıtları.",
  alternates: {
    canonical: "/kesfet",
    languages: { "tr-TR": "/kesfet", "x-default": "/kesfet" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  }
};

export default async function ExplorePage() {
  const [allLive, fx] = await Promise.all([getAllArticles(), getFixtures()]);
  const all = [...allLive].sort((a, b) => newsTime(b) - newsTime(a));
  const nextMatch = [...fx.upcoming, ...fx.results].sort((a, b) => (a.kickoff || "").localeCompare(b.kickoff || "")).find(m => !m.played) || fx.upcoming[0] || null;
  const top = all[0];
  const stars = PLAYERS.filter(p => [45, 53, 10, 20, 34, 1].includes(p.no));

  return (
    <>
      <form className="searchbox explore-search" action="/arama" method="get" role="search">
        <Icon name="i-search" />
        <input type="search" name="q" placeholder="Haber, oyuncu veya konu ara" aria-label="Haber ara" />
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      <Chips current="tumu" />

      {top && (
        <Link className="explore-top" href={`/haber/${top.id}`} aria-label={`Günün haberi: ${top.title}`}>
          <Cover a={top} className="explore-top-cover" />
          <span className="explore-top-text">
            <span className="tag">{top.badge || CATS[top.cat]?.ad || "Gündem"}</span>
            <b>{top.title}</b>
            <small>{top.dek}</small>
          </span>
        </Link>
      )}

      {nextMatch && (
        <Link className="next-match-row" href="/fikstur" aria-label={`Sıradaki maç: ${nextMatch.who}`}>
          <span className="fdate"><b>{nextMatch.gun}</b><small>{nextMatch.ay}</small></span>
          <span className="next-match-main">
            <b>{nextMatch.who}</b>
            <small>{nextMatch.note}</small>
          </span>
          <span className="tag">Sıradaki Maç</span>
          <Icon name="i-chevron" />
        </Link>
      )}

      <div className="exploreg">
        {Object.keys(CATS).map(k => (
          <Link className="exitem" href={"/kategori/" + k} key={k}>
            <span className="ico"><Icon name={CATS[k].ikon} /></span>
            <b>{CATS[k].ad}</b>
          </Link>
        ))}
        <Link className="exitem" href="/kadro">
          <span className="ico"><Icon name="i-shield" /></span>
          <b>Kadro</b>
        </Link>
        <Link className="exitem" href="/fikstur">
          <span className="ico"><Icon name="i-cal" /></span>
          <b>Fikstür & Puan Durumu</b>
        </Link>
      </div>

      <section aria-labelledby="explore-stars-title">
        <div className="section-h">
          <h2 id="explore-stars-title"><Icon name="i-star" small /> Yıldızlarımız</h2>
          <Link className="link" href="/kadro">Tam kadro<Icon name="i-chevron" small /></Link>
        </div>
        <div className="person-row">
          {stars.map(p => (
            <Link key={p.no} className="person-card" href="/kadro">
              <span className="person-photo">
                {p.photo ? <img src={p.photo} alt="" loading="lazy" decoding="async" /> : p.name.charAt(0)}
              </span>
              <span className="person-name">{p.name}</span>
              <small>#{p.no} · {p.pos}</small>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="explore-table-title">
        <div className="section-h">
          <h2 id="explore-table-title"><Icon name="i-chart" small /> Puan durumu</h2>
          <Link className="link" href="/fikstur">Tam tablo<Icon name="i-chevron" small /></Link>
        </div>
        <div className="table-wrap mini">
          <table className="standings">
            <tbody>
              {STANDINGS.slice(0, 5).map(t => (
                <tr key={t.team} className={t.team === "Galatasaray" ? "gs-row" : ""}>
                  <td className="pos">{t.pos}</td>
                  <td className="team-name">{t.team}</td>
                  <td className="pts">{t.pts} puan</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {Object.keys(CATS).map(k => {
        const items = all.filter(a => a.cat === k).slice(0, 3);
        return (
          <section key={k} aria-labelledby={`explore-${k}-title`}>
            <div className="section-h">
              <h2 id={`explore-${k}-title`}><Icon name={CATS[k].ikon} small /> {CATS[k].ad}</h2>
              <Link className="link" href={"/kategori/" + k}>Tümünü gör<Icon name="i-chevron" small /></Link>
            </div>
            {items.length ? (
              <div className="card listcard">
                {items.map(a => <NewsRow key={a.id} a={a} />)}
              </div>
            ) : (
              <p className="note">Bu kategoride şu an haber yok; yeni haberler düştükçe burada görünecek.</p>
            )}
          </section>
        );
      })}
    </>
  );
}
