import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "../lib/site";
import { WhatsAppIcon } from "./BrandIcons";
import Modal from "./Modal";
import { Reveal } from "./Reveal";

const PROJECTS = [
  { img: "/images/hero-exterior.webp", title: "The Dream House", cat: "Exterior", location: "Contemporary architecture", wide: true, description: "Clean architectural lines, natural wood and a seamless connection to the outdoors. A vision of a home that feels open, calm and entirely your own." },
  { img: "/images/living.webp", title: "Grand Living", cat: "Living", location: "Warmth in every detail", wide: false, description: "Soft neutrals meet statement lighting, natural textures and beautifully considered storage. An inviting setting for everyday living and special occasions." },
  { img: "/images/kitchen.webp", title: "Slate & Brass", cat: "Kitchen", location: "A kitchen, thoughtfully planned", wide: false, description: "A rich material palette paired with practical modular storage. A kitchen designed to make cooking, gathering and everyday life feel effortless." },
  { img: "/images/wardrobe.webp", title: "The Sage Collection", cat: "Wardrobe", location: "A place for everything", wide: false, description: "Quiet colours, elegant hardware and a home for every essential. Fitted wardrobe possibilities, made to work with your space and your routine." },
  { img: "/images/bedroom.webp", title: "The Quiet Suite", cat: "Bedroom", location: "Your personal retreat", wide: false, description: "Layered fabrics, warm wood and gentle lighting. A bedroom concept that balances a beautiful first impression with lasting everyday comfort." },
  { img: "/images/office.webp", title: "The Private Lounge", cat: "Office", location: "Room to think differently", wide: false, description: "Dark wood, tactile finishes and a considered balance of work and relaxation. A private corner with personality and purpose." },
];

const FILTERS = ["All", "Exterior", "Living", "Kitchen", "Wardrobe", "Bedroom", "Office"];

function TiltCard({ p, wide, delay, onOpen }: { p: (typeof PROJECTS)[0]; wide: boolean; delay: number; onOpen: (project: (typeof PROJECTS)[0]) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sRy = useSpring(ry, { stiffness: 180, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * 10);
    ry.set(px * 12);
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onOpen(p)}
      aria-label={`View ${p.title} design`}
      aria-haspopup="dialog"
      layout
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: sRx, rotateY: sRy, transformPerspective: 1100 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative min-w-0 cursor-pointer text-left ${wide ? "sm:col-span-2 sm:row-span-2" : ""}`}
    >
      {/* 3d base shadow plate */}
      <div className="absolute inset-0 translate-z-[-22px] scale-[1.03] rounded-3xl bg-gradient-to-br from-gold/25 to-bronze/10 blur-md transition-all duration-500 group-hover:translate-z-[-26px] group-hover:blur-lg" />

      <div
        className="sheen relative h-64 overflow-hidden rounded-3xl border border-line/80 bg-panel transition-colors duration-500 group-hover:border-gold/50 sm:h-full sm:min-h-[270px]"
        style={{ transform: "translateZ(2px)" }}
      >
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          decoding="async"
          srcSet={`${p.img.replace(".webp", "-sm.webp")} 720w, ${p.img} ${p.cat === "Exterior" || p.cat === "Living" ? 1920 : 1200}w`}
          sizes={wide ? "(min-width: 1024px) 65vw, (min-width: 640px) 90vw, 90vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/15 to-transparent" />

        {/* category chip */}
        <span className="absolute left-4 top-4 rounded-full border border-gold-2/40 bg-noir/60 px-3.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.28em] text-gold-2 backdrop-blur-md">
          {p.cat}
        </span>

        {/* hover arrow */}
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-noir opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>

        {/* caption */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <div>
            <p className="font-display text-xl font-semibold text-ivory sm:text-2xl">{p.title}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-mute">{p.location}</p>
          </div>
          <div className="hidden h-9 w-16 overflow-hidden rounded-xl border border-gold/25 sm:block">
            <div className="h-full w-full bg-[repeating-linear-gradient(135deg,rgba(216,178,110,.35)_0_6px,transparent_6px_12px)] opacity-80" />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<(typeof PROJECTS)[0] | null>(null);
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <section id="projects" className="relative bg-coal py-28 sm:py-36">
      <div className="glow-orb right-[-15%] top-[10%] h-[30rem] w-[30rem] bg-gold/10" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.4em] text-gold">
                <span className="hairline w-10" /> 02 — The Works
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
                Selected <span className="italic gold-text">Inspirations</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-xs text-sm leading-relaxed text-mute">
              A glimpse of the moods, materials and possibilities we can explore for your home. Select a space to discover more.
            </p>
          </Reveal>
        </div>

        {/* filters */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter design inspirations">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                type="button"
                aria-pressed={filter === f}
                className={`rounded-full border px-5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.22em] transition-all duration-300 ${
                  filter === f
                    ? "border-gold bg-gradient-to-r from-bronze via-gold to-gold-2 text-noir shadow-[0_10px_30px_-8px_rgba(216,178,110,.5)]"
                    : "border-line bg-panel/60 text-mute hover:border-gold/50 hover:text-gold-2"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* grid */}
        <motion.div layout className="mt-12 grid auto-rows-[280px] grid-cols-1 gap-5 sm:grid-cols-2 sm:auto-rows-[260px] lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <TiltCard key={p.title} p={p} wide={p.wide && filter === "All"} delay={i * 0.04} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-5 text-[10px] leading-5 tracking-wide text-mute/80">Illustrative design concepts. Your materials, layout and finishes are tailored to your project.</p>
        <p className="sr-only" role="status" aria-live="polite">{visible.length} design inspirations shown</p>
      </div>
      <Modal open={selected !== null} onClose={() => setSelected(null)} titleId="project-title">
        {selected && <div className="grid md:grid-cols-[1.2fr_1fr]">
          <img src={selected.img} alt={selected.title} className="aspect-[4/3] h-full max-h-[65dvh] w-full object-cover md:aspect-auto md:min-h-[440px]" />
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="eyebrow">{selected.cat} / Design inspiration</p>
            <h2 id="project-title" className="mt-4 font-display text-4xl text-ivory">{selected.title}</h2>
            <p className="mt-5 text-sm leading-7 text-mute">{selected.description}</p>
            <a href={whatsappUrl(`Hello Royal Raje Interior! I liked the ${selected.title} ${selected.cat.toLowerCase()} inspiration on your website. I'd like to discuss a similar space for my home.`)} target="_blank" rel="noopener noreferrer" className="gold-button mt-7"><WhatsAppIcon className="size-4" /> Discuss a similar space <ArrowUpRight className="ml-auto size-4" /></a>
            <p className="mt-4 text-[10px] leading-5 text-mute">An illustrative concept, personalised to your space, preferences and budget.</p>
          </div>
        </div>}
      </Modal>
    </section>
  );
}
