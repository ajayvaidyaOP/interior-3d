import { useRef } from "react";
import {
  motion,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { whatsappUrl } from "../lib/site";
import { WhatsAppIcon } from "./BrandIcons";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.025, 1.08]);

  return (
    <section
      id="home"
      ref={ref}
      className="hero-section grain relative flex min-h-[720px] flex-col overflow-hidden bg-noir perspective-[1500px] lg:min-h-[min(920px,100svh)]"
    >
      {/* ------- background ------- */}
      <motion.div style={{ y: reducedMotion ? 0 : bgY, scale: reducedMotion ? 1 : scale }} className="absolute inset-0">
        <img
          src="/images/living.webp"
          srcSet="/images/living-sm.webp 720w, /images/living.webp 1920w"
          sizes="100vw"
          alt="Warm, light-filled living room with a crystal chandelier and bespoke furniture"
          width="1920"
          height="1440"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir/95 via-noir/75 to-noir/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-transparent to-noir/50" />
      </motion.div>

      {/* Editorial introduction */}
      <motion.div
        style={{ y: reducedMotion ? 0 : contentY, opacity: reducedMotion ? 1 : contentOpacity }}
        className="section-shell relative z-10 flex flex-1 flex-col items-start justify-center pb-36 pt-40 text-left sm:pb-40 sm:pt-44"
      >
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-semibold uppercase tracking-[.25em] text-gold-2 sm:text-[10px]"
        >
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          Royal Raje Interior <span className="text-gold/60">/</span> Pune
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9 }}
          className="max-w-[780px] font-display text-[clamp(2.7rem,10vw,3.5rem)] sm:text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[1.04] tracking-[-.045em] text-ivory [text-shadow:0_6px_40px_#0008]"
        >
          A home that feels <span className="block italic text-gold-2">beautifully yours.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.7 }}
          className="mt-7 max-w-[480px] text-[14px] leading-7 text-ivory/80 sm:text-[15px] sm:leading-8"
        >
          From thoughtful interiors to bespoke furniture, we create spaces that reflect your story and make everyday living feel extraordinary.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="hero-actions mt-9 flex flex-wrap items-center gap-3"
        >
          <a href="#projects" className="gold-button sheen group rounded-full px-7">
            Explore our designs
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[54px] items-center gap-2.5 rounded-full border border-ivory/35 bg-noir/30 px-5 py-4 text-[10px] font-semibold uppercase tracking-[.12em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-noir/50 hover:text-gold sm:px-7"
          >
            <WhatsAppIcon className="size-4" />
            Let's talk
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-7 z-10 flex justify-center sm:bottom-8">
        <a href="#about" className="group flex min-h-11 flex-col items-center gap-3 text-ivory/60" aria-label="Discover Royal Raje Interior">
          <span className="text-[8px] font-medium uppercase tracking-[.35em]">Discover the studio</span>
          <ArrowDown className="size-4 text-gold transition-transform duration-300 group-hover:translate-y-1" strokeWidth={1.2} />
        </a>
      </div>
    </section>
  );
}
