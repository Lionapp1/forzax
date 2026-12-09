import Link from "next/link";
import { Tag, Meta, Cover } from "./ArticleBits";

export default function ArticleCard({ a }) {
  return (
    <Link className="card scard" href={"/haber/" + a.id}>
      <Cover a={a} />
      <div className="cbody">
        <Tag a={a} />
        <h3>{a.title}</h3>
        <p>{a.dek}</p>
        <Meta a={a} />
      </div>
    </Link>
  );
}
