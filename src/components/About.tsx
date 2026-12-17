import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import Crest from "./Crest";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-noir py-28 sm:py-36">
      <div className="glow-orb left-[-12%] top-0 h-[26rem] w-[26rem] bg-gold/12" />
      <div className="glow-orb bottom-[-30%] right-[-10%] h-[30rem] w-[30rem] bg-bronze/20" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* left — copy */}
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.4em] text-gold">
                <span className="hairline w-10" /> 01 — About the Hub
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[3.4rem]">
                We don't just design rooms.
                <span className="gold-text block italic">We curate homes.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-mute">
                Based in Talekar Nagar, Charholi, Royal Raje Interior brings together
                thoughtful interior design and made-to-fit modular furniture. Every space
                starts with one simple idea: it should feel as good as it looks.
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="mt-5 max-w-md text-sm leading-7 text-mute">From the first material sample to the final fitted detail, we believe in personal conversations, considered choices and a home that reflects you.</p>
              <a href="#process" className="mt-6 inline-flex min-h-11 items-center gap-3 border-b border-gold/40 text-xs font-semibold text-gold">Discover our approach <ArrowUpRight className="size-4" /></a>
            </Reveal>

            <Reveal delay={0.34}>
              <p className="mt-8 font-display text-2xl italic text-gold-2/90">
                "Good design is personal. So is our approach."
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.35em] text-mute">
                The Royal Raje philosophy
              </p>
            </Reveal>
          </div>

          {/* right — 3D stack */}
          <div className="relative mx-auto hidden h-[560px] w-full max-w-md perspective-[1200px] sm:block">
            {/* glow */}
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[90px]" />
            {/* crest backplate */}
            <motion.div style={{ y: reducedMotion ? 0 : y2 }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Crest className="h-48 w-auto opacity-[0.16]" />
            </motion.div>
            {/* bedroom card — back */}
            <motion.div style={{ y: reducedMotion ? 0 : y1 }} className="absolute left-2 top-10 w-56">
              <div className="rotate-[-7deg] rounded-2xl border border-white/10 bg-panel/70 p-2.5 shadow-[0_25px_55px_-15px_rgba(0,0,0,.8)] backdrop-blur-sm">
                <img src="/images/bedroom-sm.webp" alt="Warm wood and soft linen bedroom inspiration" loading="lazy" decoding="async" width="720" height="540" className="h-44 w-full rounded-xl object-cover" />
                <p className="px-1.5 pb-1 pt-2 font-display text-xs italic text-ivory/90">Master Suite</p>
              </div>
            </motion.div>
            {/* office card — front */}
            <motion.div style={{ y: reducedMotion ? 0 : y2 }} className="absolute bottom-2 right-2 w-52">
              <div className="rotate-[6deg] rounded-2xl border border-gold-2/25 bg-panel/80 p-2.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,.85)] backdrop-blur-md polaroid">
                <img src="/images/office-sm.webp" alt="Walnut and warm light home office inspiration" loading="lazy" decoding="async" width="720" height="720" className="h-40 w-full rounded-xl object-cover" />
                <p className="px-1.5 pb-1 pt-2 font-display text-xs italic text-ivory/90">Private Lounge</p>
              </div>
            </motion.div>
            {/* floating gold coin */}
            <motion.div style={{ y: reducedMotion ? 0 : y1 }} className="absolute right-10 top-2">
              <div className="animate-float-slow flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-gradient-to-br from-panel to-coal shadow-[0_0_35px_rgba(216,178,110,.35)]">
                <span className="font-display text-lg font-bold text-gold">RR</span>
                <span className="text-[6px] font-bold uppercase tracking-[0.2em] text-mute">Hub</span>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
