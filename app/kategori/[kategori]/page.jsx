import { notFound } from "next/navigation";
import { ART, CATS } from "../../../lib/articles";
import { LIVE } from "../../../lib/news";
import { PageHeader, Chips } from "../../../components/ArticleBits";
import NewsRow from "../../../components/NewsRow";
import ArticleCard from "../../../components/ArticleCard";

export function generateStaticParams() {
  return Object.keys(CATS).map(k => ({ kategori: k }));
}

export default async function CategoryPage({ params }) {
  const { kategori } = await params;
  const c = CATS[kategori];
  if (!c) notFound();

  const list = ART.filter(a => a.cat === kategori);
  const live = LIVE.filter(a => a.cat === kategori);

  return (
    <>
      <PageHeader icon={c.ikon} title={c.ad} description={c.aciklama + " · " + (list.length + live.length) + " haber"} />
      <Chips current={kategori} />
      {live.length > 0 && (
        <>
          <div className="section-h"><h2>Canlı</h2></div>
          <div className="card listcard">{live.map(a => <NewsRow key={a.id} a={a} />)}</div>
        </>
      )}
      <div className="cards3">{list.map(a => <ArticleCard key={a.id} a={a} />)}</div>
    </>
  );
}
