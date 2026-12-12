import Link from "next/link";
import { getTransfers, transferStatus } from "../../lib/transfers";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Transferler",
  description: "Galatasaray 2026/27 transferleri: gelenler, gidenler, kiralar ve bonservis bilgileri canlı veriyle.",
  alternates: { canonical: "/transferler" }
};

function feeValue(fee) {
  const m = String(fee || "").replace(/\./g, "").match(/(\d+)/);
  return m ? Number(m[1]) : 0;
}

function Section({ id, title, icon, list, incoming }) {
  if (!list.length) return null;
  return (
    <section aria-labelledby={id}>
      <div className="section-h">
        <h2 id={id}><Icon name={icon} small /> {title}</h2>
        <span className="note">{list.length} transfer</span>
      </div>
      <div className="tr-list">
        {list.map(t => (
          <div className="tr-row" key={t.id}>
            <span className="tr-no">{t.no ? `#${t.no}` : "—"}</span>
            <span className="tr-main">
              <b>{t.player}</b>
              <small>{incoming ? `${t.club} → Galatasaray` : `Galatasaray → ${t.club}`}{t.date_text ? ` · ${t.date_text}` : ""}</small>
            </span>
            <span className="tr-status">{transferStatus(t)}{t.fee && !/free|undisclosed|contract/i.test(t.fee) && t.kind !== "loan_in" && t.kind !== "loan_out" ? "" : ""}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function TransfersPage() {
  const transfers = await getTransfers();
  const byKind = k => transfers.filter(t => t.kind === k);
  const ins = byKind("in");
  const loanIns = byKind("loan_in");
  const outs = byKind("out");
  const loanOuts = byKind("loan_out");
  const spend = ins.reduce((sum, t) => sum + feeValue(t.fee), 0);
  const earn = outs.reduce((sum, t) => sum + feeValue(t.fee), 0);
  const fmtEuro = n => (n >= 1e6 ? `€${(n / 1e6).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}M` : n ? `€${n.toLocaleString("tr-TR")}` : "—");

  return (
    <>
      <section className="squad-hero" aria-labelledby="transfers-title">
        <span className="tag">2026/27 Sezonu</span>
        <h1 id="transfers-title">Transferler</h1>
        <p>Galatasaray’ın bu sezonki tüm transfer hareketleri: gelenler, gidenler ve kiralar — bonservis ve durum bilgisiyle, canlı veriyle güncellenir.</p>
        <Link className="btn solid" href="/kategori/transfer"><Icon name="i-news" small /> Transfer haberleri</Link>
      </section>

      <div className="tr-summary">
        <span><b>{ins.length}</b><small>Gelen transfer</small></span>
        <span><b>{loanIns.length}</b><small>Kiralık gelen</small></span>
        <span><b>{outs.length}</b><small>Giden transfer</small></span>
        <span><b>{loanOuts.length}</b><small>Kiralık giden</small></span>
        <span><b>{fmtEuro(spend)}</b><small>Toplam bonservis</small></span>
        {earn > 0 && <span><b>{fmtEuro(earn)}</b><small>Bonservis geliri</small></span>}
      </div>

      <Section id="tr-in" title="Gelen Transferler" icon="i-arrow" list={ins} incoming />
      <Section id="tr-loanin" title="Kiralık Gelenler" icon="i-arrow" list={loanIns} incoming />
      <Section id="tr-out" title="Giden Transferler" icon="i-swaps" list={outs} incoming={false} />
      <Section id="tr-loanout" title="Kiralık Gidenler" icon="i-swaps" list={loanOuts} incoming={false} />

      <p className="note">Veriler açık kaynaklardan (Wikipedia transfer tabloları) derlenir; kesin bilgiler için kulüp açıklamaları esas alınır.</p>
    </>
  );
}
