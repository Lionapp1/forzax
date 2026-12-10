import Icon from "./Icon";
import SocialLinks from "./SocialLinks";

export default function SidePanel() {
  return (
    <aside className="side">
      <div className="panel">
        <div className="ph"><Icon name="i-share" /> Bizi takip edin</div>
        <SocialLinks />
        <p className="note">Instagram ve Threads&apos;te @forzagundem hesabını takip edebilirsiniz.</p>
      </div>
    </aside>
  );
}
