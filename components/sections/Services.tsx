import { ArrowRight, Check } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKING_HREF, SERVICES } from "@/lib/constants";

export function Services() {
  const [primaCasa, surroga, consolidamento, cessione] = SERVICES;

  return (
    <section
      id="servizi"
      className="border-b border-slate-200 bg-white py-12 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Soluzioni di credito"
              title="Mutui e finanziamenti su misura per ogni progetto"
              subtitle="Confrontiamo oltre 25 banche partner per costruire una proposta trasparente e sostenibile nel tempo."
            />
            <a
              href={BOOKING_HREF}
              className="group inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-primary whitespace-nowrap transition-colors hover:text-midnight"
            >
              <span>Richiedi la prima consulenza gratuita</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </FadeIn>

        {/* Asymmetric Bento Grid with Real Photography */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12">
          {/* 01. Featured Wide Card: Mutuo Prima Casa */}
          <FadeIn delay={60} className="lg:col-span-8">
            <article className="group grid h-full overflow-hidden rounded-xl border border-slate-200 bg-surface-light transition-all duration-300 hover:border-slate-300 hover:shadow-card lg:grid-cols-12">
              <div className="relative order-first aspect-[16/10] overflow-hidden bg-slate-200 lg:order-last lg:col-span-5 lg:aspect-auto lg:min-h-full">
                {primaCasa.image && (
                  <img
                    src={primaCasa.image}
                    alt={primaCasa.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="font-semibold tabular-nums text-primary">
                      {primaCasa.number}.
                    </span>
                    <span>{primaCasa.category}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-midnight sm:mt-3 sm:text-2xl">
                    {primaCasa.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">
                    {primaCasa.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight sm:mt-5 sm:pt-5">
                    {primaCasa.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
                  <a
                    href={BOOKING_HREF}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                  >
                    <span>Verifica la fattibilità del mutuo</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
          </FadeIn>

          {/* 02. Surroga Card */}
          <FadeIn delay={120} className="lg:col-span-4">
            <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-slate-300 hover:shadow-card sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold tabular-nums text-primary">
                    {surroga.number}.
                  </span>
                  <span>{surroga.category}</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-bold text-midnight sm:mt-3">
                  {surroga.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3">
                  {surroga.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight sm:mt-5">
                  {surroga.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
                <a
                  href={BOOKING_HREF}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                >
                  <span>Simula il risparmio sulla rata</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          </FadeIn>

          {/* 03. Consolidamento Card */}
          <FadeIn delay={160} className="lg:col-span-5">
            <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-slate-300 hover:shadow-card sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold tabular-nums text-primary">
                    {consolidamento.number}.
                  </span>
                  <span>{consolidamento.category}</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-bold text-midnight sm:mt-3">
                  {consolidamento.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3">
                  {consolidamento.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight sm:mt-5">
                  {consolidamento.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
                <a
                  href={BOOKING_HREF}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                >
                  <span>Analizza le tue rate attuali</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          </FadeIn>

          {/* 04. Prestiti & Cessione del Quinto Wide Card */}
          <FadeIn delay={220} className="lg:col-span-7">
            <article className="group grid h-full overflow-hidden rounded-xl border border-slate-200 bg-surface-light transition-all duration-300 hover:border-slate-300 hover:shadow-card lg:grid-cols-12">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 lg:col-span-5 lg:aspect-auto lg:min-h-full">
                {cessione.image && (
                  <img
                    src={cessione.image}
                    alt={cessione.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="font-semibold tabular-nums text-primary">
                      {cessione.number}.
                    </span>
                    <span>{cessione.category}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-midnight sm:mt-3">
                    {cessione.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3">
                    {cessione.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight sm:mt-5">
                    {cessione.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
                  <a
                    href={BOOKING_HREF}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                  >
                    <span>Valuta la tua quota cedibile</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
          </FadeIn>
        </div>
      </SectionContainer>
    </section>
  );
}
