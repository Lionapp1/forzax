import { ALL } from "../../lib/news";
import SavedClient from "../../components/SavedClient";

export const metadata = { title: "Kayıtlılar" };

export default function SavedPage() {
  return <SavedClient all={ALL} />;
}
