"use client";

import { useApp } from "./Providers";
import Icon from "./Icon";
import NewsRow from "./NewsRow";
import ArticleCard from "./ArticleCard";
import { PageHeader } from "./ArticleBits";

export default function SavedClient({ all }) {
  const { bookmarks } = useApp();
  const list = all.filter(a => bookmarks.indexOf(a.id) >= 0);

  return (
    <>
      <PageHeader icon="i-bookmark" title="Kayıtlılar" description="Daha sonra okumak için ayırdığın haberler." />
      {list.length ? (
        <div className="card listcard">{list.map(a => <NewsRow key={a.id} a={a} />)}</div>
      ) : (
        <>
          <div className="empty">
            <Icon name="i-bookmark" />
            <b>Henüz kayıt yok</b>
            Haberin yanındaki yer imi simgesine dokun.
          </div>
          <div className="section-h"><h2>Bunlara göz at</h2></div>
          <div className="cards3">{all.slice(0, 3).map(a => <ArticleCard key={a.id} a={a} />)}</div>
        </>
      )}
    </>
  );
}
