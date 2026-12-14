import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

export function Process() {
  return (
    <section className="border-b border-slate-800 bg-midnight py-16 text-white md:py-24">
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Il percorso operativo"
            title="Come lavoriamo, dalla prima analisi fino al rogito"
            subtitle="Quattro passaggi chiari e tracciabili per arrivare alla delibera senza sorprese sui costi e sui tempi."
            dark
          />
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <FadeIn key={step.number} delay={index * 70} className="h-full">
              <article className="group relative flex h-full flex-col justify-between bg-midnight p-6 transition-colors duration-300 hover:bg-[#0f284a] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-sky-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-slate-800 pb-4">
                    <span className="font-display text-2xl font-bold tabular-nums text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5">
                      {step.number}
                    </span>
                    <span className="text-xs font-medium tracking-wide text-slate-400">
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-wide text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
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
