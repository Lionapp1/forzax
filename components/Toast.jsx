"use client";

import { useApp } from "./Providers";

export default function Toast() {
  const { toastMsg } = useApp();
  return <div className={"toast" + (toastMsg ? " show" : "")} role="status" aria-live="polite">{toastMsg}</div>;
}
