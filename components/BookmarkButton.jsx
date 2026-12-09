"use client";

import { useApp } from "./Providers";
import Icon from "./Icon";

export default function BookmarkButton({ id }) {
  const { has, toggle } = useApp();
  const on = has(id);
  return (
    <button type="button" className="iconbtn bmark" aria-pressed={on} aria-label={on ? "Kayıtlı haberi kaldır" : "Haberi kaydet"}
      onClick={() => toggle(id)}>
      <Icon name={on ? "i-bookmark-f" : "i-bookmark"} small />
    </button>
  );
}
