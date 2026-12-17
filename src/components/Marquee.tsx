import { Crown } from "lucide-react";

const ITEMS = [
  "Luxury Interior",
  "Modular Furniture",
  "Wardrobe Care",
  "False Ceiling",
  "Turnkey Execution",
  "Dream Homes",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="relative z-10 overflow-hidden border-y border-line/70 bg-coal py-5">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8">
                <span className="font-display text-xl italic text-ivory/85 sm:text-2xl">{item}</span>
                <Crown className="h-4 w-4 text-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-noir to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-noir to-transparent" />
    </div>
  );
}
