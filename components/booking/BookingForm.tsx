"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { addDays, format, parseISO } from "date-fns";
import { it } from "date-fns/locale";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { MiniCalendar } from "@/components/booking/MiniCalendar";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { clientBookingConfig as defaults } from "@/lib/booking/client-config";
import {
  EMPLOYMENT_TYPES,
  PRIVACY_PATH,
  getEmploymentTypeLabel,
  type EmploymentType,
} from "@/lib/constants";
import { parseDateKey } from "@/lib/booking/parse-date";

type Slot = {
  start: string;
  end: string;
  label: string;
};

type Step = "datetime" | "details" | "success";

type BookingUiConfig = {
  slotDurationMinutes: number;
  daysAhead: number;
  workingDays: number[];
};

type DateOption = {
  value: string;
  weekday: string;
  dayNum: string;
  monthShort: string;
};

function buildDateOptions(config: BookingUiConfig): DateOption[] {
  const options: DateOption[] = [];
  const today = new Date();

  for (let i = 0; i < config.daysAhead; i++) {
    const date = addDays(today, i);
    const day = date.getDay();
    if (!config.workingDays.includes(day)) continue;

    options.push({
      value: format(date, "yyyy-MM-dd"),
      weekday: format(date, "EEE", { locale: it }).replace(".", ""),
      dayNum: format(date, "d", { locale: it }),
      monthShort: format(date, "MMM", { locale: it }).replace(".", ""),
    });
  }

  return options;
}

function formatNumberInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return new Intl.NumberFormat("it-IT").format(Number(digits));
}

function parseNumberInput(formatted: string): number {
  const digits = formatted.replace(/\D/g, "");
  return digits ? Number(digits) : 0;
}

export function BookingForm() {
  const [uiConfig, setUiConfig] = useState<BookingUiConfig>(defaults);
  const dateOptions = useMemo(() => buildDateOptions(uiConfig), [uiConfig]);
  const [step, setStep] = useState<Step>("datetime");
  const [date, setDate] = useState<string | null>(null);
  const selectedDate = date ?? dateOptions[0]?.value ?? "";
  const [showMobileMonthPicker, setShowMobileMonthPicker] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [employmentType, setEmploymentType] = useState<EmploymentType>(
    "dipendente_indeterminato",
  );
  const [propertyPriceInput, setPropertyPriceInput] = useState("");
  const [mortgageAmountInput, setMortgageAmountInput] = useState("");
  const [note, setNote] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const selectedDateLabel = selectedDate
    ? format(parseDateKey(selectedDate), "EEEE d MMMM", { locale: it })
    : "";

  const propertyPriceNum = parseNumberInput(propertyPriceInput);
  const mortgageAmountNum = parseNumberInput(mortgageAmountInput);
  const estimatedLtv =
    propertyPriceNum > 0 && mortgageAmountNum > 0
      ? Math.round((mortgageAmountNum / propertyPriceNum) * 100)
      : null;

  const loadSlots = useCallback(async (nextDate: string) => {
    if (!nextDate) return;

    setLoadingSlots(true);
    setError(null);
    setSelectedSlot(null);

    try {
      const res = await fetch(`/api/slots?date=${nextDate}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Errore nel caricamento degli orari.");
      }

      setSlots(data.slots ?? []);
    } catch (err) {
      setSlots([]);
      setError(
        err instanceof Error
          ? err.message
          : "Impossibile caricare le fasce orarie.",
      );
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/booking-config")
      .then((res) => res.json())
      .then((data: BookingUiConfig) => setUiConfig(data))
      .catch(() => setUiConfig(defaults));
  }, []);

  useEffect(() => {
    if (!selectedDate) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch slots for selected day
    void loadSlots(selectedDate);
  }, [selectedDate, loadSlots]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlot) return;

    if (mortgageAmountNum < 5000) {
      setError("Inserisci l'importo del mutuo richiesto (es. 160.000 €).");
      return;
    }

    if (propertyPriceNum > 0 && propertyPriceNum < 10000) {
      setError("Inserisci un costo casa valido (es. 220.000 €).");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          start: selectedSlot.start,
          name,
          email,
          phone,
          employmentType,
          propertyPrice: propertyPriceNum > 0 ? propertyPriceNum : undefined,
          mortgageAmount: mortgageAmountNum,
          note,
          privacyAccepted,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Prenotazione non riuscita.");
      }

      setStep("success");
      trackEvent("booking_submit", { method: "form" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Prenotazione non riuscita.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "success" && selectedSlot) {
    const when = format(
      parseISO(selectedSlot.start),
      "EEEE d MMMM 'alle' HH:mm",
      { locale: it },
    );

    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-card sm:p-8 md:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success-light text-accent">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-midnight sm:mt-5 sm:text-2xl">
          Prima consulenza prenotata
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Abbiamo registrato la tua richiesta per{" "}
          <span className="font-semibold capitalize text-midnight">{when}</span>
          . Filippo Carriero o Marco Gorla ti ricontatterà prima
          dell&apos;appuntamento per confermare modalità e dettagli.
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 text-sm sm:mt-6 sm:grid-cols-2 sm:pt-5">
          <div>
            <dt className="text-xs text-muted">Situazione lavorativa</dt>
            <dd className="mt-0.5 font-semibold text-midnight">
              {getEmploymentTypeLabel(employmentType)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Importo mutuo richiesto</dt>
            <dd className="mt-0.5 font-semibold tabular-nums text-midnight">
              {mortgageAmountInput} €
              {propertyPriceInput ? ` (Casa: ${propertyPriceInput} €)` : ""}
            </dd>
          </div>
        </dl>

        <div className="mt-5 sm:mt-6">
          <Button
            type="button"
            variant="secondary"
            className="min-h-[46px] w-full sm:w-auto"
            onClick={() => {
              setStep("datetime");
              setSelectedSlot(null);
              setError(null);
            }}
          >
            Prenota un altro orario
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-card sm:p-7 md:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5 sm:mb-6 sm:pb-5">
        <div>
          <h3 className="font-display text-base font-bold text-midnight sm:text-xl">
            Prenota la prima consulenza gratuita
          </h3>
          <p className="mt-0.5 text-xs text-muted sm:mt-1 sm:text-sm">
            Durata {uiConfig.slotDurationMinutes} min · In ufficio a Inzago o
            telefonica
          </p>
        </div>
        <span className="text-xs font-semibold tabular-nums text-primary">
          {step === "datetime" ? "1/2 · Data e ora" : "2/2 · Dati pratica"}
        </span>
      </div>

      {step === "datetime" && (
        <div className="space-y-4 sm:space-y-6">
          <div className="grid items-start gap-4 sm:gap-6 md:grid-cols-2">
            {/* 1. Date picker: horizontal swipe date strip on mobile, full MiniCalendar on md+ */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-midnight">
                  1. Scegli il giorno
                </p>
                <button
                  type="button"
                  onClick={() => setShowMobileMonthPicker((prev) => !prev)}
                  className="inline-flex min-h-[32px] items-center gap-1 text-xs font-semibold text-primary md:hidden"
                >
                  <CalendarIcon className="h-3.5 w-3.5" />
                  <span>
                    {showMobileMonthPicker ? "Vista rapida" : "Calendario"}
                  </span>
                </button>
              </div>

              {/* Mobile Horizontal Date Scroller (< md) */}
              <div className="md:hidden">
                {!showMobileMonthPicker ? (
                  <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1">
                    {dateOptions.map((opt) => {
                      const active = selectedDate === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setDate(opt.value)}
                          className={`flex min-h-[66px] min-w-[60px] shrink-0 snap-start flex-col items-center justify-center rounded-xl border px-2.5 py-2 transition-all active:scale-[0.97] ${
                            active
                              ? "border-primary bg-primary text-white shadow-soft"
                              : "border-slate-200 bg-surface-light text-midnight hover:border-primary/40"
                          }`}
                        >
                          <span
                            className={`text-[10px] font-medium uppercase tracking-wide ${
                              active ? "text-sky-100" : "text-muted"
                            }`}
                          >
                            {opt.weekday}
                          </span>
                          <span className="mt-0.5 font-display text-base font-bold tabular-nums leading-none">
                            {opt.dayNum}
                          </span>
                          <span
                            className={`mt-0.5 text-[10px] capitalize ${
                              active ? "text-sky-100" : "text-muted"
                            }`}
                          >
                            {opt.monthShort}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <MiniCalendar
                    selectedDate={selectedDate}
                    onSelect={(next) => {
                      setDate(next);
                      setShowMobileMonthPicker(false);
                    }}
                    workingDays={uiConfig.workingDays}
                    daysAhead={uiConfig.daysAhead}
                  />
                )}
              </div>

              {/* Desktop Full Month Calendar (md+) */}
              <div className="hidden md:block">
                <MiniCalendar
                  selectedDate={selectedDate}
                  onSelect={setDate}
                  workingDays={uiConfig.workingDays}
                  daysAhead={uiConfig.daysAhead}
                />
              </div>
            </div>

            {/* 2. Time Slots: compact 3-column grid on mobile, 2-column grid on md+ */}
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-midnight">
                  2. Scegli l&apos;orario
                </p>
                {selectedDateLabel && (
                  <p className="text-xs font-medium capitalize text-muted">
                    {selectedDateLabel}
                  </p>
                )}
              </div>

              {loadingSlots ? (
                <div className="flex min-h-[120px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface-light text-sm text-muted md:min-h-[250px]">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span>Caricamento orari...</span>
                </div>
              ) : slots.length === 0 ? (
                <div className="flex min-h-[120px] items-center justify-center rounded-xl border border-slate-200 bg-surface-light px-4 text-center text-sm text-muted md:min-h-[250px]">
                  Nessuna fascia disponibile per questo giorno. Seleziona
                  un&apos;altra data.
                </div>
              ) : (
                <div className="grid max-h-[200px] grid-cols-3 gap-2 overflow-y-auto overscroll-contain pr-0.5 sm:grid-cols-4 md:max-h-[270px] md:grid-cols-2 md:pr-1">
                  {slots.map((slot) => {
                    const active = selectedSlot?.start === slot.start;
                    return (
                      <button
                        key={slot.start}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`flex min-h-[42px] items-center justify-center gap-1 rounded-lg border px-2 py-2 text-xs font-semibold tabular-nums transition-colors active:scale-[0.98] md:min-h-[44px] md:gap-1.5 md:px-3 ${
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-slate-200 bg-white text-midnight hover:border-primary/50 hover:bg-surface-light"
                        }`}
                      >
                        <Clock
                          className={`hidden h-3.5 w-3.5 md:block ${
                            active ? "text-white" : "text-primary"
                          }`}
                        />
                        <span>{slot.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button
            type="button"
            variant="primary"
            size="lg"
            className="min-h-[46px] w-full sm:min-h-[48px]"
            disabled={!selectedSlot}
            onClick={() => {
              setError(null);
              setStep("details");
            }}
          >
            Continua ai dettagli del mutuo
          </Button>
        </div>
      )}

      {step === "details" && selectedSlot && (
        <form onSubmit={handleSubmit} className="space-y-4 text-left sm:space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm sm:px-4 sm:py-3">
            <span className="font-semibold capitalize text-midnight">
              {format(parseISO(selectedSlot.start), "EEEE d MMMM 'alle' HH:mm", {
                locale: it,
              })}
            </span>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep("datetime");
              }}
              className="min-h-[36px] text-xs font-semibold text-primary hover:underline"
            >
              Cambia orario
            </button>
          </div>

          {/* Situazione lavorativa: compact 2-col grid even on mobile */}
          <fieldset>
            <legend className="mb-2 block text-sm font-semibold text-midnight">
              Situazione lavorativa *
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {EMPLOYMENT_TYPES.map((option) => {
                const active = employmentType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setEmploymentType(option.value)}
                    className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium leading-snug transition-colors active:scale-[0.99] sm:px-3.5 sm:py-2.5 sm:text-sm ${
                      active
                        ? "border-primary bg-primary/5 font-semibold text-midnight ring-1 ring-primary"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-surface-light"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Costo casa & Importo mutuo (side-by-side 2-col on mobile too!) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor="propertyPrice"
                className="mb-1.5 block text-xs font-semibold text-midnight sm:text-sm"
              >
                Costo casa (€)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-muted">
                  €
                </span>
                <input
                  id="propertyPrice"
                  type="text"
                  inputMode="numeric"
                  value={propertyPriceInput}
                  onChange={(e) =>
                    setPropertyPriceInput(formatNumberInput(e.target.value))
                  }
                  className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-7 pr-2.5 text-base tabular-nums text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:pl-8 sm:pr-3.5 sm:text-sm"
                  placeholder="220.000"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="mortgageAmount"
                className="mb-1.5 block text-xs font-semibold text-midnight sm:text-sm"
              >
                Importo mutuo (€) *
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-muted">
                  €
                </span>
                <input
                  id="mortgageAmount"
                  type="text"
                  inputMode="numeric"
                  required
                  value={mortgageAmountInput}
                  onChange={(e) =>
                    setMortgageAmountInput(formatNumberInput(e.target.value))
                  }
                  className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-7 pr-2.5 text-base tabular-nums text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:pl-8 sm:pr-3.5 sm:text-sm"
                  placeholder="175.000"
                />
              </div>
            </div>
          </div>

          {estimatedLtv !== null && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-surface-light px-3.5 py-2.5 text-xs sm:px-4">
              <span className="text-muted">
                LTV stimato:{" "}
                <strong className="tabular-nums text-midnight">
                  {estimatedLtv}%
                </strong>
              </span>
              <span className="font-medium text-primary">
                {estimatedLtv <= 80
                  ? "Fascia mutuo ordinario"
                  : estimatedLtv <= 100
                    ? "Valutabile con Garanzia CONSAP"
                    : "Verificheremo le opzioni in consulenza"}
              </span>
            </div>
          )}

          {/* Dati anagrafici */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-semibold text-midnight"
              >
                Nome e cognome *
              </label>
              <input
                id="name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
                placeholder="Mario Rossi"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-midnight"
              >
                Email *
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
                placeholder="mario.rossi@email.it"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-semibold text-midnight"
              >
                Telefono *
              </label>
              <input
                id="phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base tabular-nums text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
                placeholder="333 1234567"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="note"
              className="mb-1.5 block text-sm font-semibold text-midnight"
            >
              Note aggiuntive (opzionale)
            </label>
            <textarea
              id="note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
              placeholder="Es. prima casa a Inzago, surroga, preferenza telefonica o in ufficio..."
            />
          </div>

          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-surface-light px-3.5 py-3 text-xs leading-relaxed text-muted sm:px-4">
            <input
              type="checkbox"
              required
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-primary focus:ring-primary/30 sm:h-4 sm:w-4"
            />
            <span>
              Ho letto l&apos;
              <Link
                href={PRIVACY_PATH}
                target="_blank"
                className="font-semibold text-primary hover:underline"
              >
                informativa privacy
              </Link>{" "}
              e acconsento al trattamento dei miei dati per gestire la
              prenotazione della prima consulenza gratuita.
            </span>
          </label>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Primary Confirm on top on mobile, side-by-side on desktop */}
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:gap-3">
            <Button
              type="button"
              variant="secondary"
              className="min-h-[46px] w-full sm:w-auto"
              onClick={() => {
                setError(null);
                setStep("datetime");
              }}
            >
              Indietro
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="min-h-[48px] w-full flex-1"
              disabled={submitting || !privacyAccepted}
            >
              {submitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Registrazione in corso...</span>
                </span>
              ) : (
                "Conferma prima consulenza gratuita"
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
