import Icon from "./Icon";
import NewsRow from "./NewsRow";
import Freshness from "./Freshness";

export default function LiveSection({ items, at, n = 6 }) {
  if (!items.length) return null;
  return (
    <>
      <div className="section-h">
        <h2><Icon name="i-bolt" small /> Canlı akış</h2>
        <span className="meta">{at ? <Freshness at={at} /> : null}</span>
      </div>
      <div className="card listcard">
        {items.slice(0, n).map(a => <NewsRow key={a.id} a={a} />)}
      </div>
    </>
  );
}
