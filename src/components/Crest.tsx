export default function Crest({
  className = "",
  decorative = true,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src="/images/royal-raje-crest.png"
      alt={decorative ? "" : "Royal Raje Interior - RR Interior Hub, Pune"}
      width="120"
      height="120"
      decoding="async"
      className={`shrink-0 rounded-full object-contain ${className}`}
      draggable={false}
    />
  );
}
