import type { Metadata } from "next";
import Link from "next/link";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { BRAND, LEGAL_ADVISORS } from "@/lib/constants";
import { getContactLinks } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Informativa Privacy",
  description:
    "Informativa sul trattamento dei dati personali per le prenotazioni della prima consulenza gratuita sui mutui con ChiaveMutuo.",
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function getPrivacyEmail(): string {
  return process.env.PRIVACY_CONTACT_EMAIL?.trim() || BRAND.email;
}

export default function PrivacyPage() {
  const contact = getContactLinks();
  const privacyEmail = getPrivacyEmail();

  return (
    <div className="bg-white pt-28 pb-16 md:pt-32 md:pb-24">
      <SectionContainer>
        <article className="mx-auto max-w-3xl text-midnight">
          <Link
            href="/"
            className="text-sm font-medium text-primary transition-colors hover:text-primary-dark"
          >
            ← Torna alla home
          </Link>

          <h1 className="mt-6 font-display text-3xl font-bold md:text-4xl">
            Informativa Privacy
          </h1>
          <p className="mt-3 text-sm text-muted">
            Ultimo aggiornamento: dicembre 2026
          </p>

          <div className="mt-8 space-y-8 text-base leading-relaxed text-slate-700">
            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                1. Titolari e referenti del trattamento
              </h2>
              <p className="mt-3">
                I dati personali raccolti tramite il sito{" "}
                <strong>{BRAND.name}</strong> sono trattati da{" "}
                <strong>{BRAND.founders}</strong>, operanti quali collaboratori
                di mediazione creditizia per conto di Euroansa S.p.A. (iscritta
                all&apos;Elenco OAM al n. M191). Area operativa:{" "}
                {BRAND.areaLine}.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6 text-sm">
                {LEGAL_ADVISORS.map((advisor) => (
                  <li key={advisor.name}>
                    {advisor.name} — {advisor.role} ({advisor.company} ·{" "}
                    {advisor.oam}) · P.IVA: {advisor.vatNumber}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                2. Dati raccolti
              </h2>
              <p className="mt-3">
                Attraverso il modulo di prenotazione della prima consulenza
                gratuita possono essere raccolti i seguenti dati:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>nome e cognome</li>
                <li>indirizzo email e numero di telefono</li>
                <li>situazione lavorativa (dipendente tempo indeterminato/determinato, autonomo o pensionato)</li>
                <li>valore indicativo dell&apos;immobile e importo del mutuo richiesto</li>
                <li>eventuali note sulla richiesta</li>
                <li>giorno e orario scelti per l&apos;appuntamento</li>
              </ul>
              <p className="mt-3">
                Se utilizzi i pulsanti di chiamata o WhatsApp, il trattamento
                dei dati avviene secondo le modalità del tuo operatore
                telefonico o di WhatsApp.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                3. Finalità e base giuridica
              </h2>
              <p className="mt-3">I dati sono trattati per:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                <li>gestire la prenotazione della prima consulenza gratuita</li>
                <li>ricontattarti all&apos;orario concordato</li>
                <li>valutare preliminarmente la fattibilità della tua richiesta di mutuo o finanziamento</li>
              </ul>
              <p className="mt-3">
                La base giuridica del trattamento è l&apos;esecuzione di misure
                precontrattuali su tua richiesta (art. 6, par. 1, lett. b GDPR)
                e, ove applicabile, il consenso espresso tramite il modulo.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                4. Conservazione dei dati
              </h2>
              <p className="mt-3">
                I dati sono conservati per il tempo strettamente necessario a
                gestire la richiesta e l&apos;eventuale rapporto professionale,
                e comunque nei limiti previsti dalla normativa vigente.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                5. Comunicazione a terzi
              </h2>
              <p className="mt-3">
                I dati possono essere trattati da fornitori tecnici che
                supportano il funzionamento del sito e del calendario
                appuntamenti (hosting e gestione agenda), nominati responsabili
                del trattamento ove necessario. Non vendiamo né cediamo i tuoi
                dati a terzi per finalità promozionali esterne.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                6. I tuoi diritti
              </h2>
              <p className="mt-3">
                Puoi esercitare in qualsiasi momento i diritti previsti dagli
                artt. 15–22 GDPR (accesso, rettifica, cancellazione,
                limitazione, opposizione, portabilità) scrivendo ai recapiti
                indicati di seguito.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-midnight">
                7. Contatti
              </h2>
              <p className="mt-3">
                Per richieste relative alla privacy puoi contattare{" "}
                {BRAND.name}:
              </p>
              <ul className="mt-3 space-y-1">
                <li>
                  Email:{" "}
                  <a
                    href={`mailto:${privacyEmail}`}
                    className="font-semibold text-primary hover:underline"
                  >
                    {privacyEmail}
                  </a>
                </li>
                {contact ? (
                  <li>
                    Telefono:{" "}
                    <a
                      href={contact.telHref}
                      className="font-semibold text-primary hover:underline"
                    >
                      {contact.phoneDisplay || contact.telHref.replace("tel:", "")}
                    </a>
                  </li>
                ) : null}
              </ul>
            </section>
          </div>
        </article>
      </SectionContainer>
    </div>
  );
}
