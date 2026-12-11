"use client";

import { useRouter } from "next/navigation";
import Icon from "./Icon";

export default function ArticleBack({ fallbackHref = "/" }) {
  const router = useRouter();

  const goBack = () => {
    let inApp = false;
    try { inApp = sessionStorage.getItem("forzax.inapp") === "1"; } catch (_) {}
    if (inApp) router.back();
    else router.replace(fallbackHref);
  };

  return (
    <button type="button" className="art-back" onClick={goBack} aria-label="Geri dön">
      <Icon name="i-back" small /> Geri
    </button>
  );
}
