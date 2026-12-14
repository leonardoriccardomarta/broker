import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLIENT_GALLERY, REVIEWS, SECTION_IDS } from "@/lib/constants";

export function LocalReviews() {
  const scrollingReviews = [...REVIEWS, ...REVIEWS];

  return (
    <section
      id={SECTION_IDS.recensioni}
      className="border-b border-slate-200 bg-surface-light py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Risultati sul territorio"
            title="Famiglie reali, pratiche concluse fino al rogito"
            subtitle="Nel nostro ufficio di Inzago accompagniamo ogni cliente dalla prefattibilità alla firma: alcuni momenti reali con i nostri clienti e le recensioni di chi ha scelto ChiaveMutuo."
          />
        </FadeIn>

        {/* 3 Real Photos of Filippo with Clients (clean grid, no counter or fake 4th photo) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CLIENT_GALLERY.map((photo, index) => (
            <FadeIn key={photo.id} delay={index * 70}>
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
      </SectionContainer>

      {/* Smooth Infinite Scrolling Reviews Marquee */}
      <FadeIn delay={120}>
        <div className="relative mt-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface-light to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface-light to-transparent sm:w-24"
          />

          <div className="animate-marquee-reviews gap-5 py-2">
            {scrollingReviews.map((review, index) => (
              <article
                key={`${review.id}-${index}`}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-card sm:w-[370px]"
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

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <p className="font-semibold text-midnight">{review.name}</p>
                    <p className="text-muted">
                      {review.service} · {review.town}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
