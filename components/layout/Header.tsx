"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandWordmark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { BOOKING_HREF, NAV_LINKS } from "@/lib/constants";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${
        scrolled
          ? "border-slate-200/90 bg-white/95 shadow-soft backdrop-blur-md"
          : "border-slate-200/70 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line MutuInzago Brand Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
        >
          <BrandWordmark />
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-midnight after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <Button
            href={BOOKING_HREF}
            variant="primary"
            className="h-9 px-3.5 py-0 text-xs sm:h-10 sm:px-4 sm:text-sm"
          >
            <span className="hidden sm:inline">Prenota 1ª consulenza</span>
            <span className="sm:hidden">Prenota</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-midnight transition-colors hover:bg-surface-light active:scale-95 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Navigazione mobile"
            className="border-t border-slate-200 bg-white px-4 py-3 shadow-card"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center justify-between px-1 text-base font-medium text-midnight transition-colors active:bg-surface-light"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100">
              <Button
                href={BOOKING_HREF}
                variant="primary"
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] w-full text-sm"
              >
                Prenota la prima consulenza gratuita
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
