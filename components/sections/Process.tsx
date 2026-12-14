import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

export function Process() {
  return (
    <section className="overflow-x-clip border-b border-slate-800 bg-midnight py-10 text-white sm:py-16 md:py-24">
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Il percorso operativo"
            title="Come lavoriamo, dalla prima analisi fino al rogito"
            subtitle="Quattro passaggi chiari e tracciabili per arrivare alla delibera senza sorprese sui costi e sui tempi."
            dark
          />
        </FadeIn>

        {/* Horizontal snap-scroll step cards on mobile, 2x2 / 4-col grid on md+ */}
        <div className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-px md:overflow-hidden md:rounded-xl md:border md:border-slate-800 md:bg-slate-800 md:px-0 md:pb-0 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <FadeIn
              key={step.number}
              delay={index * 70}
              className="w-[78vw] max-w-[290px] shrink-0 snap-center md:h-full md:w-auto md:max-w-none"
            >
              <article className="group relative flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#0d2240] p-5 transition-colors duration-300 hover:bg-[#0f284a] md:rounded-none md:border-0 md:bg-midnight md:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-sky-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3 sm:pb-4">
                    <span className="font-display text-xl font-bold tabular-nums text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5 sm:text-2xl">
                      {step.number}
                    </span>
                    <span className="text-[11px] font-medium tracking-wide text-slate-400 sm:text-xs">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-base font-semibold tracking-wide text-white sm:mt-5 sm:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-relaxed text-slate-300 sm:mt-2.5 sm:text-sm">
                    {step.description}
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
