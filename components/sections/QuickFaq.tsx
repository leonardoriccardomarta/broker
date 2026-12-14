"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BOOKING_HREF,
  BRAND,
  FAQS,
  FAQ_CATEGORIES,
  SECTION_IDS,
  type FaqCategory,
} from "@/lib/constants";

export function QuickFaq() {
  const [category, setCategory] = useState<FaqCategory>("tutte");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleFaqs =
    category === "tutte"
      ? FAQS
      : FAQS.filter((faq) => faq.category === category);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll - el.scrollLeft > 8);

    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 360;
    const gap = 20;
    const idx = Math.round(el.scrollLeft / (cardWidth + gap));
    setActiveIndex(Math.max(0, Math.min(idx, visibleFaqs.length - 1)));
  }, [visibleFaqs.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "smooth" });
    const timer = window.setTimeout(syncScrollState, 120);
    return () => window.clearTimeout(timer);
  }, [category, syncScrollState]);

  useEffect(() => {
    syncScrollState();
    window.addEventListener("resize", syncScrollState, { passive: true });
    return () => window.removeEventListener("resize", syncScrollState);
  }, [syncScrollState]);

  const scrollByCards = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = (firstCard?.offsetWidth ?? 380) + 20;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  };

  return (
    <section
      id={SECTION_IDS.faq}
      className="border-b border-slate-200 bg-surface-light py-16 md:py-24"
    >
      <SectionContainer>
        {/* Top Row: Editorial Heading + Filter Controls + Carousel Arrows */}
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Domande frequenti"
              title="Risposte chiare prima di scegliere il mutuo"
              subtitle="Scorri le domande più comuni su costi, tempi di prefattibilità, garanzia CONSAP, contratti di lavoro e appuntamenti in ufficio."
            />

            <div className="flex flex-wrap items-center gap-3">
              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtra domande per argomento"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
              >
                {FAQ_CATEGORIES.map((tab) => {
                  const isActive = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategory(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                        isActive
                          ? "bg-midnight text-white shadow-xs"
                          : "text-slate-600 hover:bg-surface-light hover:text-midnight"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Horizontal Scroll Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollByCards(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Domanda precedente"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-midnight transition-all duration-150 hover:border-midnight hover:bg-slate-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCards(1)}
                  disabled={!canScrollRight}
                  aria-label="Domanda successiva"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-midnight transition-all duration-150 hover:border-midnight hover:bg-slate-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Horizontal Smooth-Scrolling FAQ Track */}
        <FadeIn delay={90}>
          <div className="relative mt-10">
            <div
              ref={trackRef}
              onScroll={syncScrollState}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth"
            >
              {visibleFaqs.map((faq) => (
                <article
                  key={faq.id}
                  className="group relative flex w-[86vw] shrink-0 snap-start flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-card sm:w-[390px] sm:p-7 lg:w-[410px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs">
                      <span className="font-display text-sm font-bold tabular-nums text-primary">
                        {faq.number}
                      </span>
                      <span className="font-medium text-muted">
                        {FAQ_CATEGORIES.find((c) => c.id === faq.category)
                          ?.label ?? "Consulenza"}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-midnight">
                      {faq.question}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <a
                      href={BOOKING_HREF}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-midnight"
                    >
                      <span>Approfondisci il tuo caso in ufficio</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Slide Progress Indicators */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {visibleFaqs.map((faq, idx) => (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => scrollToIndex(idx)}
                    aria-label={`Vai alla domanda ${idx + 1}: ${faq.question}`}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeIndex
                        ? "w-8 bg-primary"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs font-medium tabular-nums text-muted">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(visibleFaqs.length).padStart(2, "0")} · Scorri per
                leggere tutte le risposte
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Territorial GEO Authority Strip */}
        <FadeIn delay={150}>
          <div className="mt-10 grid items-center gap-6 rounded-xl border border-slate-800 bg-midnight p-6 text-white sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-sky-300">
                Area operativa · {BRAND.name}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold tracking-wide text-white sm:text-xl">
                Consulenza mutui in presenza su appuntamento a Inzago
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {BRAND.territories.join(" · ")}
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <a
                href={BOOKING_HREF}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-midnight whitespace-nowrap transition-all duration-200 hover:bg-slate-100 active:scale-[0.98]"
              >
                <span>Prenota in ufficio a Inzago</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </FadeIn>
      </SectionContainer>
    </section>
  );
}
