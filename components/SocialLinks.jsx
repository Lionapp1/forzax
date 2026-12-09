import Icon from "./Icon";

const LINKS = [
  { icon: "i-instagram", label: "Instagram", href: "https://www.instagram.com/forzagundem/" },
  { icon: "i-threads", label: "Threads", href: "https://www.threads.com/@forzagundem" }
];

export default function SocialLinks() {
  return (
    <div className="social">
      {LINKS.map(l => (
        <a key={l.icon} href={l.href} target="_blank" rel="noopener" aria-label={l.label + " – forzagundem"}>
          <Icon name={l.icon} /> {l.label}
        </a>
      ))}
    </div>
  );
}
