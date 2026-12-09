export default function Icon({ name, small = false, className = "" }) {
  const cls = ["ic", small ? "ic-sm" : "", className].filter(Boolean).join(" ");
  return (
    <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
      <use href={"#" + name} />
    </svg>
  );
}
