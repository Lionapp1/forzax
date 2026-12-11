import ProfileClient from "../../components/ProfileClient";
import { HEROES } from "../../lib/heroes";
import { ITEMS } from "../../lib/items";

export const metadata = {
  title: "Profil",
  description: "ForzaX profilin: favori kahramanın, beğenilerin, kaydedilenler ve uygulama ayarları.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/profil" }
};

export default function ProfilePage() {
  const heroesLite = HEROES.map(h => ({
    slug: h.slug,
    name: h.name,
    image: h.image || null,
    gradient: h.gradient,
    strength: h.strengths?.[0] || ""
  }));
  return <ProfileClient heroesLite={heroesLite} heroCount={HEROES.length} itemsCount={ITEMS.length} />;
}
