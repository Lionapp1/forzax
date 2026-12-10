import Link from "next/link";
import Icon from "./Icon";
import { mins } from "../lib/format";
import TimeAgo from "./TimeAgo";
import { CATS } from "../lib/articles";

export function Tag({ a }) {
  return <span className={"tag " + (a.badgeCls || "")}>{a.badge || CATS[a.cat].ad}</span>;
}

export function Meta({ a }) {
  return (
    <div className="meta">
      <span><Icon name="i-clock" small /> <TimeAgo date={a.date} /></span>
      <span>{mins((a.body || []).join(" "))} dk okuma süresi</span>
    </div>
  );
}

export function Cover({ a, className = "" }) {
  const label = a.live ? `Canlı haber · ${a.source || "ForzaX"}` : `${CATS[a.cat].ad} haberi`;
  return (
    <div className={"cover " + (a.renk || "") + " " + className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 230 140 60l120 120 180-150v300H-20z" fill="rgba(255,255,255,.07)" />
        <path d="M-20 260 120 130l130 110 170-160" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="3" />
      </svg>
      <span className="wordmark" aria-hidden="true">Forza<span className="wordmark-x">X</span></span>
      <span className="cap"><Icon name="i-shield" /> {label}</span>
    </div>
  );
}

export function PageHeader({ icon, title, description }) {
  return (
    <div className="pageh">
      <span className="lead-ic"><Icon name={icon} /></span>
      <div><h1>{title}</h1><p>{description}</p></div>
    </div>
  );
}

export function Chips({ current }) {
  return (
    <div className="chiprow" aria-label="Kategoriler">
      <LinkChip href="/kesfet" on={current === "tumu"} icon="i-grid">Tüm haberler</LinkChip>
      {Object.keys(CATS).map(k => (
        <LinkChip key={k} href={"/kategori/" + k} on={current === k} icon={CATS[k].ikon}>{CATS[k].ad}</LinkChip>
      ))}
    </div>
  );
}

function LinkChip({ href, on, icon, children }) {
  return <Link className={"chip" + (on ? " on" : "")} href={href}>{icon && <Icon name={icon} small />}{children}</Link>;
}
