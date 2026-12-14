import { NextResponse } from "next/server";
import { isGoogleCalendarConfigured } from "@/lib/booking/config";
import { EMPLOYMENT_TYPES } from "@/lib/constants";
import { BookingValidationError, createBooking } from "@/lib/google/calendar";
import { getGoogleCalendarErrorMessage } from "@/lib/google/errors";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const VALID_EMPLOYMENT_VALUES = new Set<string>(
  EMPLOYMENT_TYPES.map((item) => item.value),
);

function parseOptionalEuroAmount(raw: unknown): number | undefined {
  if (raw === undefined || raw === null || raw === "") return undefined;
  if (typeof raw === "number") {
    return Number.isFinite(raw) && raw > 0 ? Math.round(raw) : undefined;
  }
  if (typeof raw === "string") {
    const cleaned = raw.replace(/[^\d]/g, "");
    if (!cleaned) return undefined;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
  }
  return undefined;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Richiesta non valida." },
      { status: 400 },
    );
  }

  const {
    start,
    name,
    email,
    phone,
    employmentType,
    propertyPrice,
    mortgageAmount,
    note,
    privacyAccepted,
  } = body as Record<string, unknown>;

  if (privacyAccepted !== true) {
    return NextResponse.json(
      { error: "Devi accettare l'informativa privacy per prenotare." },
      { status: 400 },
    );
  }

  if (typeof start !== "string" || !start) {
    return NextResponse.json(
      { error: "Seleziona una fascia oraria." },
      { status: 400 },
    );
  }

  if (typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json(
      { error: "Inserisci nome e cognome." },
      { status: 400 },
    );
  }

  if (typeof email !== "string" || !isValidEmail(email.trim())) {
    return NextResponse.json(
      { error: "Inserisci un indirizzo email valido." },
      { status: 400 },
    );
  }

  if (typeof phone !== "string" || phone.trim().length < 6) {
    return NextResponse.json(
      { error: "Inserisci un numero di telefono valido." },
      { status: 400 },
    );
  }

  if (
    typeof employmentType !== "string" ||
    !VALID_EMPLOYMENT_VALUES.has(employmentType)
  ) {
    return NextResponse.json(
      { error: "Seleziona la tua situazione lavorativa." },
      { status: 400 },
    );
  }

  const parsedPropertyPrice = parseOptionalEuroAmount(propertyPrice);
  const parsedMortgageAmount = parseOptionalEuroAmount(mortgageAmount);

  if (!parsedMortgageAmount || parsedMortgageAmount < 5000) {
    return NextResponse.json(
      { error: "Inserisci l'importo del mutuo richiesto (es. 160.000 €)." },
      { status: 400 },
    );
  }

  if (parsedPropertyPrice !== undefined && parsedPropertyPrice < 10000) {
    return NextResponse.json(
      { error: "Inserisci un costo casa valido (es. 220.000 €)." },
      { status: 400 },
    );
  }

  const noteValue =
    typeof note === "string" && note.trim() ? note.trim() : undefined;

  if (!isGoogleCalendarConfigured()) {
    console.log("[Booking Submitted - Offline/Local]", {
      start,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      employmentType,
      propertyPrice: parsedPropertyPrice,
      mortgageAmount: parsedMortgageAmount,
      note: noteValue,
    });
    return NextResponse.json({ ok: true, status: "confirmed" });
  }

  try {
    const result = await createBooking({
      start,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      employmentType,
      propertyPrice: parsedPropertyPrice,
      mortgageAmount: parsedMortgageAmount,
      note: noteValue,
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    console.error("[api/book]", error);

    if (error instanceof BookingValidationError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { error: getGoogleCalendarErrorMessage(error, "booking") },
      { status: 500 },
    );
  }
}
