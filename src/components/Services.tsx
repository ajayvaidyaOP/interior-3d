import { Sofa, Hammer, DoorClosed, Lamp, Paintbrush, Sparkles, ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "../lib/site";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    icon: Sofa,
    no: "01",
    title: "Luxury Interior",
    desc: "Full turnkey interiors — living rooms, dining and lounges with layered light, texture and marble-spun attention to detail.",
    tags: ["Living", "Dining", "Lounge"],
  },
  {
    icon: Hammer,
    no: "02",
    title: "Modular Furniture",
    desc: "Precision-built modular units — wardrobes, racks, beds and TV units calibrated to the inch for everyday ease.",
    tags: ["Wardrobes", "Beds", "TV Units"],
  },
  {
    icon: DoorClosed,
    no: "03",
    title: "Wardrobe Systems",
    desc: "Fitted wardrobe possibilities, with considered internal layouts, elegant hardware and finishes chosen with you.",
    tags: ["Fitted", "Soft-close", "Personalised"],
  },
  {
    icon: Lamp,
    no: "04",
    title: "Lighting & Ceilings",
    desc: "False ceilings, recessed lighting and ambient glow architecture that turns a room into a mood.",
    tags: ["False Ceiling", "Recessed", "Ambient"],
  },
  {
    icon: Paintbrush,
    no: "05",
    title: "Paint & Finishing",
    desc: "Super-matte paint, skirting, detailing and styling that finish every home like a couture fit.",
    tags: ["Paint", "Skirting", "Styling"],
  },
  {
    icon: Sparkles,
    no: "06",
    title: "Dream House Turnkey",
    desc: "A considered plan from the empty shell to the finishing touches, with your project scope agreed from the beginning.",
    tags: ["Turnkey", "Personal", "Considered"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-noir py-28 sm:py-36">
      <div className="glow-orb left-[-12%] top-[30%] h-[28rem] w-[28rem] bg-bronze/15" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.4em] text-gold">
              <span className="hairline w-10" /> 03 — Services
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
              Crafted in <span className="italic gold-text">details</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mute">
              A full suite of luxury design disciplines — one studio, one craftsmanship standard,
              zero hand-offs from shell to styling.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={(i % 3) * 0.1}>
              <a href={whatsappUrl(`Hello Royal Raje Interior! I would like to discuss your ${s.title.toLowerCase()} service for my space.`)} target="_blank" rel="noopener noreferrer" aria-label={`Discuss ${s.title} on WhatsApp`} className="sheen group relative flex h-full flex-col rounded-2xl border border-line bg-panel/70 p-7 transition-[transform,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/50">
                <div className="flex items-start justify-between">
                  {/* extruded coin */}
                  <div className="relative">
                    <div className="absolute inset-0 translate-y-1.5 rounded-full bg-bronze/50" />
                    <div className="absolute inset-0 translate-y-0.5 rounded-full bg-gold/40" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold-2/50 bg-gradient-to-br from-panel to-coal shadow-[0_12px_30px_-6px_rgba(216,178,110,.4)] transition-transform duration-500 group-hover:-translate-y-1.5">
                      <s.icon className="h-6 w-6 text-gold" />
                    </div>
                  </div>
                  <span className="font-display text-3xl font-bold text-outline opacity-70">{s.no}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ivory">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{s.desc}</p>
                <span className="mt-6 flex items-center justify-between border-t border-gold/15 pt-4 text-[10px] font-semibold uppercase tracking-[.16em] text-gold">Let's explore this <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-.5 group-hover:translate-x-.5" /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
