import { Check, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BookingForm } from "@/components/booking/BookingForm";
import { BRAND, FINAL_CTA, SECTION_IDS } from "@/lib/constants";
import { getContactLinks } from "@/lib/contact";

const CONSULTATION_POINTS = [
  "Analisi della tua situazione lavorativa (tempo indeterminato, determinato, autonomo o pensionato)",
  "Calcolo dell'importo massimo finanziabile e del rapporto mutuo/valore casa (LTV)",
  "Confronto iniziale delle condizioni tra oltre 25 banche convenzionate",
  "Nessun costo per il primo incontro e nessun impegno contrattuale",
] as const;

export function FinalCta() {
  const contact = getContactLinks();

  return (
    <section
      id={SECTION_IDS.prenota}
      className="overflow-x-clip border-b border-slate-200 bg-white py-10 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <div className="grid items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Horizontal highlights strip on mobile / Full list on desktop */}
          <FadeIn className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold text-primary sm:text-sm sm:font-medium">
              {FINAL_CTA.kicker}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-[1.15] tracking-tight text-midnight text-balance sm:mt-2.5 sm:text-3xl lg:text-4xl">
              {FINAL_CTA.headline}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
              {FINAL_CTA.subheadline}
            </p>

            {/* Mobile horizontal swipe strip of consultation highlights (< lg) */}
            <div className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 lg:hidden">
              {CONSULTATION_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex w-[72vw] max-w-[260px] shrink-0 snap-start items-start gap-2 rounded-xl border border-slate-200 bg-surface-light p-3.5 text-xs leading-relaxed text-slate-700"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Desktop vertical list + office box (lg+) */}
            <div className="mt-8 hidden border-t border-slate-200 pt-6 lg:block">
              <p className="text-sm font-semibold text-midnight">
                Cosa vediamo insieme nella prima consulenza gratuita
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
                {CONSULTATION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 hidden rounded-xl border border-slate-200 bg-surface-light p-5 text-sm lg:block">
              <p className="font-semibold text-midnight">
                Riceviamo su appuntamento a {BRAND.officeLocation}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Colloqui in ufficio a Inzago e primo riscontro telefonico per
                clienti in tutta la zona ({BRAND.areaLine}).
              </p>

              {contact && (
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-accent px-4 text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#09614b] active:scale-[0.98]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={contact.telHref}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-midnight whitespace-nowrap transition-all duration-200 hover:border-midnight hover:bg-slate-50 active:scale-[0.98]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{contact.phoneDisplay}</span>
                  </a>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Right Column: Interactive Booking Form */}
          <FadeIn delay={100} className="min-w-0 lg:col-span-7">
            <BookingForm />

            {/* Compact Office & Direct Contact Bar below BookingForm on mobile (< lg) */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-surface-light p-4 text-sm lg:hidden">
              <p className="text-xs font-semibold text-midnight">
                Preferisci scriverci o chiamare? · {BRAND.officeLocation}
              </p>
              {contact && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={contact.telHref}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-midnight whitespace-nowrap active:scale-[0.98]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-primary" />
                    <span className="truncate">{contact.phoneDisplay}</span>
                  </a>
                </div>
              )}
            </div>
          </FadeIn>
        </div>
      </SectionContainer>
    </section>
  );
}
