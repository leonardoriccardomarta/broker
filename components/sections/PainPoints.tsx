import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BOOKING_HREF,
  EDITORIAL_IMAGES,
  PAIN_POINTS,
  SECTION_IDS,
} from "@/lib/constants";

export function PainPoints() {
  return (
    <section
      id={SECTION_IDS.metodo}
      className="overflow-x-clip border-b border-slate-200 bg-surface-light py-10 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <div className="grid items-stretch gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photo: compact horizontal banner below carousel on mobile, left full-stretch column on desktop */}
          <FadeIn direction="left" className="order-2 min-w-0 lg:order-1 lg:col-span-5">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-midnight shadow-card sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <img
                src={EDITORIAL_IMAGES.advisory}
                alt="Scrivania dello studio di consulenza mutui con planimetria immobiliare e prospetto di confronto banche"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="text-[11px] font-medium text-sky-200 sm:text-xs">
                  Consulenza indipendente · Al tuo fianco fino alla firma
                </p>
                <p className="mt-1 font-display text-sm font-semibold leading-snug text-white sm:text-lg">
                  Non ti limitiamo alle condizioni di una sola filiale: mettiamo
                  le banche a confronto sul tuo profilo reale.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Editorial Resolutions: horizontal swipe cards on mobile, editorial hairline list on desktop */}
          <div className="order-1 flex min-w-0 flex-col justify-between lg:order-2 lg:col-span-7">
            <FadeIn>
              <SectionHeading
                eyebrow="Perché un consulente dedicato"
                title="Superiamo gli ostacoli più comuni nella richiesta del mutuo"
                subtitle="Prima di firmare una proposta immobiliare o rinunciare dopo una prima risposta negativa, analizziamo i numeri concreti."
              />
            </FadeIn>

            {/* Mobile horizontal snap-scroll cards (< lg) */}
            <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 lg:hidden">
              {PAIN_POINTS.map((item) => (
                <article
                  key={item.id}
                  className="flex w-[80vw] max-w-[305px] shrink-0 snap-center flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-soft"
                >
                  <div>
                    <span className="font-display text-base font-bold tabular-nums text-primary">
                      {item.number}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-midnight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop numbered hairline list (lg+) */}
            <div className="mt-8 hidden divide-y divide-slate-200 border-t border-slate-200 lg:block">
              {PAIN_POINTS.map((item, idx) => (
                <FadeIn key={item.id} delay={80 + idx * 70}>
                  <div className="group grid grid-cols-12 gap-6 py-6 transition-colors duration-200">
                    <div className="col-span-2">
                      <span className="inline-block font-display text-lg font-bold tabular-nums text-primary transition-transform duration-200 group-hover:translate-x-1">
                        {item.number}
                      </span>
                    </div>
                    <div className="col-span-10 min-w-0">
                      <h3 className="font-display text-lg font-bold text-midnight transition-colors duration-200 group-hover:text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={180} className="mt-2 sm:mt-4">
              <a
                href={BOOKING_HREF}
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-midnight"
              >
                <span>Parla del tuo caso nella prima consulenza gratuita</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </FadeIn>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
