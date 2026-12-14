import { ArrowRight } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BOOKING_HREF,
  EDITORIAL_IMAGES,
  PAIN_POINTS,
  SECTION_IDS,
} from "@/lib/constants";

export function PainPoints() {
  return (
    <section
      id={SECTION_IDS.metodo}
      className="border-b border-slate-200 bg-surface-light py-16 md:py-24"
    >
      <SectionContainer>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Documentary Office Advisory Photography */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-midnight sm:min-h-[360px]">
              <img
                src={EDITORIAL_IMAGES.advisory}
                alt="Consulenti del credito analizzano planimetrie e prospetti di confronto mutui in ufficio"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium text-sky-200">
                  Consulenza indipendente
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-white">
                  Non ti limitiamo alle condizioni di una sola filiale: mettiamo
                  le banche a confronto sul tuo profilo reale.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Numbered Resolutions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <SectionHeading
              eyebrow="Perché un consulente dedicato"
              title="Superiamo gli ostacoli più comuni nella richiesta del mutuo"
              subtitle="Prima di firmare una proposta immobiliare o rinunciare dopo una prima risposta negativa, analizziamo i numeri concreti."
            />

            <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
              {PAIN_POINTS.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-lg font-bold tabular-nums text-primary">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-bold text-midnight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <a
                href={BOOKING_HREF}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-midnight"
              >
                <span>Parla del tuo caso nella prima consulenza gratuita</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
