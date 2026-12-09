"use client";

import Link from "next/link";
import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { CATS } from "../lib/articles";
import Thumb from "./Thumb";
import TimeAgo from "./TimeAgo";

export default function NewsRow({ a, highlight = "" }) {
  let title = a.title;
  if (highlight) {
    const i = title.toLocaleLowerCase("tr").indexOf(highlight.toLocaleLowerCase("tr"));
    if (i >= 0) title = <>{title.slice(0, i)}<mark>{title.slice(i, i + highlight.length)}</mark>{title.slice(i + highlight.length)}</>;
  }
  const label = a.live
    ? <><Icon name="i-bolt" small /> Canlı · {a.source || CATS[a.cat].ad}</>
    : CATS[a.cat].ad;

  return (
    <div className="row">
      <Link className="rlink" href={"/haber/" + a.id}>
        <Thumb a={a} />
        <div className="t">
          <h3>{title}</h3>
          <div className="meta">
            <span>{label}</span>
            <span><Icon name="i-clock" small /> <TimeAgo date={a.date} /></span>
          </div>
        </div>
      </Link>
      <BookmarkButton id={a.id} />
    </div>
  );
}
