import ProfileClient from "../../components/ProfileClient";
import { PLAYERS, playerSlug } from "../../lib/team";

export const metadata = {
  title: "Profil",
  description: "ForzaX profilin: favori futbolcun, beğenilerin, kaydedilenler ve uygulama ayarları.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/profil" }
};

export default function ProfilePage() {
  const playersLite = PLAYERS.map(p => ({
    slug: playerSlug(p.name),
    name: p.name,
    photo: p.photo || null,
    pos: p.pos,
    nat: p.nat
  }));
  return <ProfileClient playersLite={playersLite} playerCount={PLAYERS.length} />;
}
