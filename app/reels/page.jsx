import { REELS } from "../../lib/reels";
import VideoReels from "../../components/VideoReels";

export const metadata = {
  title: "Reels",
  description: "ForzaX Reels: Galatasaray videolarını dikey akışta kaydırarak izleyin.",
  alternates: { canonical: "/reels" }
};

export default function ReelsPage() {
  return <VideoReels videos={REELS} />;
}
