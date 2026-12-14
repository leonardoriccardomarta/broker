import { Calendar, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKING_HREF, SECTION_IDS, TEAM_MEMBERS } from "@/lib/constants";
import { getAdvisorContactLinks } from "@/lib/contact";

export function Team() {
  return (
    <section
      id={SECTION_IDS.team}
      className="border-b border-slate-200 bg-white py-12 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Chi siamo"
            title="I tuoi consulenti del credito sul territorio"
            subtitle="Nessun call center anonimo: parli direttamente con Filippo Carriero e Marco Gorla, presenti nel nostro ufficio a Inzago, in Martesana e tra Milano e Bergamo."
          />
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          {TEAM_MEMBERS.map((member, index) => {
            const advisorContact = getAdvisorContactLinks(member.id);

            return (
              <FadeIn key={member.id} delay={index * 100} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-surface-light transition-all duration-300 hover:border-slate-300 hover:shadow-card">
                  <div className="grid flex-1 sm:grid-cols-12">
                    {/* Portrait Slot: clean 4:5 crop on mobile, full stretch on sm+ */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-midnight sm:col-span-5 sm:aspect-auto sm:min-h-full">
                      <img
                        src={member.photo}
                        alt={`${member.name} – ${member.role}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Bio & Direct Contact */}
                    <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-7">
                      <div>
                        <p className="text-xs font-medium text-primary">
                          {member.role}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-midnight sm:text-2xl">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted">
                          {member.territory}
                        </p>

                        <p className="mt-3.5 text-sm leading-relaxed text-slate-700 sm:mt-4">
                          {member.bio}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200 pt-3.5 text-xs font-medium text-muted sm:pt-4">
                          {member.focus.map((item, idx) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-2"
                            >
                              {idx > 0 && <span aria-hidden="true">·</span>}
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2.5 pt-1 sm:mt-6 sm:pt-2">
                        {advisorContact?.telHref ? (
                          <a
                            href={advisorContact.telHref}
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-midnight whitespace-nowrap transition-all duration-200 hover:border-midnight hover:bg-slate-50 active:scale-[0.98]"
                          >
                            <Phone className="h-3.5 w-3.5 text-primary" />
                            <span>Chiama</span>
                          </a>
                        ) : (
                          <a
                            href={BOOKING_HREF}
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-primary bg-primary px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-primary-dark active:scale-[0.98]"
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
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#09614b] active:scale-[0.98]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </SectionContainer>
    </section>
  );
}
