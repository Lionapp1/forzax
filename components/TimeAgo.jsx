"use client";

import { useEffect, useState } from "react";
import { ago } from "../lib/format";

/** İlk boyama sunucuda yapıldığı için göreli zamanı yalnızca tarayıcıda hesapla. */
export default function TimeAgo({ date }) {
  const [text, setText] = useState("");
  useEffect(() => setText(ago(date)), [date]);
  return <>{text}</>;
}
