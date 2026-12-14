import { addDays } from "date-fns";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { bookingConfig } from "@/lib/booking/config";
import {
  generateSlotsForDate,
  isValidBookingDate,
  slotsOverlap,
  type TimeSlot,
} from "@/lib/booking/slots";
import {
  getAggregatedCalendarIds,
  getMultiCalendarBusyBlocks,
} from "@/lib/google/busy-times";
import { getAuthorizedCalendarClient } from "@/lib/google/auth";
import { BRAND, getEmploymentTypeLabel } from "@/lib/constants";

export class BookingValidationError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "BookingValidationError";
    this.status = status;
  }
}

export async function getAvailableSlots(date: string): Promise<TimeSlot[]> {
  if (!isValidBookingDate(date)) return [];

  const slots = generateSlotsForDate(date);
  if (slots.length === 0) return [];

  const calendarIds = getAggregatedCalendarIds();
  if (calendarIds.length === 0) {
    return slots;
  }

  const calendar = await getAuthorizedCalendarClient();

  const { timezone } = bookingConfig;
  const timeMin = fromZonedTime(`${date}T00:00:00`, timezone).toISOString();
  const timeMax = addDays(
    fromZonedTime(`${date}T00:00:00`, timezone),
    1,
  ).toISOString();

  const busyBlocks = await getMultiCalendarBusyBlocks(
    calendar,
    calendarIds,
    timeMin,
    timeMax,
  );

  return slots.filter((slot) => {
    const slotStart = new Date(slot.start);
    const slotEnd = new Date(slot.end);

    return !busyBlocks.some((block) =>
      slotsOverlap(
        slotStart,
        slotEnd,
        new Date(block.start),
        new Date(block.end),
      ),
    );
  });
}

export type BookingPayload = {
  start: string;
  name: string;
  email: string;
  phone: string;
  employmentType?: string;
  propertyPrice?: number;
  mortgageAmount?: number;
  note?: string;
};

function formatEuro(amount: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export async function createBooking(
  payload: BookingPayload,
): Promise<{ eventId: string; htmlLink?: string | null }> {
  const {
    start,
    name,
    email,
    phone,
    employmentType,
    propertyPrice,
    mortgageAmount,
    note,
  } = payload;

  const startDate = new Date(start);

  if (Number.isNaN(startDate.getTime())) {
    throw new BookingValidationError("Orario selezionato non valido.", 400);
  }

  const dateKey = formatInTimeZone(
    startDate,
    bookingConfig.timezone,
    "yyyy-MM-dd",
  );

  if (!isValidBookingDate(dateKey)) {
    throw new BookingValidationError(
      "La data selezionata non è più disponibile.",
      400,
    );
  }

  const available = await getAvailableSlots(dateKey);
  const stillFree = available.some((slot) => slot.start === start);

  if (!stillFree) {
    throw new BookingValidationError(
      "Questa fascia oraria non è più disponibile. Scegline un'altra.",
      409,
    );
  }

  const endDate = new Date(
    startDate.getTime() + bookingConfig.slotDurationMinutes * 60 * 1000,
  );

  const calendar = await getAuthorizedCalendarClient();
  const calendarIds = getAggregatedCalendarIds();
  const primaryCalendarId =
    process.env.GOOGLE_CALENDAR_ID?.trim() || calendarIds[0];

  if (!primaryCalendarId) {
    throw new Error("GOOGLE_CALENDAR_ID mancante per la registrazione.");
  }

  const ltvPercent =
    propertyPrice && propertyPrice > 0 && mortgageAmount && mortgageAmount > 0
      ? Math.round((mortgageAmount / propertyPrice) * 100)
      : null;

  const descriptionLines = [
    `Cliente: ${name}`,
    `Telefono: ${phone}`,
    `Email: ${email}`,
    employmentType
      ? `Situazione lavorativa: ${getEmploymentTypeLabel(employmentType)}`
      : null,
    propertyPrice && propertyPrice > 0
      ? `Costo casa stimato: ${formatEuro(propertyPrice)}`
      : null,
    mortgageAmount && mortgageAmount > 0
      ? `Importo mutuo richiesto: ${formatEuro(mortgageAmount)}`
      : null,
    ltvPercent !== null ? `LTV indicativo: ${ltvPercent}%` : null,
    note ? `Note cliente: ${note}` : null,
    "",
    `Prenotazione prima consulenza gratuita dal sito ${BRAND.name} (${BRAND.founders}).`,
  ].filter((line): line is string => line !== null);

  const summarySuffix =
    mortgageAmount && mortgageAmount > 0
      ? ` (${formatEuro(mortgageAmount)})`
      : "";

  // NOTE: Do NOT pass `attendees` when authenticating via a Google Service Account.
  // Without Google Workspace Domain-Wide Delegation, passing `attendees` causes
  // Google Calendar API to reject the request with 403 `forbiddenForServiceAccounts`
  // even when the calendar is properly shared with edit permissions.
  const event = await calendar.events.insert({
    calendarId: primaryCalendarId,
    requestBody: {
      summary: `Prima Consulenza Mutuo: ${name}${summarySuffix}`,
      description: descriptionLines.join("\n"),
      start: {
        dateTime: startDate.toISOString(),
        timeZone: bookingConfig.timezone,
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: bookingConfig.timezone,
      },
      reminders: {
        useDefault: true,
      },
    },
  });

  return {
    eventId: event.data.id ?? "",
    htmlLink: event.data.htmlLink,
  };
}
