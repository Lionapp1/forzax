import { permanentRedirect } from "next/navigation";

export default async function SearchRedirectPage({ searchParams }) {
  const { q } = await searchParams;
  const query = typeof q === "string" && q.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
  permanentRedirect(`/kahramanlar${query}`);
}
