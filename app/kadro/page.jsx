import Link from "next/link";
import { PLAYERS, STAFF, MANAGEMENT, GROUPS } from "../../lib/team";
import Icon from "../../components/Icon";

export const metadata = {
  title: "Kadro & Yönetim",
  description: "Galatasaray A takım kadrosu (fotoğraflı), teknik heyet ve yönetim kurulu: Başkan Dursun Özbek, teknik direktör Okan Buruk.",
  alternates: { canonical: "/kadro" }
};

function initials(name) {
  return name.split(" ").map(p => p.charAt(0)).slice(0, 2).join("");
}

function PlayerCard({ player }) {
  return (
    <article className="player-card">
      <span className="player-photo">
        {player.photo ? <img src={player.photo} alt={player.name} loading="lazy" decoding="async" /> : initials(player.name)}
        <b className="player-no">#{player.no}</b>
      </span>
      <span className="player-name">{player.name}</span>
      <small>{player.pos} · {player.nat}</small>
      {player.note && <em className="player-note">{player.note}</em>}
    </article>
  );
}

function PersonRow({ photo, name, role, big = false }) {
  return (
    <div className={"person-wide" + (big ? " big" : "")}>
      <span className="person-wide-photo">
        {photo ? <img src={photo} alt={name} loading="lazy" decoding="async" /> : initials(name)}
      </span>
      <span className="person-wide-text">
        <b>{name}</b>
        <small>{role}</small>
      </span>
    </div>
  );
}

export default function SquadPage() {
  const [headCoach, ...assistants] = STAFF;
  return (
    <>
      <section className="squad-hero" aria-labelledby="squad-title">
        <span className="tag">2026/27 Sezonu</span>
        <h1 id="squad-title">A Takım Kadrosu</h1>
        <p>Teknik direktörümüz Okan Buruk yönetimindeki sarı-kırmızılı kadronun tamamı; kaleciden forvete, kaptanından altyapı yıldızlarına.</p>
        <Link className="btn solid" href="/kesfet"><Icon name="i-news" small /> Son haberler</Link>
      </section>

      {GROUPS.map(group => {
        const list = PLAYERS.filter(p => p.group === group);
        return (
          <section key={group} aria-labelledby={`group-${group}`}>
            <div className="section-h">
              <h2 id={`group-${group}`}><Icon name="i-shield" small /> {group}</h2>
              <span className="note">{list.length} futbolcu</span>
            </div>
            <div className="player-grid">
              {list.map(p => <PlayerCard key={p.no} player={p} />)}
            </div>
          </section>
        );
      })}

      <section id="teknik-heyet" aria-labelledby="staff-title">
        <div className="section-h">
          <h2 id="staff-title"><Icon name="i-star" small /> Teknik Heyet</h2>
        </div>
        <PersonRow photo={headCoach.photo} name={headCoach.name} role={headCoach.role} big />
        <div className="staff-list">
          {assistants.map(s => <PersonRow key={s.name} photo={s.photo} name={s.name} role={s.role} />)}
        </div>
        <p className="note">Teknik ekibin tamamı ve destek kadrosu kulübün görevlendirmelerine göre güncellenir.</p>
      </section>

      <section id="yonetim" aria-labelledby="mgmt-title">
        <div className="section-h">
          <h2 id="mgmt-title"><Icon name="i-user" small /> Yönetim Kurulu</h2>
        </div>
        <div className="staff-list">
          {MANAGEMENT.map(m => <PersonRow key={m.name} photo={m.photo} name={m.name} role={m.role} big={m.role === "Başkan"} />)}
        </div>
        <p className="note">Başkan ve başkan yardımcıları; kulübün yönetim kurulu görev dağılımına göre listelenmiştir, değişiklikler oldukça güncellenir.</p>
      </section>
    </>
  );
}
