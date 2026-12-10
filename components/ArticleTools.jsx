"use client";

import Icon from "./Icon";
import BookmarkButton from "./BookmarkButton";
import { useApp } from "./Providers";

export default function ArticleTools({ id }) {
  const { toast } = useApp();

  const openShare = build => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title.split(" · ForzaX")[0]);
    window.open(build(url, title), "_blank", "noopener,noreferrer,width=640,height=560");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast("Bağlantı panoya kopyalandı");
    } catch (_) {
      toast("Bağlantıyı adres çubuğundan kopyalayabilirsiniz");
    }
  };

  return (
    <div className="art-tools art">
      <BookmarkButton id={id} />
      <button type="button" className="iconbtn" aria-label="X'te paylaş" onClick={() => openShare((url, title) => `https://twitter.com/intent/tweet?text=${title}&url=${url}`)}>
        <Icon name="i-x" small />
      </button>
      <button type="button" className="iconbtn" aria-label="Facebook'ta paylaş" onClick={() => openShare(url => `https://www.facebook.com/sharer/sharer.php?u=${url}`)}>
        <Icon name="i-facebook" small />
      </button>
      <button type="button" className="iconbtn" aria-label="WhatsApp'ta paylaş" onClick={() => openShare((url, title) => `https://wa.me/?text=${title}%20${url}`)}>
        <Icon name="i-whatsapp" small />
      </button>
      <button type="button" className="iconbtn" aria-label="Telegram'da paylaş" onClick={() => openShare((url, title) => `https://t.me/share/url?url=${url}&text=${title}`)}>
        <Icon name="i-telegram" small />
      </button>
      <button type="button" className="iconbtn" aria-label="Bağlantıyı kopyala" onClick={copyLink}>
        <Icon name="i-link" small />
      </button>
    </div>
  );
}
