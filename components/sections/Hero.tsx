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
    <section className="overflow-x-clip bg-white pt-14 sm:pt-16">
      {/* Main 2-column institutional split */}
      <div className="border-b border-slate-200 bg-surface-light">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-12 md:py-16 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-5 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Clear editorial proposition */}
            <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
              <p className="animate-hero-reveal text-xs font-semibold text-primary sm:text-sm sm:font-medium">
                {HERO.kicker}
              </p>

              <h1 className="animate-hero-delay-1 mt-2 font-display text-[1.68rem] font-bold leading-[1.13] tracking-tight text-midnight text-balance sm:mt-3 sm:text-4xl lg:text-[3.15rem]">
                {HERO.headline}
              </h1>

              <p className="animate-hero-delay-2 mt-3 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-lg">
                {HERO.subheadline}
              </p>

              {/* Mobile-first CTA stack: full-width primary + clean 2-col secondary actions */}
              <div className="animate-hero-delay-3 mt-5 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Button
                  href={BOOKING_HREF}
                  variant="primary"
                  size="lg"
                  className="group min-h-[46px] w-full gap-2 sm:min-h-[48px] sm:w-auto"
                >
                  <span>{HERO.bookingCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>

                {(contact?.whatsappHref || contact?.telHref) && (
                  <div className="grid grid-cols-2 gap-2 sm:contents">
                    {contact?.whatsappHref && (
                      <a
                        href={contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-accent/30 bg-white px-4 text-sm font-semibold text-accent whitespace-nowrap transition-all duration-200 hover:border-accent hover:bg-success-light active:scale-[0.98] sm:h-12 sm:px-5"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span className="sm:hidden">WhatsApp</span>
                        <span className="hidden sm:inline">
                          {HERO.whatsappCta}
                        </span>
                      </a>
                    )}

                    {contact?.telHref && (
                      <a
                        href={contact.telHref}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-midnight whitespace-nowrap transition-all duration-200 hover:border-midnight hover:bg-slate-50 active:scale-[0.98] sm:h-12"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-primary" />
                        <span>{HERO.callCta}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="animate-hero-delay-3 mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-200 pt-3.5 text-[11px] text-muted sm:mt-8 sm:gap-x-4 sm:pt-5 sm:text-xs">
                <span className="font-semibold text-midnight">
                  {BRAND.founders}
                </span>
                <span aria-hidden="true">·</span>
                <span>Consulenza mutui indipendente</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline">
                  Su appuntamento in ufficio a Inzago
                </span>
              </div>
            </div>

            {/* Right column: Compact 16:9 banner on mobile, full-stretch editorial photo on desktop */}
            <div className="min-w-0 lg:col-span-6">
              <div className="group animate-image-settle relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200 bg-midnight shadow-card sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[450px]">
                <img
                  src={EDITORIAL_IMAGES.hero}
                  alt="Interno luminoso di un appartamento moderno in Lombardia con chiavi di casa sul tavolo in travertino"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-7">
                  <p className="text-[11px] font-medium text-sky-200 sm:text-xs">
                    {BRAND.name} · {BRAND.officeLocation}
                  </p>
                  <p className="mt-0.5 max-w-md font-display text-sm font-semibold leading-snug text-white sm:mt-1 sm:text-xl">
                    Dall&apos;analisi di prefattibilità al rogito notarile, con
                    un unico referente dedicato.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal snap-scroll KPI rail on mobile, 4-col trust strip on desktop */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-3.5 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-0 lg:overflow-visible lg:px-0 lg:py-0">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`group w-[62vw] max-w-[225px] shrink-0 snap-start rounded-xl border border-slate-200 bg-surface-light/70 p-3.5 transition-colors duration-200 hover:bg-surface-light lg:w-auto lg:max-w-none lg:rounded-none lg:border-0 lg:bg-transparent lg:px-5 lg:py-7 first:lg:pl-0 last:lg:pr-0 ${
                  idx > 0 ? "lg:border-l lg:border-slate-200" : ""
                }`}
              >
                <p className="font-display text-lg font-bold tracking-tight tabular-nums text-midnight transition-colors duration-200 group-hover:text-primary sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-midnight sm:mt-1 sm:text-sm">
                  {metric.label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs sm:leading-relaxed">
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
