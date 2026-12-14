import Link from "next/link";
import { BrandWordmark } from "@/components/ui/BrandMark";
import { SectionContainer } from "@/components/ui/SectionContainer";
import {
  BOOKING_HREF,
  BRAND,
  LEGAL_ADVISORS,
  NAV_LINKS,
  PRIVACY_PATH,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-midnight pb-[calc(4.25rem+env(safe-area-inset-bottom))] text-slate-300 md:pb-0">
      <SectionContainer className="py-6 sm:py-10 md:py-12">
        {/* Top Row: MutuInzago Wordmark + Single-line mobile nav */}
        <div className="flex flex-col gap-3.5 border-b border-slate-800 pb-4 sm:gap-5 sm:pb-7 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1 sm:gap-1.5">
            <Link
              href="/"
              className="inline-flex w-fit items-center whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
            >
              <BrandWordmark light />
            </Link>
            <p className="text-[11px] text-slate-400 sm:text-xs">
              {BRAND.tagline} · {BRAND.areaLine}
            </p>
          </div>

          <nav
            aria-label="Link footer"
            className="no-scrollbar flex items-center gap-4 overflow-x-auto whitespace-nowrap text-[11px] font-medium text-slate-300 sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:overflow-visible sm:text-xs"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BOOKING_HREF}
              className="shrink-0 transition-colors hover:text-white"
            >
              Prenota gratis
            </a>
            <Link
              href={PRIVACY_PATH}
              className="shrink-0 transition-colors hover:text-white"
            >
              Privacy
            </Link>
          </nav>
        </div>

        {/* Bottom Regulatory Disclosure for Both Advisors (no IVASS, no copyright line) */}
        <div className="mt-4 space-y-3.5 sm:mt-6 sm:space-y-5">
          <div className="divide-y divide-slate-800 overflow-hidden rounded-lg border border-slate-800 bg-navy/60 sm:grid sm:grid-cols-2 sm:gap-4 sm:divide-y-0 sm:overflow-visible sm:border-0 sm:bg-transparent">
            {LEGAL_ADVISORS.map((advisor) => (
              <div
                key={advisor.name}
                className="px-3 py-2.5 text-[11px] leading-snug text-slate-300 sm:rounded-lg sm:border sm:border-slate-800 sm:bg-navy/60 sm:px-4 sm:py-3 sm:text-xs sm:leading-relaxed"
              >
                <span className="font-semibold text-white">{advisor.name}</span>
                <span className="mx-1.5 text-slate-600 sm:hidden">·</span>
                <span className="text-slate-400 sm:mt-1 sm:block">
                  {advisor.disclosure} – P.IVA{" "}
                  <span className="tabular-nums text-slate-300">
                    {advisor.vatNumber}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-800 pt-3.5 text-[10px] leading-snug text-slate-400 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:pt-4 sm:text-[11px] sm:leading-relaxed">
            <p className="max-w-4xl">
              Messaggio pubblicitario con finalità promozionale. Prima della
              conclusione del contratto prendere visione delle Informazioni
              Generali sul Credito Immobiliare e dei Fogli Informativi
              disponibili presso gli istituti di credito eroganti. La
              concessione del finanziamento è subordinata all&apos;approvazione
              dell&apos;istituto erogante.
            </p>
            <Link
              href={PRIVACY_PATH}
              className="hidden shrink-0 underline underline-offset-2 transition-colors hover:text-white sm:inline"
            >
              Informativa Privacy
            </Link>
          </div>
        </div>
      </SectionContainer>
    </footer>
  );
}
