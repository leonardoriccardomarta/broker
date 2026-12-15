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
      className="overflow-x-clip border-b border-slate-200 bg-white py-10 sm:py-16 md:py-24"
    >
      <SectionContainer>
        <FadeIn>
          <SectionHeading
            eyebrow="Chi siamo"
            title="I tuoi consulenti del credito sul territorio"
            subtitle="Nessun call center anonimo: parli direttamente con Filippo Carriero e Marco Gorla, presenti nel nostro ufficio a Inzago, in Martesana e tra Milano e Bergamo."
          />
        </FadeIn>

        {/* Mobile Horizontal Swipe Cards (< md) */}
        <div className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 md:hidden">
          {TEAM_MEMBERS.map((member) => {
            const advisorContact = getAdvisorContactLinks(member.id);

            return (
              <article
                key={member.id}
                className="flex w-[86vw] max-w-[345px] shrink-0 snap-center flex-col justify-between rounded-xl border border-slate-200 bg-surface-light p-4 shadow-soft"
              >
                <div>
                  {/* Compact Horizontal Portrait + Identity Header */}
                  <div className="flex items-center gap-3.5">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-midnight">
                      <img
                        src={member.photo}
                        alt={`${member.name} – ${member.role}`}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${member.photoPosition}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-primary">
                        {member.role}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-bold leading-tight text-midnight">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted">
                        {member.territory}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 text-[13px] leading-relaxed text-slate-700">
                    {member.bio}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200 pt-3 text-[11px] font-medium text-muted">
                    {member.focus.map((item, idx) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5"
                      >
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex gap-2 pt-1">
                  {advisorContact?.telHref ? (
                    <a
                      href={advisorContact.telHref}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-midnight whitespace-nowrap active:scale-[0.98]"
                    >
                      <Phone className="h-3.5 w-3.5 text-primary" />
                      <span>Chiama</span>
                    </a>
                  ) : (
                    <a
                      href={BOOKING_HREF}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98]"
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
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Full Editorial 2-Column Portrait Cards (md+) */}
        <div className="mt-12 hidden gap-8 md:grid md:grid-cols-2">
          {TEAM_MEMBERS.map((member, index) => {
            const advisorContact = getAdvisorContactLinks(member.id);

            return (
              <FadeIn key={member.id} delay={index * 100} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-surface-light transition-all duration-300 hover:border-slate-300 hover:shadow-card">
                  <div className="grid flex-1 lg:grid-cols-12">
                    {/* Portrait Slot */}
                    <div className="relative aspect-[4/4] overflow-hidden bg-midnight lg:col-span-5 lg:aspect-auto lg:min-h-full">
                      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                        <img
                          src={member.photo}
                          alt={`${member.name} – ${member.role}`}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover ${member.desktopPhotoClass}`}
                        />
                      </div>
                    </div>

                    {/* Bio & Direct Contact */}
                    <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-7">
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

                      <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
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
