import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLIENT_GALLERY, REVIEWS, SECTION_IDS } from "@/lib/constants";

export function LocalReviews() {
  return (
    <section
      id={SECTION_IDS.recensioni}
      className="overflow-x-clip border-b border-slate-200 bg-surface-light py-10 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Risultati sul territorio"
            title="Famiglie reali, pratiche concluse fino al rogito"
            subtitle="Nel nostro ufficio di Inzago accompagniamo ogni cliente dalla prefattibilità alla firma: alcuni momenti reali con i nostri clienti e le recensioni di chi ha scelto MutuInzago."
          />
        </FadeIn>

        {/* 3 Real Photos: compact horizontal swipe strip on mobile, 3-column grid on desktop */}
        <div className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mt-10 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {CLIENT_GALLERY.map((photo, index) => (
            <FadeIn
              key={photo.id}
              delay={index * 70}
              className="w-[74vw] max-w-[285px] shrink-0 snap-center md:w-auto md:max-w-none"
            >
              <figure className="group relative h-[265px] overflow-hidden rounded-xl border border-slate-200 bg-midnight shadow-soft transition-all duration-300 hover:shadow-card sm:h-[310px] md:h-[360px]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
                />
                <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent p-3.5 sm:p-5">
                  <p className="text-[11px] font-medium text-sky-200">
                    {photo.tag} · {photo.location}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold leading-snug text-white sm:mt-1 sm:text-base">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </SectionContainer>

      {/* Smooth Infinite Scrolling Reviews Marquee */}
      <FadeIn delay={120}>
        <div className="relative mt-7 overflow-hidden sm:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-surface-light to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-surface-light to-transparent sm:w-24"
          />

          <div className="animate-marquee-reviews py-2">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
              >
                {REVIEWS.map((review) => (
                  <article
                    key={`${dupIndex}-${review.id}`}
                    className="flex w-[275px] shrink-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-soft sm:w-[370px] sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="flex items-center gap-0.5 text-amber-500"
                          aria-label="Valutazione 5 su 5"
                        >
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="h-3.5 w-3.5 fill-current"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-semibold tabular-nums text-accent">
                          {review.outcome}
                        </span>
                      </div>

                      <blockquote className="mt-3 text-[13px] leading-relaxed text-slate-700 sm:mt-4 sm:text-sm">
                        &ldquo;{review.text}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs sm:mt-5 sm:pt-4">
                      <div>
                        <p className="font-semibold text-midnight">
                          {review.name}
                        </p>
                        <p className="text-muted">
                          {review.service} · {review.town}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
