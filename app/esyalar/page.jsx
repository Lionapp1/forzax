import Link from "next/link";
import { ITEMS } from "../../lib/items";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Eşyalar",
  description: "Mobile Legends eşya listesi: saldırı, büyü, savunma ve hareket eşyaları ile pasifleri.",
  alternates: { canonical: "/esyalar" }
};

export default async function ItemsPage({ searchParams }) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : "all";
  const q = typeof params.q === "string" ? params.q : "";
  const query = q.trim().toLocaleLowerCase("tr");
  const categories = [...new Set(ITEMS.map(item => item.category))];
  const filtered = ITEMS.filter(item =>
    (category === "all" || item.category === category) &&
    (!query || `${item.name} ${item.aliases || ""} ${item.modifiers} ${item.passives.map(p => `${p.name} ${p.desc}`).join(" ")}`.toLocaleLowerCase("tr").includes(query))
  );
  const hrefFor = next => {
    const search = new URLSearchParams();
    if (q.trim()) search.set("q", q.trim());
    if (next !== "all") search.set("category", next);
    const suffix = search.toString();
    return "/esyalar" + (suffix ? `?${suffix}` : "");
  };

  return (
    <>
      <form className="searchbox explore-search" action="/esyalar" method="get" role="search">
        <Icon name="i-search" />
        <input type="search" name="q" defaultValue={q} placeholder="Eşya ara: Berserker, büyü, savunma…" aria-label="Eşya ara" />
        {category !== "all" && <input type="hidden" name="category" value={category} />}
        <button className="iconbtn" type="submit" aria-label="Ara"><Icon name="i-search" /></button>
      </form>
      <div className="chiprow" aria-label="Eşya kategorileri">
        <Link className={"chip" + (category === "all" ? " on" : "")} href={hrefFor("all")}>Tümü</Link>
        {categories.map(itemCategory => (
          <Link key={itemCategory} className={"chip" + (category === itemCategory ? " on" : "")} href={hrefFor(itemCategory)}>{itemCategory}</Link>
        ))}
      </div>
      {filtered.length ? (
        <div className="item-grid">
          {filtered.map(item => (
            <article className="panel item-card" key={item.name}>
              <div className="item-top">
                {item.icon ? (
                  <img className="item-icon" src={item.icon} alt="" loading="lazy" />
                ) : (
                  <span className="item-icon-fallback" aria-hidden="true">{item.name.charAt(0)}</span>
                )}
                <div>
                  <h2>{item.name}</h2>
                  <span className="item-category">{item.category}</span>
                </div>
                <span className="item-cost">{item.cost ? `${item.cost} altın` : "Fiyatsız"}</span>
              </div>
              {item.modifiers && <p className="item-mods">{item.modifiers}</p>}
              {item.passives.length > 0 && (
                <ul className="item-passives">
                  {item.passives.map((passive, index) => (
                    <li key={index}><b>{passive.name}:</b> {passive.desc}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name="i-search" />
          <b>Eşya bulunamadı</b>
          Farklı bir isim veya kategori deneyin.
        </div>
      )}
    </>
  );
}
