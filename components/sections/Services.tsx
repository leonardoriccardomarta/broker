"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKING_HREF, SERVICES } from "@/lib/constants";

const SERVICE_SHORT_LABELS = [
  "Prima Casa",
  "Surroga",
  "Consolidamento",
  "Cessione V",
] as const;

const SERVICE_CTAS = [
  "Verifica la fattibilità del mutuo",
  "Simula il risparmio sulla rata",
  "Analizza le tue rate attuali",
  "Valuta la tua quota cedibile",
] as const;

export function Services() {
  const [primaCasa, surroga, consolidamento, cessione] = SERVICES;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    const container = scrollerRef.current;
    if (!container) return;
    const card = container.children[index] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - 16;
    container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  };

  const handleMobileScroll = () => {
    const container = scrollerRef.current;
    if (!container) return;
    const cards = Array.from(container.children) as HTMLElement[];
    if (cards.length === 0) return;

    const scrollCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - scrollCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  return (
    <section
      id="servizi"
      className="overflow-x-clip border-b border-slate-200 bg-white py-10 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <div className="flex flex-col justify-between gap-3 sm:gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Soluzioni di credito"
              title="Mutui e finanziamenti su misura per ogni progetto"
              subtitle="Confrontiamo oltre 25 banche partner per costruire una proposta trasparente e sostenibile nel tempo."
            />
            <a
              href={BOOKING_HREF}
              className="group hidden min-h-[40px] items-center gap-2 text-sm font-semibold text-primary whitespace-nowrap transition-colors hover:text-midnight md:inline-flex"
            >
              <span>Richiedi la prima consulenza gratuita</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </FadeIn>

        {/* Mobile Interactive Horizontal Switcher + Horizontal Swipe Deck (< lg) */}
        <div className="mt-6 lg:hidden">
          <div
            role="tablist"
            aria-label="Seleziona soluzione di credito"
            className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-3"
          >
            {SERVICES.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => scrollToCard(idx)}
                  className={`min-h-[40px] shrink-0 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-primary text-white shadow-soft"
                      : "border border-slate-200 bg-white text-midnight hover:border-primary/40 hover:text-primary active:bg-surface-light"
                  }`}
                >
                  <span className="mr-1.5 tabular-nums opacity-75">
                    {service.number}
                  </span>
                  {SERVICE_SHORT_LABELS[idx]}
                </button>
              );
            })}
          </div>

          <div
            ref={scrollerRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2"
          >
            {SERVICES.map((service, idx) => (
              <article
                key={service.id}
                className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden rounded-xl border border-slate-200 bg-surface-light shadow-soft"
              >
                {service.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span className="font-semibold tabular-nums text-primary">
                        {service.number}.
                      </span>
                      <span>{service.category}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-midnight">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <ul className="mt-3.5 space-y-1.5 border-t border-slate-200 pt-3.5 text-[13px] text-midnight">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-1">
                    <a
                      href={BOOKING_HREF}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                    >
                      <span>{SERVICE_CTAS[idx]}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Desktop Asymmetric Bento Grid with Real Photography (lg+) */}
        <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-12">
          {/* 01. Featured Wide Card: Mutuo Prima Casa */}
          <FadeIn delay={60} className="lg:col-span-8">
            <article className="group grid h-full overflow-hidden rounded-xl border border-slate-200 bg-surface-light transition-all duration-300 hover:border-slate-300 hover:shadow-card lg:grid-cols-12">
              <div className="flex flex-col justify-between p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="font-semibold tabular-nums text-primary">
                      {primaCasa.number}.
                    </span>
                    <span>{primaCasa.category}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-midnight">
                    {primaCasa.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {primaCasa.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-midnight">
                    {primaCasa.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-2">
                  <a
                    href={BOOKING_HREF}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                  >
                    <span>Verifica la fattibilità del mutuo</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="relative overflow-hidden bg-slate-200 lg:col-span-5 lg:min-h-full">
                {primaCasa.image && (
                  <img
                    src={primaCasa.image}
                    alt={primaCasa.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                )}
              </div>
            </article>
          </FadeIn>

          {/* 02. Surroga Card */}
          <FadeIn delay={120} className="lg:col-span-4">
            <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:border-slate-300 hover:shadow-card">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold tabular-nums text-primary">
                    {surroga.number}.
                  </span>
                  <span>{surroga.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-midnight">
                  {surroga.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {surroga.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight">
                  {surroga.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-2">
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
            <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:border-slate-300 hover:shadow-card">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold tabular-nums text-primary">
                    {consolidamento.number}.
                  </span>
                  <span>{consolidamento.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-midnight">
                  {consolidamento.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {consolidamento.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight">
                  {consolidamento.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-2">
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
              <div className="relative overflow-hidden bg-slate-200 lg:col-span-5 lg:min-h-full">
                {cessione.image && (
                  <img
                    src={cessione.image}
                    alt={cessione.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="font-semibold tabular-nums text-primary">
                      {cessione.number}.
                    </span>
                    <span>{cessione.category}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-midnight">
                    {cessione.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {cessione.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight">
                    {cessione.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-2">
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
