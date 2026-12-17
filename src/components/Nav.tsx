import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { navigation, whatsappUrl } from "../lib/site";
import { WhatsAppIcon } from "./BrandIcons";
import Crest from "./Crest";
import Modal from "./Modal";

const LINKS = [...navigation.filter((link) => link.href !== "#home"), { label: "Contact", href: "#contact" }];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? "border-gold/15 bg-noir/95 backdrop-blur-lg" : "border-white/10 bg-noir/15"
        }`}
      >
        <div className="section-shell">
          <div className="flex min-h-[76px] items-center justify-between gap-3 sm:min-h-[88px] sm:gap-5">
            <a href="#home" aria-label="Royal Raje Interior home" className="group flex shrink-0 items-center gap-3">
              <Crest className="h-12 w-12 ring-1 ring-gold/25 sm:h-14 sm:w-14" />
              <span className="leading-tight">
                <span className="block font-display text-[20px] font-medium sm:text-[23px] tracking-wide text-ivory">
                  Royal Raje
                </span>
                <span className="mt-1.5 block text-[8px] font-medium uppercase tracking-[0.18em] text-gold sm:tracking-[0.29em]">
                  Interior Studio / Pune
                </span>
              </span>
            </a>

            <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="link-underline flex min-h-11 items-center text-[10px] font-medium tracking-[0.05em] text-ivory/80 transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-11 items-center gap-2.5 rounded-full border border-gold/50 px-5 py-3 text-[10px] font-semibold tracking-[0.08em] text-gold transition-colors duration-300 hover:bg-gold hover:text-noir sm:flex"
              >
                <WhatsAppIcon className="size-3.5" />
                Let's Talk
                <ArrowUpRight className="size-3.5" />
              </a>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="mobile-navigation"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold/60 hover:text-gold lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <Modal open={open} onClose={() => setOpen(false)} titleId="mobile-menu-title" className="max-w-xl">
        <div id="mobile-navigation" className="flex flex-col items-center px-6 py-12">
          <Crest className="h-28 w-auto" />
          <h2 id="mobile-menu-title" className="sr-only">Explore Royal Raje Interior</h2>
          <nav aria-label="Mobile navigation" className="my-8 flex flex-col items-center gap-2">
            {[{ label: "Home", href: "#home" }, ...LINKS].map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-display text-3xl text-ivory transition-colors hover:text-gold">{link.label}</a>)}
          </nav>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="gold-button"><WhatsAppIcon className="size-4" /> Let's talk about your home</a>
        </div>
      </Modal>
    </>
  );
}
