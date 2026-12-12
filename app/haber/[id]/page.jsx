import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATS } from "../../../lib/articles";
import { ALL, getArticleById } from "../../../lib/news";
import { getTransfers, matchTransfers, transferStatus } from "../../../lib/transfers";

export const revalidate = 60;
import Icon from "../../../components/Icon";
import { Tag, Cover } from "../../../components/ArticleBits";
import Thumb from "../../../components/Thumb";
import ArticleTools from "../../../components/ArticleTools";
import ArticleBody from "../../../components/ArticleBody";
import { RSS_ALTERNATE, SITE_NAME, SITE_URL } from "../../../lib/site";

export function generateStaticParams() {
  return ALL.map(a => ({ id: a.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const a = await getArticleById(id);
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
  const a = await getArticleById(id);
  if (!a) notFound();

  function topicOf(article) {
    const text = `${article.title} ${article.dek} ${article.badge || ""}`.toLocaleLowerCase("tr");
    if (article.cat === "u19" || /u19|u-19/.test(text)) return { key: "u19", label: "U19" };
    if (/şampiyonlar ligi|uefa/.test(text)) return { key: "cl", label: "Şampiyonlar Ligi" };
    if (/sakat|rehabilitasyon|tedavi|ameliyat/.test(text)) return { key: "injury", label: "Sakatlık" };
    if (/türkiye kupası/.test(text)) return { key: "cup", label: "Türkiye Kupası" };
    if (/süper kupa/.test(text)) return { key: "super-cup", label: "Süper Kupa" };
    if (/süper lig/.test(text)) return { key: "league", label: "Süper Lig" };
    if (article.cat === "transfer" || /transfer|bonservis|imza|ayrılık/.test(text)) return { key: "transfer", label: "Transfer" };
    if (/analiz|puan durumu/.test(text)) return { key: "analysis", label: "Analiz" };
    if (article.cat === "mac") return { key: "match", label: "Maç" };
    return { key: "agenda", label: "Gündem" };
  }

  const currentTopic = topicOf(a);
  const TOPIC_TERMS = ["osimhen", "ziyech", "okan buruk", "barış alper", "torreira", "uğurcan", "sallai", "süper lig", "şampiyonlar ligi", "türkiye kupası", "süper kupa", "transfer", "sakat", "rehabilitasyon"];
  const currentText = `${a.title} ${a.dek}`.toLocaleLowerCase("tr");
  const recommendationScore = candidate => {
    const candidateText = `${candidate.title} ${candidate.dek}`.toLocaleLowerCase("tr");
    let score = candidate.live ? 8 : 0;
    if (candidate.cat === a.cat) score += 35;
    if (topicOf(candidate).key === currentTopic.key) score += 45;
    for (const term of TOPIC_TERMS) {
      if (currentText.includes(term) && candidateText.includes(term)) score += 12;
    }
    const ageDays = Math.abs(new Date(a.date).getTime() - new Date(candidate.date).getTime()) / 864e5;
    score += Math.max(0, 20 - ageDays * 2);
    return score;
  };
  const recommended = ALL
    .filter(x => x.id !== a.id)
    .map(x => ({ article: x, score: recommendationScore(x) }))
    .sort((p, q) => q.score - p.score || new Date(q.article.date) - new Date(p.article.date))[0]?.article || null;
  const recommendedTopic = recommended ? topicOf(recommended) : null;
  const recommendationReason = recommended && recommendedTopic.key === currentTopic.key
    ? `${currentTopic.label} gündemi`
    : recommended && recommended.cat === a.cat
      ? `${CATS[a.cat].ad} kategorisi`
      : "Günün öne çıkanları";

  const referenceSource = currentTopic.key === "cl"
    ? ["UEFA – Galatasaray maçları", "https://www.uefa.com/uefachampionsleague/clubs/50067--galatasaray/matches"]
    : (currentTopic.key === "league" || currentTopic.key === "analysis")
      ? ["Mynet – Galatasaray sayfası", "https://www.mynet.com/spor/galatasaray"]
      : null;
  const visibleSources = referenceSource && !(a.sources || []).some(s => s[1] === referenceSource[1])
    ? [...(a.sources || []), referenceSource]
    : (a.sources || []);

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

  const transfers = await getTransfers();
  const matchedTransfers = matchTransfers(`${a.title} ${a.dek || ""}`, transfers);

  const formatDate = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? ""
      : new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(date);
  };
  const dateStr = formatDate(a.date);
  const readMin = Math.max(1, Math.round(wordCount / 200));
  const recommendedDate = recommended ? formatDate(recommended.date) : "";
  const normalizeText = value => String(value || "").toLocaleLowerCase("tr").replace(/\s+/g, " ").trim();
  const dekText = normalizeText(a.dek);
  const firstBodyText = normalizeText(a.body?.[0]);
  const showDek = Boolean(dekText && !firstBodyText.includes(dekText.slice(0, 80)));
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
        {showDek && <p className="dek">{a.dek}</p>}
        <div className="art-bar">
          <div className="meta">
            <span><Icon name="i-cal" small /> {dateStr}</span>
            <span><Icon name="i-eye" small /> {readMin} dk okuma süresi</span>
          </div>
          <ArticleTools id={a.id} />
        </div>
      </header>

      <Cover a={a} className="art-cover" />
      {a.score && (
        <div className="score">
          <div className="tm">{a.score.a}</div>
          <div className="num">{a.score.n}<small>{a.score.lig}</small></div>
          <div className="tm">{a.score.b}</div>
        </div>
      )}
      {matchedTransfers.length > 0 && (
        <div className="transfer-box detail" aria-label="Transfer bilgisi">
          <div className="ph"><Icon name="i-swaps" small /> Transfer bilgisi <Link className="link" href="/transferler" style={{ marginLeft: "auto" }}>Tümü<Icon name="i-chevron" small /></Link></div>
          {matchedTransfers.map(t => (
            <div className="transfer-row" key={t.id}>
              <span className="transfer-arrow" aria-hidden="true"><Icon name="i-swaps" small /></span>
              <span className="transfer-main">
                <b>{t.player}</b>
                <small>{t.kind === "in" || t.kind === "loan_in" ? `${t.club} → Galatasaray` : `Galatasaray → ${t.club}`}{t.date_text ? ` · ${t.date_text}` : ""}</small>
              </span>
              <span className="transfer-status">{transferStatus(t)}</span>
            </div>
          ))}
        </div>
      )}
      <ArticleBody>{body}</ArticleBody>

      <div className="sources">
        <b><Icon name="i-shield" small /> {currentTopic.label} kaynakları</b>
        <ul style={{ margin: 0, paddingLeft: 18, listStyle: "none" }}>
          {visibleSources.map((s, i) => (
            <li key={i}><a href={s[1]} target="_blank" rel="noopener">{s[0]}</a></li>
          ))}
        </ul>
      </div>
      {recommended && (
        <section className="next-story" aria-labelledby="next-story-title">
          <div className="next-story-head">
            <h2 id="next-story-title">Sıradaki haber</h2>
            <span>{recommendationReason}</span>
          </div>
          <Link className="next-story-card" href={"/haber/" + recommended.id} aria-label={recommended.title}>
            <Thumb a={recommended} />
            <span className="next-story-body">
              <span className="meta">
                <span>{CATS[recommended.cat].ad}</span>
                {recommendedDate && <span>{recommendedDate}</span>}
              </span>
              <h3>{recommended.title}</h3>
              <p>{recommended.dek}</p>
            </span>
            <Icon name="i-chevron" />
          </Link>
        </section>
      )}
    </>
  );
}
