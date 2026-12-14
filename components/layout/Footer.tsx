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
    <footer className="border-t border-slate-800 bg-midnight pb-24 text-slate-300 md:pb-10">
      <SectionContainer className="py-8 sm:py-12 md:py-14">
        {/* Top Row: MutuInzago Wordmark + Quiet Navigation */}
        <div className="flex flex-col gap-5 border-b border-slate-800 pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5 sm:space-y-2">
            <Link
              href="/"
              className="inline-flex items-center whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
            >
              <BrandWordmark light />
            </Link>
            <p className="text-xs text-slate-400">
              {BRAND.tagline} · {BRAND.areaLine}
            </p>
          </div>

          <nav
            aria-label="Link footer"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-300 sm:gap-x-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BOOKING_HREF}
              className="transition-colors hover:text-white"
            >
              Prima consulenza gratuita
            </a>
            <Link
              href={PRIVACY_PATH}
              className="transition-colors hover:text-white"
            >
              Informativa Privacy
            </Link>
          </nav>
        </div>

        {/* Bottom Regulatory Disclosure for Both Advisors (no IVASS, no copyright line) */}
        <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
          <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4">
            {LEGAL_ADVISORS.map((advisor) => (
              <div
                key={advisor.name}
                className="rounded-lg border border-slate-800 bg-navy/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300 sm:px-4 sm:py-3.5"
              >
                <p className="font-semibold text-white">{advisor.name}</p>
                <p className="mt-0.5 text-[11px] text-slate-400 sm:mt-1 sm:text-xs">
                  {advisor.disclosure} – P.IVA{" "}
                  <span className="tabular-nums text-slate-300">
                    {advisor.vatNumber}
                  </span>
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 border-t border-slate-800 pt-4 text-[11px] leading-relaxed text-slate-400 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-5">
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
              className="shrink-0 underline underline-offset-2 transition-colors hover:text-white"
            >
              Informativa Privacy
            </Link>
          </div>
        </div>
      </SectionContainer>
    </footer>
  );
}
