import ReelsClient from "../../components/ReelsClient";

export const metadata = {
  title: "Reels",
  description: "ForzaX Reels: Galatasaray marşları, maç özetleri ve gündem videoları dikey akışta.",
  alternates: { canonical: "/reels" }
};

export default function ReelsPage() {
  return <ReelsClient />;
}
