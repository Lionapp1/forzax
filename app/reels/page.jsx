import { REELS } from "../../lib/reels";
import VideoReels from "../../components/VideoReels";

export const metadata = {
  title: "Reels",
  description: "ForzaX Reels: Galatasaray marşları, maç özetleri ve gündem videoları tam ekran dikey akışta.",
  alternates: { canonical: "/reels" }
};

export default function ReelsPage() {
  return <VideoReels videos={REELS} />;
}
