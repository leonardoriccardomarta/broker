import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

export function Process() {
  return (
    <section className="border-b border-slate-800 bg-midnight py-12 text-white sm:py-16 md:py-24">
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Il percorso operativo"
            title="Come lavoriamo, dalla prima analisi fino al rogito"
            subtitle="Quattro passaggi chiari e tracciabili per arrivare alla delibera senza sorprese sui costi e sui tempi."
            dark
          />
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <FadeIn key={step.number} delay={index * 70} className="h-full">
              <article className="group relative flex h-full flex-col justify-between bg-midnight p-5 transition-colors duration-300 hover:bg-[#0f284a] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-sky-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3.5 sm:pb-4">
                    <span className="font-display text-xl font-bold tabular-nums text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5 sm:text-2xl">
                      {step.number}
                    </span>
                    <span className="text-[11px] font-medium tracking-wide text-slate-400 sm:text-xs">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold tracking-wide text-white sm:mt-5 sm:text-lg">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:mt-2.5">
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
