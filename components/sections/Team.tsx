import { Calendar, MessageCircle, Phone } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKING_HREF, SECTION_IDS, TEAM_MEMBERS } from "@/lib/constants";
import { getAdvisorContactLinks } from "@/lib/contact";

export function Team() {
  return (
    <section
      id={SECTION_IDS.team}
      className="border-b border-slate-200 bg-white py-16 md:py-24"
    >
      <SectionContainer>
        <SectionHeading
          eyebrow="Chi siamo"
          title="I tuoi consulenti del credito sul territorio"
          subtitle="Nessun call center anonimo: parli direttamente con Filippo Carriero e Marco Gorla, presenti a Inzago, in Martesana e tra Milano e Bergamo."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {TEAM_MEMBERS.map((member) => {
            const advisorContact = getAdvisorContactLinks(member.id);

            return (
              <article
                key={member.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-surface-light"
              >
                <div className="grid flex-1 sm:grid-cols-12">
                  {/* Editorial Portrait Slot */}
                  <div className="relative min-h-[260px] bg-midnight sm:col-span-5 sm:min-h-full">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={`${member.name} – ${member.role}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-midnight via-[#12325b] to-primary-dark p-6 text-center text-white">
                        <span className="font-display text-4xl font-bold tracking-tight text-white">
                          {member.initials}
                        </span>
                        <span className="mt-2 text-xs font-medium text-sky-200">
                          {member.name}
                        </span>
                        <span className="mt-1 text-[11px] text-slate-300">
                          Consulente del Credito
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bio & Direct Contact */}
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                    <div>
                      <p className="text-xs font-medium text-primary">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-midnight">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        {member.territory}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-700">
                        {member.bio}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200 pt-4 text-xs font-medium text-muted">
                        {member.focus.map((item, idx) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
                      {advisorContact?.telHref ? (
                        <a
                          href={advisorContact.telHref}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-midnight whitespace-nowrap transition-colors hover:border-midnight"
                        >
                          <Phone className="h-3.5 w-3.5 text-primary" />
                          <span>Chiama</span>
                        </a>
                      ) : (
                        <a
                          href={BOOKING_HREF}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-primary bg-primary px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-primary-dark"
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Prenota con {member.name.split(" ")[0]}</span>
                        </a>
                      )}

                      {advisorContact?.whatsappHref && (
                        <a
                          href={advisorContact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#09614b]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SectionContainer>
    </section>
  );
}
