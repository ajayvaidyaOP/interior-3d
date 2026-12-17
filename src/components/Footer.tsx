import { useState } from "react";
import { ArrowUp, ArrowUpRight, MapPin, MoveUpRight } from "lucide-react";
import { navigation, studio, whatsappUrl } from "../lib/site";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import Crest from "./Crest";
import Modal from "./Modal";
import { Reveal } from "./Reveal";

const expertise = ["Complete Home Interiors", "Modular Kitchens", "Bespoke Furniture", "Wardrobe Design", "Lighting & Ceilings"];

export default function Footer() {
  const [policy, setPolicy] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer className="royal-footer relative isolate overflow-hidden border-t border-gold/15 bg-noir" aria-label="Studio information">
      <div className="section-shell relative z-10">
        <Reveal className="flex flex-col items-start justify-between gap-8 border-b border-gold/15 py-12 sm:flex-row sm:items-center sm:py-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.32em] text-gold">Good design starts with a hello.</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.5vw,3.25rem)] font-normal leading-tight tracking-[-.025em] text-ivory">Let's make room for <span className="text-gold italic">extraordinary.</span></h2>
          </div>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="footer-conversation group shrink-0" aria-label="Start a project with Royal Raje on WhatsApp">
            <span className="text-[10px] font-bold uppercase tracking-[.16em]">Start a project</span>
            <span className="grid size-14 place-items-center rounded-full border border-gold/60 transition-[background-color,color,transform] duration-500 group-hover:rotate-45 group-hover:bg-gold group-hover:text-noir sm:size-[72px]"><MoveUpRight className="size-6" strokeWidth={1.4} /></span>
          </a>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-[1.2fr_.65fr_1fr_1.1fr] lg:gap-x-12 lg:py-16">
          <div className="col-span-2 sm:col-span-1">
            <a href="#home" aria-label="Royal Raje Interior home" className="inline-block"><Crest className="h-[142px] w-[132px]" decorative={false} /></a>
            <p className="mt-5 max-w-[245px] text-[13px] leading-6 text-mute">Thoughtful interiors. Lasting impressions.<br />Designed around the way you live.</p>
            <p className="mt-4 text-[9px] font-semibold uppercase tracking-[.22em] text-gold/80">RR Interior Hub <span className="mx-1 text-bronze">/</span> Pune</p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="footer-heading">Discover</h3>
            <ul className="mt-5 space-y-1">
              {navigation.filter((link) => link.href !== "#home").map((link) => (
                <li key={link.href}><a href={link.href} className="footer-link">{link.label}</a></li>
              ))}
              <li><a href="#contact" className="footer-link">Get in Touch</a></li>
            </ul>
          </nav>

          <nav aria-label="Interior services">
            <h3 className="footer-heading">Our Expertise</h3>
            <ul className="mt-5 space-y-1">
              {expertise.map((service) => (
                <li key={service}><a href={whatsappUrl(`Hello Royal Raje Interior! I'd like to know more about ${service.toLowerCase()} for my space.`)} target="_blank" rel="noopener noreferrer" className="footer-link group">{service}<ArrowUpRight className="size-3 shrink-0 text-gold opacity-0 transition-opacity group-hover:opacity-100" /></a></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="footer-heading">The Pune Studio</h3>
            <address className="mt-6 text-[13px] not-italic leading-6 text-mute">{studio.address}<br />{studio.city}</address>
            <a href={studio.maps} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 text-xs text-gold transition-colors hover:text-gold-2"><MapPin className="size-3.5" /> Get directions <ArrowUpRight className="size-3" /></a>
            <div className="mt-3 flex flex-col items-start">
              <a href={studio.phoneHref} className="py-1.5 text-sm text-ivory transition-colors hover:text-gold">{studio.phone}</a>
              <a href={studio.secondPhoneHref} className="py-1.5 text-sm text-mute transition-colors hover:text-gold">{studio.secondPhone}</a>
            </div>
            <div className="mt-5 flex gap-2">
              <a href={studio.instagram} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Visit Royal Raje on Instagram"><InstagramIcon className="size-[18px]" /></a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Chat with Royal Raje on WhatsApp"><WhatsAppIcon className="size-[18px]" /></a>
            </div>
          </div>
        </div>

        <div className="footer-signature" aria-hidden="true">ROYAL RAJE<span className="footer-signature-dot">.</span></div>

        <div className="flex flex-col gap-5 border-t border-gold/15 py-6 pb-28 text-[10px] leading-5 text-mute sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pb-7">
          <p>&copy; {new Date().getFullYear()} Royal Raje Interior. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => setPolicy("privacy")} className="min-h-10 transition-colors hover:text-gold">Privacy Policy</button>
            <button type="button" onClick={() => setPolicy("terms")} className="min-h-10 transition-colors hover:text-gold">Terms of Use</button>
            <a href="#home" className="flex min-h-10 items-center gap-2 text-gold">Back to top <ArrowUp className="size-3.5" /></a>
          </div>
        </div>
      </div>

      <Modal open={policy !== null} onClose={() => setPolicy(null)} titleId="policy-heading" className="max-w-xl">
        <div className="p-7 sm:p-10">
          <p className="eyebrow">Royal Raje Interior</p>
          <h2 id="policy-heading" className="mb-6 mt-4 font-display text-3xl text-ivory">{policy === "privacy" ? "Your privacy matters." : "A few thoughtful details."}</h2>
          <div className="space-y-5 text-sm leading-7 text-mute">
            {policy === "privacy" ? <>
              <p>This static website does not save your enquiry details, use tracking cookies, or maintain a customer database. The details you enter stay in your browser until you choose to open WhatsApp.</p>
              <p>When you continue to WhatsApp, your information is placed in a draft message. Royal Raje Interior receives it only after you send that message. We use information you share to respond to your enquiry and discuss your project.</p>
              <p>WhatsApp, Instagram and Google Maps are external services with their own privacy policies. Display fonts are loaded from Google Fonts, which receives the connection information needed to deliver them.</p>
              <p>For questions about information you have shared directly with our studio, please call <a className="text-gold underline underline-offset-4" href={studio.phoneHref}>{studio.phone}</a>.</p>
            </> : <>
              <p>This website introduces Royal Raje Interior and our interior design and modular furniture services. Visuals are illustrative design concepts and are not a representation of a specific completed client project.</p>
              <p>Enquiries do not confirm a booking or create a contract. Project scope, material selection, pricing, timelines and any warranty terms are agreed with you separately in writing.</p>
              <p>Website content and branding may not be reproduced without permission. External services open under their own terms. For project-specific information, please contact our studio directly.</p>
            </>}
          </div>
        </div>
      </Modal>
    </footer>
  );
}