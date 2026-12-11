import Link from "next/link";
import { Cover, Tag } from "./ArticleBits";
import TimeAgo from "./TimeAgo";
import PostActions from "./PostActions";

export default function PostCard({ article, first = false }) {
  const Heading = first ? "h1" : "h2";
  return (
    <article className="post-card">
      <header className="post-head">
        <span className="post-avatar" aria-hidden="true">FX</span>
        <span className="post-author">
          <b>ForzaX</b>
          <small>{article.source ? `${article.source} · ` : ""}<TimeAgo date={article.date} /></small>
        </span>
        <Tag a={article} />
      </header>
      <Link className="post-media" href={"/haber/" + article.id} aria-label={article.title}>
        <Cover a={article} />
      </Link>
      <div className="post-body">
        <PostActions article={article} />
        <Link className="post-title-link" href={"/haber/" + article.id}>
          <Heading>{article.title}</Heading>
        </Link>
        <p>{article.dek}</p>
      </div>
    </article>
  );
}
