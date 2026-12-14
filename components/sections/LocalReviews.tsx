"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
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

  const filteredReviews =
    activeCategory === "tutti"
      ? REVIEWS
      : REVIEWS.filter((review) => review.category === activeCategory);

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
              subtitle="Nel nostro ufficio di Inzago accompagniamo ogni cliente dalla prefattibilità alla firma: qui trovi alcuni momenti reali e casi concreti seguiti in Martesana, Milano e Bergamo."
            />

            <a
              href={BOOKING_HREF}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary whitespace-nowrap transition-colors hover:text-midnight"
            >
              <span>Valuta il tuo caso con noi</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </FadeIn>

        {/* Part 1: Authentic Office & Rogito Photo Proof Trio */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {CLIENT_GALLERY.map((photo, index) => (
            <FadeIn
              key={photo.id}
              delay={index * 80}
              className={
                index === 1
                  ? "md:col-span-5"
                  : index === 0
                    ? "md:col-span-4"
                    : "md:col-span-3"
              }
            >
              <figure className="group relative h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-midnight shadow-soft transition-all duration-300 hover:shadow-card sm:h-[360px]">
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
            </FadeIn>
          ))}
        </div>

        {/* Part 2: Filterable Concrete Advisory Case Studies */}
        <FadeIn delay={120}>
          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-200 pt-10 sm:flex-row sm:items-center">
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
