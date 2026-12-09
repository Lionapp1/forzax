export const GRAD = {
  "cover-gold": "linear-gradient(135deg,#c9961f,#f0c25a)",
  "cover-slate": "linear-gradient(135deg,#2c3139,#4a515c)",
  "cover-mix": "linear-gradient(135deg,#a4121c 60%,#f0c25a)"
};

export default function Thumb({ a }) {
  return <span className="thumb" style={{ background: GRAD[a.renk] || "linear-gradient(135deg,#7d0d14,#c3141f)" }}>GS</span>;
}
