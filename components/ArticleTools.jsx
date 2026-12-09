"use client";

import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { useApp } from "./Providers";

export default function ArticleTools({ id }) {
  const { serif, setSerif, fs, setFs, toast } = useApp();

  const share = async () => {
    const data = { title: document.title.split(" · ForzaX")[0], url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(data.url);
        toast("Bağlantı panoya kopyalandı");
      } else toast("Bağlantıyı adres çubuğundan kopyalayabilirsiniz");
    } catch (_) { /* kullanıcı paylaşımı iptal etti */ }
  };

  return (
    <div className="art-tools art">
      <div className="seg" aria-label="Yazı boyutu">
        <button type="button" data-step="-1" aria-label="Yazıyı küçült" onClick={() => setFs(v => Math.min(23, v - 1))}>A−</button>
        <button type="button" data-step="1" aria-label="Yazıyı büyüt" onClick={() => setFs(v => Math.max(15, v + 1))}>A+</button>
      </div>
      <button type="button" id="fontbtn" className={"iconbtn" + (serif ? " onfont" : "")}
        aria-label={serif ? "Kitap yazı tipini kapat" : "Kitap yazı tipini aç"} title="Kitap yazı tipi" onClick={() => setSerif(v => !v)}>
        <Icon name="i-type" />
      </button>
      <BookmarkButton id={id} />
      <button type="button" className="btn" id="sharebtn" onClick={share}>
        <Icon name="i-share" small /> Paylaş
      </button>
    </div>
  );
}
