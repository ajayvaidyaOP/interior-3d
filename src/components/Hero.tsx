import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { whatsappUrl } from "../lib/site";
import { WhatsAppIcon } from "./BrandIcons";
import Crest from "./Crest";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.025, 1.08]);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 60, damping: 16 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 60, damping: 16 });

  const handleMove = (e: React.MouseEvent) => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      className="hero-section grain relative flex min-h-[780px] flex-col overflow-hidden bg-noir perspective-[1500px] lg:min-h-[min(920px,100svh)]"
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
        <div className="absolute inset-0 bg-gradient-to-b from-noir/60 via-noir/45 to-noir/85" />
        <div className="absolute inset-0 bg-noir/20" />
      </motion.div>

      {/* ------- content ------- */}
      <motion.div
        style={{ y: reducedMotion ? 0 : contentY, opacity: reducedMotion ? 1 : contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-28 pt-36 text-center sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateY: reducedMotion ? 0 : rotateY, rotateX: reducedMotion ? 0 : rotateX, transformPerspective: 1000 }}
          className="mb-5"
        >
          <Crest className="h-[116px] w-[108px] drop-shadow-[0_4px_18px_#0008]" />
        </motion.div>

        <h1 className="font-display leading-[1.02] tracking-[-.04em]">
          <motion.span
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[15vw] font-medium text-ivory [text-shadow:0_6px_40px_#0004] sm:text-[92px] lg:text-[112px]"
          >
            Royal Raje
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 block text-[30px] font-normal italic tracking-[-.02em] text-gold-2 sm:text-[38px] lg:text-[43px]"
          >
            Spaces, with soul.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.7 }}
          className="mt-6 max-w-[435px] text-balance text-[13px] leading-7 text-ivory/80 sm:text-[14px]"
        >
          Bespoke interiors and beautifully crafted modular furniture.
          Thoughtfully designed in Pune, entirely around you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.7 }}
          className="hero-actions mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="gold-button sheen group rounded-full px-7"
          >
            Explore Spaces
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[54px] items-center gap-2.5 rounded-full border border-ivory/35 bg-noir/20 px-5 py-4 text-[10px] font-semibold uppercase tracking-[.12em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-noir/40 hover:text-gold sm:px-7"
          >
            <WhatsAppIcon className="size-4" />
            Let's Talk
          </a>
        </motion.div>

      </motion.div>

      <div className="absolute inset-x-0 bottom-7 z-10 flex justify-center">
        <a href="#about" className="group flex min-h-11 flex-col items-center gap-3 text-ivory/60" aria-label="Discover Royal Raje Interior">
          <span className="text-[8px] font-medium uppercase tracking-[.35em]">A more considered way of living</span>
          <ArrowDown className="size-4 text-gold transition-transform duration-300 group-hover:translate-y-1" strokeWidth={1.2} />
        </a>
      </div>
    </section>
  );
}
