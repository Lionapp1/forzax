"use client";

// VAPID acik anahtari (herkese acik; gizli anahtar yalnizca GitHub Secret VAPIDKEY'de)
export const VAPID_PUBLIC_KEY = "BK3eDuCNFSiON2itahj-1Gif2LmAgxiQB3bfi91AdS89RhxvIfppTSF1hybumO14UM33K_hPp_TvE_K-41O5Hzk";

const SB_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.next_public_supabase_url || "https://uojlggrggfamzypwqxfn.supabase.co").trim().replace(/\s+/g, "").replace(/\/+$/, "");
const SB_ANON = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.next_public_supabase_anon_key || "sb_publishable_LDgojJT6g82kctRVAHb3VQ_gVn_bFn-").trim().replace(/\s+/g, "");

export function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(base64);
  const output = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) output[i] = raw.charCodeAt(i);
  return output;
}

export async function saveSubscription(subscription) {
  if (!SB_URL || !SB_ANON || !subscription) return false;
  try {
    const keys = subscription.toJSON().keys || {};
    const res = await fetch(`${SB_URL}/rest/v1/subscriptions`, {
      method: "POST",
      headers: {
        apikey: SB_ANON,
        Authorization: `Bearer ${SB_ANON}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify({ endpoint: subscription.endpoint, p256dh: keys.p256dh, auth: keys.auth })
    });
    return res.ok;
  } catch (_) {
    return false;
  }
}

export async function deleteSubscription(endpoint) {
  if (!SB_URL || !SB_ANON || !endpoint) return;
  try {
    await fetch(`${SB_URL}/rest/v1/subscriptions?endpoint=eq.${encodeURIComponent(endpoint)}`, {
      method: "DELETE",
      headers: { apikey: SB_ANON, Authorization: `Bearer ${SB_ANON}` }
    });
  } catch (_) {}
}
