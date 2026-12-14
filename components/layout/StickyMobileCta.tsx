import { Calendar, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BOOKING_HREF } from "@/lib/constants";
import { getContactLinks } from "@/lib/contact";

export function StickyMobileCta() {
  const contact = getContactLinks();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-md md:hidden">
      <div className="mx-auto flex h-11 max-w-lg items-center justify-between gap-2">
        {contact ? (
          <>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-white whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <a
              href={contact.telHref}
              aria-label="Chiama"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-midnight"
            >
              <Phone className="h-4 w-4" />
            </a>
            <Button
              href={BOOKING_HREF}
              variant="primary"
              className="h-11 px-4 py-0 text-xs"
            >
              <Calendar className="mr-1.5 h-3.5 w-3.5 shrink-0" />
              <span>1ª Consulenza</span>
            </Button>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold leading-tight text-midnight">
              Prima consulenza gratuita
            </p>
            <Button
              href={BOOKING_HREF}
              variant="primary"
              className="h-10 px-4 py-0 text-xs"
            >
              Prenota ora
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
