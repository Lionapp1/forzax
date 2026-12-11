import Link from "next/link";
import { ALL, toStoryArticle } from "../../lib/news";
import { CATS } from "../../lib/articles";
import { SITE_URL } from "../../lib/site";
import Icon from "../../components/Icon";
import Stories from "../../components/Stories";
import LocalPosts from "../../components/LocalPosts";

export const metadata = {
  title: "Reels",
  description: "ForzaX Reels: dikey haber kartlarıyla Galatasaray gündemini hızlıca keşfet.",
  alternates: { canonical: "/reels" }
};

export default function ReelsPage() {
  const articles = [...ALL].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 12);
  const shareLinks = a => {
    const url = encodeURIComponent(`${SITE_URL}/haber/${a.id}`);
    const title = encodeURIComponent(a.title);
    return [
      { label: "X'te paylaş", icon: "i-x", href: `https://twitter.com/intent/tweet?text=${title}&url=${url}` },
      { label: "Facebook'ta paylaş", icon: "i-facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
      { label: "WhatsApp'ta paylaş", icon: "i-whatsapp", href: `https://wa.me/?text=${title}%20${url}` },
      { label: "Telegram'da paylaş", icon: "i-telegram", href: `https://t.me/share/url?url=${url}&text=${title}` }
    ];
  };

  return (
    <>
      <Stories articles={ALL.map(toStoryArticle)} />
      <LocalPosts />
      <div className="section-h reels-head">
        <h2><Icon name="i-play" small /> Reels</h2>
        <span className="meta">Dikey haber kartları</span>
      </div>
      <div className="reels-grid">
        {articles.map(a => (
          <article className="reel-card" key={a.id}>
            <Link className={"reel-cover " + (a.renk || "")} href={"/haber/" + a.id} aria-label={a.title}>
              <span className="reel-play" aria-hidden="true"><Icon name="i-play" /></span>
              <span className="reel-word" aria-hidden="true">Forza<span>X</span></span>
              <span className="reel-body">
                <span className="tag">{a.badge || CATS[a.cat]?.ad || "Haber"}</span>
                <h3>{a.title}</h3>
                <p>{a.dek}</p>
              </span>
            </Link>
            <div className="reel-actions" aria-label="Reels paylaşım seçenekleri">
              {shareLinks(a).map(link => (
                <a key={link.icon} href={link.href} target="_blank" rel="noopener" aria-label={link.label}>
                  <Icon name={link.icon} small />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
