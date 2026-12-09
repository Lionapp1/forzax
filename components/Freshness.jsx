"use client";

import { useEffect, useState } from "react";
import { ago } from "../lib/format";

export default function Freshness({ at }) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!at) return;
    const update = () => setText(ago(at));
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, [at]);
  return text ? <span> · {text} güncellendi</span> : null;
}
