import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { whatsappUrl } from "../lib/site";

const questions = [
  { question: "Can you take care of the entire home?", answer: "Yes. We bring interior planning and modular furniture together, from kitchens and wardrobes to living spaces, lighting and finishing. We agree on the scope with you before your project begins." },
  { question: "What if I only need a kitchen or a wardrobe?", answer: "A single space deserves just as much thought. Tell us about the room, the way you use it and the finish you love. We can discuss a solution designed around your needs." },
  { question: "How do I get an estimate for my project?", answer: "Start by sharing your location, requirements and any reference images on WhatsApp. We will discuss measurements, material choices and the scope before preparing a project-specific quotation. The website does not provide fixed pricing." },
  { question: "Where is your studio based?", answer: "Our studio is in Talekar Nagar, Charholi, Pune, Maharashtra 412105. Share your project location with us so we can confirm service availability and arrange the next steps." },
];

export default function FAQ() {
  return (
    <section id="questions" className="bg-noir py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="section-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
        <Reveal>
          <p className="eyebrow"><span /> A little clarity</p>
          <h2 id="faq-heading" className="mt-5 font-display text-4xl font-normal leading-tight sm:text-5xl">Before we <em className="text-gold">begin.</em></h2>
          <p className="mt-5 max-w-xs text-sm leading-7 text-mute">A few things you might be wondering.<br />For everything else, we're a message away.</p>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-xs text-gold underline decoration-gold/40 underline-offset-[6px]">Ask us on WhatsApp</a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="border-t border-gold/15">
            {questions.map((item, index) => <details key={item.question} className="faq-item group border-b border-gold/15 py-1">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-[14px] font-medium text-ivory sm:text-[15px]"><span className="text-[10px] tabular-nums text-gold/70">0{index + 1}</span><span className="flex-1">{item.question}</span><Plus className="size-4 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" /></summary>
              <p className="pb-6 pl-8 pr-6 text-[13px] leading-7 text-mute">{item.answer}</p>
            </details>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}