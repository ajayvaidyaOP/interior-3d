import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { studio, whatsappUrl } from "../lib/site";
import { WhatsAppIcon } from "./BrandIcons";
import Crest from "./Crest";

const topics = ["Design my home", "Plan a modular kitchen", "Explore wardrobes"];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus({ preventScroll: true });
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }
    };
    const outside = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", keydown);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  return (
    <div ref={container} className="whatsapp-widget fixed z-[65]" data-lenis-prevent>
      <AnimatePresence>
        {open && (
          <motion.section
            key="whatsapp-chat"
            id="whatsapp-chat"
            role="dialog"
            aria-modal="false"
            aria-labelledby="whatsapp-heading"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="whatsapp-panel absolute bottom-[76px] right-0 w-[350px] max-w-[calc(100vw-32px)] origin-bottom-right overflow-hidden rounded-[20px] border border-gold/25 bg-panel shadow-[0_20px_80px_#0009]"
          >
            <div className="flex items-center gap-3 border-b border-gold/15 bg-noir/60 px-5 py-4">
              <Crest className="h-14 w-auto" />
              <div className="min-w-0 flex-1">
                <h2 id="whatsapp-heading" className="font-display text-lg text-ivory">Royal Raje Interior</h2>
                <p className="mt-1 flex items-center gap-1.5 text-[10px] tracking-wide text-mute"><span className="size-1.5 rounded-full bg-[#70cb90]" /> Your Pune design studio</p>
              </div>
              <button type="button" ref={closeButton} onClick={close} aria-label="Close WhatsApp chat" className="grid size-9 place-items-center rounded-full text-mute transition-colors hover:bg-white/5 hover:text-ivory"><X className="size-4" /></button>
            </div>
            <div className="px-6 py-6">
              <p className="font-display text-[25px] leading-tight text-ivory">A beautiful space<br />starts with <em className="text-gold">a hello.</em></p>
              <p className="mt-3 text-[13px] leading-6 text-mute">Tell our team what you're dreaming of. We'd love to help you bring it home.</p>
              <fieldset className="mt-5">
                <legend className="mb-2 text-[9px] font-semibold uppercase tracking-[.18em] text-gold">I would like to...</legend>
                <div className="space-y-1.5">
                  {topics.map((item) => <label key={item} className={`flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs transition-colors ${topic === item ? "border-gold/45 bg-gold/5 text-gold-2" : "border-line text-mute hover:border-gold/25"}`}><input type="radio" name="chat-topic" value={item} checked={topic === item} onChange={() => setTopic(item)} className="accent-gold" />{item}</label>)}
                </div>
              </fieldset>
              <a href={whatsappUrl(`Hello Royal Raje Interior! I'd like to ${topic.toLowerCase()}. Could we discuss my project?`)} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#25d366] px-4 text-xs font-bold text-[#072b15] transition-colors hover:bg-[#4de083]"><WhatsAppIcon className="size-[18px]" /> Start conversation <ArrowUpRight className="size-4" /></a>
              <p className="mt-3 text-center text-[10px] leading-5 text-mute">Opens WhatsApp. No message is sent automatically.</p>
              <a href={studio.phoneHref} className="mt-2 flex min-h-9 items-center justify-center gap-2 text-[11px] text-gold"><Phone className="size-3" /> Prefer a call? {studio.phone}</a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button type="button" ref={trigger} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"} aria-haspopup="dialog" aria-controls={open ? "whatsapp-chat" : undefined} aria-expanded={open} className="group flex min-h-[58px] items-center gap-3 rounded-full border border-white/15 bg-[#25d366] px-5 py-4 text-[#082d18] shadow-[0_6px_30px_#0005] transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-[#4de083] active:scale-95">
        {open ? <X className="size-6" /> : <WhatsAppIcon className="size-6" />}
        <span className="hidden text-xs font-bold tracking-wide sm:inline">Let's talk</span>
      </button>
    </div>
  );
}