import { notFound } from "next/navigation";
import { ART, CATS } from "../../../lib/articles";
import { getAllArticles } from "../../../lib/news";

export const revalidate = 60;
import { PageHeader, Chips } from "../../../components/ArticleBits";
import Icon from "../../../components/Icon";
import NewsRow from "../../../components/NewsRow";
import ArticleCard from "../../../components/ArticleCard";
import { OG_IMAGE, RSS_ALTERNATE, SITE_NAME, SITE_URL } from "../../../lib/site";

export function generateStaticParams() {
  return Object.keys(CATS).map(k => ({ kategori: k }));
}

export async function generateMetadata({ params }) {
  const { kategori } = await params;
  const c = CATS[kategori];
  if (!c) {
    return {
      title: "Kategori bulunamadı",
      robots: { index: false, follow: true }
    };
  }

  const description = `${c.ad} haberleri: ${c.aciklama}. Galatasaray A takımı ve U19 futbol gündemi.`;
  const url = `${SITE_URL}/kategori/${kategori}`;
  return {
    title: c.ad,
    description,
    alternates: {
      canonical: `/kategori/${kategori}`,
      languages: { "tr-TR": `/kategori/${kategori}`, "x-default": `/kategori/${kategori}` },
      types: { "application/rss+xml": RSS_ALTERNATE }
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: SITE_NAME,
      title: `${c.ad} Haberleri · ForzaX`,
      description,
      images: [OG_IMAGE]
    },
    twitter: {
      card: "summary_large_image",
      title: `${c.ad} Haberleri · ForzaX`,
      description,
      images: [OG_IMAGE.url]
    }
  };
}

export default async function CategoryPage({ params }) {
  const { kategori } = await params;
  const c = CATS[kategori];
  if (!c) notFound();

  const all = await getAllArticles();
  const list = all.filter(a => a.cat === kategori && !a.live && ART.some(x => x.id === a.id));
  const live = all.filter(a => a.cat === kategori && a.live);

  return (
    <>
      <PageHeader icon={c.ikon} title={c.ad} description={c.aciklama} />
      <Chips current={kategori} />
      {live.length > 0 && (
        <>
          <div className="section-h"><h2><Icon name="i-bolt" small /> Canlı</h2></div>
          <div className="card listcard">{live.map(a => <NewsRow key={a.id} a={a} />)}</div>
        </>
      )}
      {list.length ? (
        <div className="cards3">{list.map(a => <ArticleCard key={a.id} a={a} />)}</div>
      ) : !live.length ? (
        <div className="empty">
          <Icon name={c.ikon} />
          <b>Bu kategoride şu an haber yok</b>
          {c.ad} haberleri düştükçe burada görünecek.
        </div>
      ) : null}
    </>
  );
}
