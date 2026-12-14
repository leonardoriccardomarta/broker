import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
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
    <footer className="border-t border-slate-800 bg-midnight text-slate-300 pb-20 md:pb-10">
      <SectionContainer className="py-12 md:py-14">
        {/* Top Row: Personal Brand Wordmark + Quiet Navigation */}
        <div className="flex flex-col gap-6 border-b border-slate-800 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              <BrandMark light className="h-7 w-7" />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-xs text-slate-400">
              {BRAND.tagline} · {BRAND.areaLine}
            </p>
          </div>

          <nav
            aria-label="Link footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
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

        {/* Mandatory Regulatory Disclosure ONLY at the bottom for Filippo Carriero & Marco Gorla */}
        <div className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {LEGAL_ADVISORS.map((advisor) => (
              <div
                key={advisor.name}
                className="rounded-lg border border-slate-800 bg-navy/60 px-4 py-3.5 text-xs leading-relaxed text-slate-300"
              >
                <p className="font-semibold text-white">{advisor.name}</p>
                <p className="mt-1 text-slate-400">
                  {advisor.role} per conto di {advisor.company}, società di
                  mediazione creditizia iscritta all&apos;{advisor.oam}.
                </p>
                <p className="mt-1 tabular-nums text-slate-400">
                  P.IVA: {advisor.vatNumber}
                </p>
              </div>
            ))}
          </div>

          <p className="max-w-5xl text-[11px] leading-relaxed text-slate-400">
            Messaggio pubblicitario con finalità promozionale. Prima della
            conclusione del contratto prendere visione delle Informazioni
            Generali sul Credito Immobiliare e dei Fogli Informativi disponibili
            presso gli istituti di credito eroganti. La concessione del
            finanziamento è subordinata all&apos;approvazione dell&apos;istituto
            erogante.
          </p>

          <div className="flex flex-col gap-2 border-t border-slate-800 pt-5 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {BRAND.name} · {BRAND.founders}.
              Tutti i diritti riservati.
            </p>
            <Link
              href={PRIVACY_PATH}
              className="underline underline-offset-2 transition-colors hover:text-white"
            >
              Informativa Privacy
            </Link>
          </div>
        </div>
      </SectionContainer>
    </footer>
  );
}
