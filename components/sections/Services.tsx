import { ArrowRight, Check } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKING_HREF, SERVICES } from "@/lib/constants";

export function Services() {
  const [primaCasa, surroga, consolidamento, cessione] = SERVICES;

  return (
    <section
      id="servizi"
      className="border-b border-slate-200 bg-white py-16 md:py-24"
    >
      <SectionContainer>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Soluzioni di credito"
            title="Mutui e finanziamenti su misura per ogni progetto"
            subtitle="Confrontiamo oltre 25 banche partner per costruire una proposta trasparente e sostenibile nel tempo."
          />
          <a
            href={BOOKING_HREF}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary whitespace-nowrap transition-colors hover:text-midnight"
          >
            <span>Richiedi la prima consulenza gratuita</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
        </div>

        {/* Asymmetric Bento Grid with Photography */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Featured Wide Card: Mutuo Prima Casa + Couple Editorial Photo */}
          <article className="grid overflow-hidden rounded-xl border border-slate-200 bg-surface-light lg:col-span-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold tabular-nums text-primary">
                    {primaCasa.number}.
                  </span>
                  <span>{primaCasa.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-midnight sm:text-2xl">
                  {primaCasa.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {primaCasa.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-midnight">
                  {primaCasa.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-2">
                <a
                  href={BOOKING_HREF}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                >
                  <span>Verifica la fattibilità del mutuo</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[240px] bg-slate-200 lg:col-span-5 lg:min-h-full">
              {primaCasa.image && (
                <img
                  src={primaCasa.image}
                  alt={primaCasa.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </article>

          {/* 02. Surroga Card */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="font-semibold tabular-nums text-primary">
                  {surroga.number}.
                </span>
                <span>{surroga.category}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-midnight">
                {surroga.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {surroga.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight">
                {surroga.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-2">
              <a
                href={BOOKING_HREF}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
              >
                <span>Simula il risparmio sulla rata</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* 03. Consolidamento Card */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="font-semibold tabular-nums text-primary">
                  {consolidamento.number}.
                </span>
                <span>{consolidamento.category}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-midnight">
                {consolidamento.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {consolidamento.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight">
                {consolidamento.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-2">
              <a
                href={BOOKING_HREF}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
              >
                <span>Analizza le tue rate attuali</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>

          {/* 04. Prestiti & Cessione del Quinto Wide Card with Studio Photography */}
          <article className="grid overflow-hidden rounded-xl border border-slate-200 bg-surface-light lg:col-span-7 lg:grid-cols-12">
            <div className="relative min-h-[220px] bg-slate-200 lg:col-span-5 lg:min-h-full">
              {cessione.image && (
                <img
                  src={cessione.image}
                  alt={cessione.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold tabular-nums text-primary">
                    {cessione.number}.
                  </span>
                  <span>{cessione.category}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-midnight">
                  {cessione.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {cessione.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-midnight">
                  {cessione.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-2">
                <a
                  href={BOOKING_HREF}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-midnight"
                >
                  <span>Valuta la tua quota cedibile</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </SectionContainer>
    </section>
  );
}
