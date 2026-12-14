"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BOOKING_HREF,
  CLIENT_GALLERY,
  REVIEWS,
  SECTION_IDS,
  type ReviewCategory,
} from "@/lib/constants";

const FILTER_TABS: { id: ReviewCategory; label: string }[] = [
  { id: "tutti", label: "Tutti i casi" },
  { id: "prima-casa", label: "Prima Casa & CONSAP" },
  { id: "surroga", label: "Surroga" },
  { id: "autonomi", label: "Autonomi & P.IVA" },
];

export function LocalReviews() {
  const [activeCategory, setActiveCategory] = useState<ReviewCategory>("tutti");
  const [activeSlide, setActiveSlide] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const galleryRef = useRef<HTMLDivElement>(null);

  const filteredReviews =
    activeCategory === "tutti"
      ? REVIEWS
      : REVIEWS.filter((review) => review.category === activeCategory);

  const syncGalleryScroll = useCallback(() => {
    const el = galleryRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll - el.scrollLeft > 8);

    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = (firstCard?.offsetWidth ?? 360) + 20;
    const idx = Math.round(el.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(idx, CLIENT_GALLERY.length - 1)));
  }, []);

  useEffect(() => {
    syncGalleryScroll();
    window.addEventListener("resize", syncGalleryScroll, { passive: true });
    return () => window.removeEventListener("resize", syncGalleryScroll);
  }, [syncGalleryScroll]);

  const scrollGallery = (direction: -1 | 1) => {
    const el = galleryRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = (firstCard?.offsetWidth ?? 360) + 20;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToSlide = (index: number) => {
    const el = galleryRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  };

  return (
    <section
      id={SECTION_IDS.recensioni}
      className="border-b border-slate-200 bg-surface-light py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Risultati sul territorio"
              title="Famiglie reali, pratiche concluse fino al rogito"
              subtitle="Nel nostro ufficio di Inzago accompagniamo ogni cliente dalla prefattibilità alla firma: scorri alcuni momenti reali con Filippo e i casi concreti seguiti in Martesana, Milano e Bergamo."
            />

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollGallery(-1)}
                  disabled={!canScrollLeft}
                  aria-label="Foto precedente"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-midnight transition-all duration-150 hover:border-midnight hover:bg-slate-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGallery(1)}
                  disabled={!canScrollRight}
                  aria-label="Foto successiva"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-midnight transition-all duration-150 hover:border-midnight hover:bg-slate-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <a
                href={BOOKING_HREF}
                className="group hidden items-center gap-2 text-sm font-semibold text-primary whitespace-nowrap transition-colors hover:text-midnight sm:inline-flex"
              >
                <span>Valuta il tuo caso</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Part 1: Smooth Horizontal-Scrolling Real Client Photo Gallery */}
        <FadeIn delay={80}>
          <div className="mt-10">
            <div
              ref={galleryRef}
              onScroll={syncGalleryScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scroll-smooth"
            >
              {CLIENT_GALLERY.map((photo) => (
                <figure
                  key={photo.id}
                  className="group relative h-[320px] w-[84vw] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-200 bg-midnight shadow-soft transition-all duration-300 hover:shadow-card sm:h-[370px] sm:w-[390px] lg:w-[410px]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                  />
                  <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent p-5">
                    <p className="text-[11px] font-medium text-sky-200">
                      {photo.tag} · {photo.location}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold leading-snug text-white">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {CLIENT_GALLERY.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Vai alla foto ${idx + 1}: ${photo.caption}`}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeSlide
                        ? "w-8 bg-primary"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs font-medium tabular-nums text-muted">
                {String(activeSlide + 1).padStart(2, "0")} /{" "}
                {String(CLIENT_GALLERY.length).padStart(2, "0")} · Scorri le
                foto dei clienti
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Part 2: Filterable Concrete Advisory Case Studies */}
        <FadeIn delay={120}>
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-10 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-midnight">
                Casi seguiti di recente
              </h3>
              <p className="mt-1 text-sm text-muted">
                Esigenze, soluzioni bancarie individuate e risultati ottenuti
                dai nostri clienti.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtra casi per tipologia"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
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
          </div>
        </FadeIn>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredReviews.map((review, index) => (
            <FadeIn key={review.id} delay={index * 60} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-slate-300 hover:shadow-card sm:p-7">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
                    <div className="text-xs text-muted">
                      <span className="font-semibold text-midnight">
                        {review.service}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{review.town}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-sm font-bold tabular-nums text-accent">
                        {review.outcome}
                      </p>
                      <p className="text-[11px] text-muted">
                        {review.metricLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    <span className="font-semibold text-midnight">
                      Situazione iniziale:
                    </span>{" "}
                    {review.challenge}
                  </p>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <p className="font-semibold text-midnight">{review.name}</p>
                    <p className="text-muted">{review.profile}</p>
                  </div>
                  <p className="font-medium text-primary">
                    Consulente: {review.advisor}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
