import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATS } from "../../../lib/articles";
import { ALL, articleById } from "../../../lib/news";
import Icon from "../../../components/Icon";
import { Tag, Cover } from "../../../components/ArticleBits";
import ArticleCard from "../../../components/ArticleCard";
import ArticleTools from "../../../components/ArticleTools";
import ArticleBody from "../../../components/ArticleBody";
import { RSS_ALTERNATE, SITE_NAME, SITE_URL } from "../../../lib/site";

export function generateStaticParams() {
  return ALL.map(a => ({ id: a.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const a = articleById(id);
  if (!a) {
    return {
      title: "Haber bulunamadı",
      robots: { index: false, follow: true }
    };
  }

  const url = `${SITE_URL}/haber/${a.id}`;
  const publishedTime = Number.isNaN(new Date(a.date).getTime()) ? undefined : new Date(a.date).toISOString();
  return {
    title: a.title,
    description: a.dek,
    keywords: ["Galatasaray", CATS[a.cat]?.ad, a.source].filter(Boolean),
    alternates: {
      canonical: `/haber/${a.id}`,
      languages: { "tr-TR": `/haber/${a.id}`, "x-default": `/haber/${a.id}` },
      types: { "application/rss+xml": RSS_ALTERNATE }
    },
    openGraph: {
      type: "article",
      locale: "tr_TR",
      url,
      siteName: SITE_NAME,
      title: a.title,
      description: a.dek,
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: "ForzaX – Galatasaray haberleri" }],
      publishedTime,
      modifiedTime: publishedTime,
      section: CATS[a.cat]?.ad,
      tags: ["Galatasaray", CATS[a.cat]?.ad].filter(Boolean)
    },
    twitter: {
      card: "summary_large_image",
      title: a.title,
      description: a.dek,
      images: [`${SITE_URL}/opengraph-image`]
    }
  };
}

export default async function ArticlePage({ params }) {
  const { id } = await params;
  const a = articleById(id);
  if (!a) notFound();

  const next = ALL[(ALL.indexOf(a) + 1) % ALL.length];
  const rel = ALL.filter(x => x.cat === a.cat && x.id !== a.id).slice(0, 3);

  const bodyText = a.body.join(" ");
  const wordCount = bodyText.split(/\s+/).filter(Boolean).length;
  const isLongArticle = wordCount >= 350 || a.body.length >= 4;
  const keyPoints = !a.facts && isLongArticle ? (() => {
    const sentences = text => text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 25);
    const seen = new Set();
    const picks = [];
    for (const sentence of [...sentences(a.dek || ""), ...sentences(bodyText)]) {
      const key = sentence.toLocaleLowerCase("tr").slice(0, 80);
      if (seen.has(key)) continue;
      seen.add(key);
      picks.push(sentence);
      if (picks.length >= 3) break;
    }
    return picks;
  })() : [];

  const body = a.body.map((p, j) => (
    <Fragment key={j}>
      <p>{p}</p>
      {j === 0 && a.quote && (
        <div className="pull">“{a.quote}”<cite>— {a.quoteBy}</cite></div>
      )}
      {j === 0 && (a.facts || keyPoints.length > 0) && (
        <div className="factbox">
          <div className="ph"><Icon name="i-bolt" small /> Önemli bilgiler</div>
          {a.facts ? (
            <dl>
              {a.facts.map((f, i) => <Fragment key={i}><dt>{f[0]}</dt><dd>{f[1]}</dd></Fragment>)}
            </dl>
          ) : (
            <ul>
              {keyPoints.map((point, i) => <li key={i}>{point}</li>)}
            </ul>
          )}
        </div>
      )}
    </Fragment>
  ));

  const dateStr = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(a.date));
  const readMin = Math.max(1, Math.round(wordCount / 200));
  const published = Number.isNaN(new Date(a.date).getTime()) ? new Date().toISOString() : new Date(a.date).toISOString();
  const articleUrl = `${SITE_URL}/haber/${a.id}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        "@id": `${articleUrl}#article`,
        headline: a.title,
        description: a.dek,
        datePublished: published,
        dateModified: published,
        inLanguage: "tr-TR",
        articleSection: CATS[a.cat]?.ad,
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
        image: [`${SITE_URL}/opengraph-image`],
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` }
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana sayfa", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: CATS[a.cat]?.ad, item: `${SITE_URL}/kategori/${a.cat}` },
          { "@type": "ListItem", position: 3, name: a.title, item: articleUrl }
        ]
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <header className="art-head">
        <Tag a={a} />
        <h1>{a.title}</h1>
        <p className="dek">{a.dek}</p>
        <div className="art-bar">
          <div className="meta">
            <span><Icon name="i-cal" small /> {dateStr}</span>
            <span><Icon name="i-eye" small /> {readMin} dk okuma süresi</span>
          </div>
          <ArticleTools id={a.id} />
        </div>
      </header>

      {a.score && (
        <div className="score">
          <div className="tm">{a.score.a}</div>
          <div className="num">{a.score.n}<small>{a.score.lig}</small></div>
          <div className="tm">{a.score.b}</div>
        </div>
      )}
      <Cover a={a} className="art-cover" />
      <ArticleBody>{body}</ArticleBody>

      <div className="sources">
        <b><Icon name="i-shield" small /> Haber kaynakları</b>
        <ul style={{ margin: 0, paddingLeft: 18, listStyle: "none" }}>
          {(a.sources || []).map((s, i) => (
            <li key={i}><a href={s[1]} target="_blank" rel="noopener">{s[0]}</a></li>
          ))}
        </ul>
      </div>
      <div className="art-foot">
        <Link className="btn solid" href={"/haber/" + next.id}><Icon name="i-arrow" small /> Sıradaki haber</Link>
        <Link className="btn" href="/">Ana sayfa</Link>
      </div>
      {rel.length > 0 && (
        <>
          <div className="section-h"><h2>İlgili haberler</h2></div>
          <div className="cards3">{rel.map(x => <ArticleCard key={x.id} a={x} />)}</div>
        </>
      )}
    </>
  );
}
