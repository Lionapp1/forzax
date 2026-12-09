"use client";

import { useApp } from "./Providers";

export default function ArticleBody({ children }) {
  const { serif, fs } = useApp();
  return <article className={"art-body" + (serif ? "" : " sans")} style={{ fontSize: fs + "px" }}>{children}</article>;
}
