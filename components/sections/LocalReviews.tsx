import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REVIEWS, SECTION_IDS } from "@/lib/constants";

export function LocalReviews() {
  return (
    <section
      id={SECTION_IDS.recensioni}
      className="border-b border-slate-200 bg-surface-light py-16 md:py-24"
    >
      <SectionContainer>
        <SectionHeading
          eyebrow="Risultati ed esperienze"
          title="Storie concrete di famiglie e professionisti seguiti"
          subtitle="Dalla prima casa in Martesana alle surroghe tra Milano e Bergamo: ogni pratica ha numeri, tempi e obiettivi specifici."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 text-xs">
                  <span className="font-medium text-muted">
                    {review.service} · {review.town}
                  </span>
                  <span className="font-semibold tabular-nums text-accent">
                    {review.outcome}
                  </span>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-muted font-display text-xs font-bold text-midnight">
                  {review.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-midnight">
                    {review.name}
                  </p>
                  <p className="text-xs text-muted">{review.profile}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
