"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BRAND, FAQS, SECTION_IDS } from "@/lib/constants";

export function QuickFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id={SECTION_IDS.faq}
      className="overflow-x-clip bg-surface-light py-10 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading + Desktop Territorial Block */}
          <FadeIn className="min-w-0 lg:col-span-4">
            <p className="text-xs font-semibold text-primary sm:text-sm sm:font-medium">
              Domande frequenti
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-[1.15] tracking-tight text-midnight text-balance sm:mt-2.5 sm:text-3xl">
              Risposte chiare prima di scegliere il mutuo
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">
              Tutte le informazioni essenziali su costi, tempi di prefattibilità,
              garanzia CONSAP, contratti di lavoro e operatività sul territorio.
            </p>

            {/* Territorial Block on Desktop (left rail) */}
            <div className="mt-8 hidden rounded-xl border border-slate-200 bg-white p-5 lg:block">
              <h3 className="font-display text-sm font-bold text-midnight">
                Area operativa · {BRAND.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Consulenza mutui in presenza su appuntamento a Inzago per
                privati e famiglie in tutta la Lombardia:
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-700">
                {BRAND.territories.join(" · ")}
              </p>
            </div>
          </FadeIn>

          {/* Clean Simple Vertical Accordion with Smooth Slide */}
          <FadeIn delay={90} className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-4 sm:px-7">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;

                return (
                  <div key={faq.id} className="py-3 sm:py-5">
                    <button
                      type="button"
                      onClick={() => toggle(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex min-h-[42px] w-full items-center justify-between gap-4 text-left sm:min-h-[44px]"
                    >
                      <span className="font-display text-sm font-semibold leading-snug text-midnight transition-colors hover:text-primary sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`faq-panel-${faq.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-2 text-[13px] leading-relaxed text-muted sm:pt-3 sm:text-sm">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Territorial Horizontal Strip on Mobile (< lg) */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 lg:hidden">
              <p className="font-display text-xs font-bold text-midnight">
                Area operativa · {BRAND.name}
              </p>
              <div className="no-scrollbar mt-2 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-xs text-slate-700">
                {BRAND.territories.map((town, idx) => (
                  <span key={town} className="inline-flex shrink-0 items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                    <span>{town}</span>
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </SectionContainer>
    </section>
  );
}
