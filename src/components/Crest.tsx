export default function Crest({
  className = "",
  decorative = true,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src="/images/royal-raje-logo.svg"
      alt={decorative ? "" : "Royal Raje Interior - RR Interior Hub, Pune"}
      width="360"
      height="390"
      decoding="async"
      className={`shrink-0 object-contain ${className}`}
      draggable={false}
    />
  );
}
