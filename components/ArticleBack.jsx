"use client";

import { useRouter } from "next/navigation";
import Icon from "./Icon";

export default function ArticleBack({ fallbackHref = "/" }) {
  const router = useRouter();

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push(fallbackHref);
  };

  return (
    <button type="button" className="art-back" onClick={goBack} aria-label="Geri dön">
      <Icon name="i-back" small /> Geri
    </button>
  );
}
