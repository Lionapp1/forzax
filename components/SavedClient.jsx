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
      <PageHeader icon="i-bookmark" title="Kayıtlı haberler" description="Daha sonra okumak için kaydettiğiniz haberler." />
      {list.length ? (
        <div className="card listcard">{list.map(a => <NewsRow key={a.id} a={a} />)}</div>
      ) : (
        <>
          <div className="empty">
            <Icon name="i-bookmark" />
            <b>Henüz kayıtlı haberiniz bulunmuyor</b>
            Haber listesindeki yer imi simgesini kullanarak haber ekleyebilirsiniz.
          </div>
          <div className="section-h"><h2>Önerilen haberler</h2></div>
          <div className="cards3">{all.slice(0, 3).map(a => <ArticleCard key={a.id} a={a} />)}</div>
        </>
      )}
    </>
  );
}
