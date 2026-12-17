import { Reveal } from "./Reveal";

const STEPS = [
  { n: "01", title: "Consultation", desc: "Your taste, budget and vision — understood over one warm, no-pressure conversation." },
  { n: "02", title: "Design", desc: "A concept built around your space — materials, palette and mood, approved before a single unit is cut." },
  { n: "03", title: "Precision Build", desc: "Measured, fabricated and installed with factory-grade accuracy." },
  { n: "04", title: "Styling", desc: "Lights on, objects placed, the room finally feels like yours." },
  { n: "05", title: "Handover", desc: "A walkthrough of your finished space, with care guidance and the agreed project details." },
];

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-coal py-28 sm:py-36">
      <div className="glow-orb left-1/2 top-[-20%] h-[26rem] w-[60rem] -translate-x-1/2 bg-gold/[0.07]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.4em] text-gold">
              <span className="hairline w-10" /> 04 — The Process <span className="hairline w-10" />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
              From <span className="italic gold-text">shell</span> to home
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* connector line */}
          <div className="absolute left-8 right-8 top-10 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <div className="group relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-noir shadow-[0_0_35px_rgba(216,178,110,.22)] transition-all duration-500 group-hover:scale-110 group-hover:border-gold group-hover:shadow-[0_0_45px_rgba(216,178,110,.4)]">
                    <span className="font-display text-xl font-bold gold-text">{s.n}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ivory">{s.title}</h3>
                  <p className="mt-2 max-w-[220px] text-[13px] leading-relaxed text-mute">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
