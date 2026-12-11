import SettingsClient from "../../components/SettingsClient";
import { PLAYERS, playerSlug } from "../../lib/team";

export const metadata = {
  title: "Ayarlar",
  description: "ForzaX ayarları: hesabın, favori futbolcun, tema ve yazı tercihlerin, bildirimler ve verilerin.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/ayarlar" }
};

export default function SettingsPage() {
  const playersLite = PLAYERS.map(p => ({
    slug: playerSlug(p.name),
    name: p.name,
    photo: p.photo || null,
    pos: p.pos,
    nat: p.nat
  }));
  return <SettingsClient playersLite={playersLite} playerCount={PLAYERS.length} />;
}
