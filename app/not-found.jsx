import Link from "next/link";
import Icon from "../components/Icon";

export default function NotFound() {
  return (
    <div className="empty">
      <Icon name="i-news" />
      <b>Sayfa bulunamadı</b>
      <Link className="btn" href="/">Ana sayfaya dön</Link>
    </div>
  );
}
