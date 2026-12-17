import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { indianPhone, serviceOptions, studio, whatsappUrl } from "../lib/site";
import { WhatsAppIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [handoffLink, setHandoffLink] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = indianPhone(String(data.get("phone") || ""));
    const service = String(data.get("service") || "");
    const location = String(data.get("location") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors: Record<string, string> = {};

    if (name.length < 2) nextErrors.name = "Please enter your full name.";
    if (!phone) nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!serviceOptions.includes(service)) nextErrors.service = "Choose a service to get started.";
    setErrors(nextErrors);
    setHandoffLink("");

    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    const enquiry = [
      "Hello Royal Raje Interior! I would like to discuss a project.",
      "",
      `Name: ${name}`,
      `Phone: +91 ${phone}`,
      `Interested in: ${service}`,
      ...(location ? [`Location: ${location}`] : []),
      ...(message ? ["", `About my space: ${message}`] : []),
      "",
      "Enquiry from the Royal Raje Interior website.",
    ].join("\n");
    const link = whatsappUrl(enquiry);
    setHandoffLink(link);
    // A direct, synchronous hand-off works without a backend or WhatsApp API keys.
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const clearError = (field: string) => {
    setErrors((previous) => ({ ...previous, [field]: "" }));
    setHandoffLink("");
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact-section relative overflow-hidden border-t border-gold/10 bg-coal py-24 sm:py-32">
      <div className="section-shell relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow"><span /> A conversation is where it begins</p>
            <h2 id="contact-heading" className="mt-7 font-display text-[clamp(2.6rem,4.5vw,4.6rem)] font-normal leading-[1.13] tracking-[-.035em] text-ivory">
              Your space.<br />
              Your story.<br />
              <span className="text-gold italic">Beautifully told.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-mute">
              A complete home or one special corner. Tell us what you have in mind,
              and let's make it feel unmistakably yours.
            </p>

            <div className="mt-10 max-w-md border-t border-gold/15">
              <div className="flex items-start gap-4 border-b border-gold/15 py-6">
                <Phone className="mt-1 size-[18px] shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.24em] text-mute">A direct line to our studio</p>
                  <a href={studio.phoneHref} className="block py-1 font-display text-[23px] text-ivory transition-colors hover:text-gold">{studio.phone}</a>
                  <a href={studio.secondPhoneHref} className="block py-1 text-sm text-mute transition-colors hover:text-gold">{studio.secondPhone}</a>
                </div>
              </div>
              <a href={studio.maps} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-6">
                <MapPin className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.24em] text-mute">Rooted in Pune. Designed around you.</p>
                  <address className="text-sm not-italic leading-6 text-ivory/85">{studio.address}<br />{studio.city}</address>
                  <span className="mt-3 inline-flex items-center gap-2 text-xs text-gold">Find us on the map <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-.5 group-hover:translate-x-.5" /></span>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="self-center">
            <form onSubmit={submit} noValidate aria-label="Project enquiry" className="enquiry-form">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-gold">Your first step, made simple</p>
                  <h3 className="mt-2 font-display text-3xl font-normal text-ivory">Let's talk interiors.</h3>
                </div>
                <WhatsAppIcon className="size-7 shrink-0 text-gold" />
              </div>

              <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                <div>
                  <label className="field-label" htmlFor="enquiry-name">Your name <span>*</span></label>
                  <input id="enquiry-name" name="name" autoComplete="name" placeholder="e.g. Aarav Patil" required minLength={2} maxLength={80} className="form-field" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} onChange={() => clearError("name")} />
                  {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="enquiry-phone">Phone number <span>*</span></label>
                  <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" required maxLength={18} className="form-field" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} onChange={() => clearError("phone")} />
                  {errors.phone && <p className="field-error" id="phone-error">{errors.phone}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="enquiry-service">What are you planning? <span>*</span></label>
                  <select id="enquiry-service" name="service" defaultValue="" required className="form-field" aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} onChange={() => clearError("service")}>
                    <option value="" disabled>Select a service</option>
                    {serviceOptions.map((service) => <option key={service}>{service}</option>)}
                  </select>
                  {errors.service && <p className="field-error" id="service-error">{errors.service}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor="enquiry-location">Project location <span className="optional-label">(optional)</span></label>
                  <input id="enquiry-location" name="location" autoComplete="address-level2" placeholder="Your area or city" maxLength={120} className="form-field" onChange={() => setHandoffLink("")} />
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label" htmlFor="enquiry-message">A little about your space <span className="optional-label">(optional)</span></label>
                  <textarea id="enquiry-message" name="message" placeholder="A new 3 BHK, a kitchen refresh, a dream you have been saving..." rows={3} maxLength={600} className="form-field resize-y" onChange={() => setHandoffLink("")} />
                </div>
              </div>

              <button type="submit" className="gold-button sheen mt-7 w-full justify-center">
                <WhatsAppIcon className="size-[18px]" />
                Discuss on WhatsApp
                <ArrowUpRight className="ml-auto size-[18px]" />
              </button>
              <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-mute">
                <ShieldCheck className="mt-1 size-3.5 shrink-0 text-gold/80" />
                WhatsApp opens with your details. Review your message and tap Send there. Your details are not stored on this website.
              </p>
              <div role="status" aria-live="polite">
                {handoffLink && (
                  <div className="mt-5 border-t border-gold/20 pt-4">
                    <p className="flex items-center gap-2 text-sm text-gold-2"><CheckCircle2 className="size-4" /> Your enquiry is ready. Continue in WhatsApp.</p>
                    <a href={handoffLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 text-xs text-ivory underline decoration-gold/50 underline-offset-4">Didn't open? Continue to WhatsApp <ArrowUpRight className="size-3.5" /></a>
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
