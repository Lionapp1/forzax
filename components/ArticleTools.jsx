"use client";

import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { useApp } from "./Providers";

export default function ArticleTools({ id }) {
  const { toast } = useApp();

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
      <BookmarkButton id={id} />
      <button type="button" className="btn" id="sharebtn" onClick={share}>
        <Icon name="i-share" small /> Paylaş
      </button>
    </div>
  );
}
