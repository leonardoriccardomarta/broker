import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  BOOKING_HREF,
  BRAND,
  EDITORIAL_IMAGES,
  HERO,
  HERO_METRICS,
} from "@/lib/constants";
import { getContactLinks } from "@/lib/contact";

export function Hero() {
  const contact = getContactLinks();

  return (
    <section className="bg-white pt-16">
      {/* Main 2-column institutional split */}
      <div className="border-b border-slate-200 bg-surface-light">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Clear editorial proposition */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="animate-hero-reveal text-sm font-medium text-primary">
                {HERO.kicker}
              </p>

              <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-bold leading-[1.12] tracking-tight text-midnight text-balance sm:text-4xl lg:text-[3.15rem]">
                {HERO.headline}
              </h1>

              <p className="animate-hero-delay-2 mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {HERO.subheadline}
              </p>

              <div className="animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-3">
                <Button
                  href={BOOKING_HREF}
                  variant="primary"
                  size="lg"
                  className="group gap-2"
                >
                  <span>{HERO.bookingCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>

                {contact?.whatsappHref && (
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-accent/30 bg-white px-5 text-sm font-semibold text-accent whitespace-nowrap transition-all duration-200 hover:border-accent hover:bg-success-light active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{HERO.whatsappCta}</span>
                  </a>
                )}

                {contact?.telHref && (
                  <a
                    href={contact.telHref}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-midnight whitespace-nowrap transition-all duration-200 hover:border-midnight hover:bg-slate-50 active:scale-[0.98]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    <span>{HERO.callCta}</span>
                  </a>
                )}
              </div>

              <div className="animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 pt-5 text-xs text-muted">
                <span className="font-semibold text-midnight">
                  {BRAND.founders}
                </span>
                <span aria-hidden="true">·</span>
                <span>Consulenza mutui indipendente</span>
                <span aria-hidden="true">·</span>
                <span>Su appuntamento in ufficio a Inzago</span>
              </div>
            </div>

            {/* Right column: Full-bleed editorial photography */}
            <div className="lg:col-span-6">
              <div className="group animate-image-settle relative h-full min-h-[290px] w-full overflow-hidden rounded-xl border border-slate-200 bg-midnight shadow-card sm:min-h-[380px] lg:min-h-[450px]">
                <img
                  src={EDITORIAL_IMAGES.hero}
                  alt="Interno luminoso di un appartamento moderno in Lombardia con chiavi di casa sul tavolo in travertino"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <p className="text-xs font-medium text-sky-200">
                    {BRAND.name} · {BRAND.officeLocation}
                  </p>
                  <p className="mt-1 max-w-md font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                    Dall&apos;analisi di prefattibilità al rogito notarile, con
                    un unico referente dedicato.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column quantitative trust strip */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="group py-6 transition-colors duration-200 hover:bg-surface-light/60 sm:px-5 lg:py-7 first:lg:pl-0 last:lg:pr-0"
              >
                <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-midnight transition-colors duration-200 group-hover:text-primary">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-midnight">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
