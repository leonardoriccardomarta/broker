"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { addDays, format, parseISO } from "date-fns";
import { it } from "date-fns/locale";
import {
  AlertCircle,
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

function buildDateOptions(
  config: BookingUiConfig,
): { value: string; label: string }[] {
  const options: { value: string; label: string }[] = [];
  const today = new Date();

  for (let i = 0; i < config.daysAhead; i++) {
    const date = addDays(today, i);
    const day = date.getDay();
    if (!config.workingDays.includes(day)) continue;

    const value = format(date, "yyyy-MM-dd");
    options.push({
      value,
      label: format(date, "EEE d MMM", { locale: it }),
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
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-card sm:p-8 md:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success-light text-accent">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-xl font-bold text-midnight sm:text-2xl">
          Prima consulenza prenotata
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Abbiamo registrato la tua richiesta per{" "}
          <span className="font-semibold capitalize text-midnight">{when}</span>
          . Filippo Carriero o Marco Gorla ti ricontatterà prima
          dell&apos;appuntamento per confermare modalità e dettagli.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 text-sm sm:grid-cols-2">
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

        <div className="mt-6">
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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 sm:mb-6 sm:pb-5">
        <div>
          <h3 className="font-display text-lg font-bold text-midnight sm:text-xl">
            Prenota la prima consulenza gratuita
          </h3>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            Durata {uiConfig.slotDurationMinutes} min · In ufficio a Inzago o
            telefonica
          </p>
        </div>
        <span className="text-xs font-semibold tabular-nums text-primary">
          {step === "datetime"
            ? "Fase 1 di 2 · Data e ora"
            : "Fase 2 di 2 · Dati pratica"}
        </span>
      </div>

      {step === "datetime" && (
        <div className="space-y-5 sm:space-y-6">
          <div className="grid items-start gap-5 sm:gap-6 md:grid-cols-2">
            <div>
              <p className="mb-2.5 text-sm font-semibold text-midnight">
                1. Scegli il giorno
              </p>
              <MiniCalendar
                selectedDate={selectedDate}
                onSelect={setDate}
                workingDays={uiConfig.workingDays}
                daysAhead={uiConfig.daysAhead}
              />
            </div>

            <div>
              <p className="mb-1 text-sm font-semibold text-midnight">
                2. Scegli la fascia oraria
              </p>
              {selectedDateLabel && (
                <p className="mb-2.5 text-xs font-medium capitalize text-muted">
                  {selectedDateLabel}
                </p>
              )}

              {loadingSlots ? (
                <div className="flex min-h-[180px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface-light text-sm text-muted sm:min-h-[250px]">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span>Caricamento orari...</span>
                </div>
              ) : slots.length === 0 ? (
                <div className="flex min-h-[180px] items-center justify-center rounded-xl border border-slate-200 bg-surface-light px-4 text-center text-sm text-muted sm:min-h-[250px]">
                  Nessuna fascia disponibile per questo giorno. Seleziona
                  un&apos;altra data.
                </div>
              ) : (
                <div className="grid max-h-[240px] grid-cols-2 gap-2 overflow-y-auto overscroll-contain pr-1 sm:max-h-[270px]">
                  {slots.map((slot) => {
                    const active = selectedSlot?.start === slot.start;
                    return (
                      <button
                        key={slot.start}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold tabular-nums transition-colors active:scale-[0.98] ${
                          active
                            ? "border-primary bg-primary text-white"
                            : "border-slate-200 bg-white text-midnight hover:border-primary/50 hover:bg-surface-light"
                        }`}
                      >
                        <Clock
                          className={`h-3.5 w-3.5 ${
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
            className="min-h-[48px] w-full"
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
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-surface-light px-4 py-3 text-sm">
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

          {/* Situazione lavorativa */}
          <fieldset>
            <legend className="mb-2 block text-sm font-semibold text-midnight">
              Situazione lavorativa *
            </legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {EMPLOYMENT_TYPES.map((option) => {
                const active = employmentType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setEmploymentType(option.value)}
                    className={`min-h-[46px] rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors active:scale-[0.99] ${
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

          {/* Costo casa & Importo mutuo (text-base on mobile prevents iOS auto-zoom) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="propertyPrice"
                className="mb-1.5 block text-sm font-semibold text-midnight"
              >
                Costo della casa (€)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-semibold text-muted">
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
                  className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-8 pr-3.5 text-base tabular-nums text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
                  placeholder="es. 220.000"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="mortgageAmount"
                className="mb-1.5 block text-sm font-semibold text-midnight"
              >
                Importo mutuo richiesto (€) *
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-semibold text-muted">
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
                  className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-8 pr-3.5 text-base tabular-nums text-midnight outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
                  placeholder="es. 175.000"
                />
              </div>
            </div>
          </div>

          {estimatedLtv !== null && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-surface-light px-4 py-2.5 text-xs">
              <span className="text-muted">
                Percentuale finanziata (LTV stimato):{" "}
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
