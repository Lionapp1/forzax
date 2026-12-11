"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { getProfile, subscribeProfile } from "../lib/profile";

export default function Composer() {
  const [name, setName] = useState("ForzaX Oyuncusu");
  useEffect(() => {
    const read = () => setName(getProfile().name);
    read();
    return subscribeProfile(read);
  }, []);

  return (
    <div className="composer">
      <Link className="composer-avatar" href="/profil" aria-label="Profilim">
        {name.charAt(0).toLocaleUpperCase("tr")}
      </Link>
      <Link className="composer-box" href="/sohbet">
        <Icon name="i-sparkle" small /> Asistana sor: build, counter, eşya…
      </Link>
      <div className="composer-actions">
        <Link href="/kahramanlar" aria-label="Kahraman keşfet"><Icon name="i-camera" /></Link>
        <Link href="/esyalar" aria-label="Eşyalar"><Icon name="i-grid" /></Link>
        <Link href="/reels" aria-label="Reels"><Icon name="i-play" /></Link>
      </div>
    </div>
  );
}
