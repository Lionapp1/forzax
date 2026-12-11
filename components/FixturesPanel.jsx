import Link from "next/link";
import { UPCOMING } from "../lib/standings";
import Icon from "./Icon";

export default function FixturesPanel() {
  return (
    <section className="panel" aria-labelledby="fixtures-title">
      <div className="ph" id="fixtures-title">
        <Icon name="i-cal" /> Yaklaşan karşılaşmalar
        <Link className="link" href="/fikstur">Fikstür & Puan Durumu<Icon name="i-chevron" small /></Link>
      </div>
      <div className="fixt">
        {UPCOMING.map(m => (
          <div className="frow" key={m.who}>
            <div className="fdate"><b>{m.gun}</b><span>{m.ay}</span></div>
            <div className="who">{m.who}<small>{m.note}</small></div>
          </div>
        ))}
      </div>
      <p className="note">Tarihler haber kaynaklarına göre derlenmiştir; değişebilir.</p>
    </section>
  );
}
