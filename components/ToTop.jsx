"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <button type="button" className={"totop" + (show ? " show" : "")} aria-label="Yukarı çık"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <Icon name="i-arrow" />
    </button>
  );
}
