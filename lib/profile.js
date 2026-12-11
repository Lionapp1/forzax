"use client";

const KEY = "forzax.profile";
export const PROFILE_EVENT = "forzax-profile-change";

export function getProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      name: typeof p.name === "string" && p.name.trim() ? p.name.trim() : "ForzaX Oyuncusu",
      favHero: typeof p.favHero === "string" ? p.favHero : ""
    };
  } catch (_) {
    return { name: "ForzaX Oyuncusu", favHero: "" };
  }
}

export function setProfile(patch) {
  try {
    const current = getProfile();
    localStorage.setItem(KEY, JSON.stringify({ ...current, ...patch }));
  } catch (_) {}
  try { window.dispatchEvent(new CustomEvent(PROFILE_EVENT)); } catch (_) {}
}

export function subscribeProfile(callback) {
  window.addEventListener(PROFILE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PROFILE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function profileHandle(name) {
  const slug = (name || "")
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i").replaceAll("ş", "s").replaceAll("ğ", "g")
    .replaceAll("ü", "u").replaceAll("ö", "o").replaceAll("ç", "c")
    .replace(/[^a-z0-9]+/g, "");
  return "@" + (slug || "forzaxoyuncusu");
}
