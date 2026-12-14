type GoogleApiError = {
  code?: number;
  status?: number;
  message?: string;
  errors?: { reason?: string; message?: string }[];
  response?: {
    status?: number;
    data?: {
      error?: {
        code?: number;
        message?: string;
        errors?: { reason?: string; message?: string }[];
      };
    };
  };
};

export function getGoogleCalendarErrorMessage(
  error: unknown,
  context: "slots" | "booking" = "slots",
): string {
  const err = error as GoogleApiError;
  const responseError = err.response?.data?.error;
  const message = responseError?.message ?? err.message ?? "";
  const reason =
    responseError?.errors?.[0]?.reason ?? err.errors?.[0]?.reason ?? "";
  const code = responseError?.code ?? err.response?.status ?? err.code ?? err.status;

  if (
    message.includes("invalid_grant") ||
    message.includes("Invalid JWT") ||
    message.includes("DECODER routines") ||
    reason === "authError"
  ) {
    return "Credenziali Google non valide. Controlla GOOGLE_PRIVATE_KEY e GOOGLE_SERVICE_ACCOUNT_EMAIL.";
  }

  if (
    reason === "forbiddenForServiceAccounts" ||
    message.includes("cannot invite attendees")
  ) {
    return "Configurazione inviti Google Calendar non supportata dal Service Account. Riprova ora.";
  }

  if (
    code === 403 ||
    reason === "forbidden" ||
    reason === "requiredAccessLevel" ||
    message.includes("Forbidden") ||
    message.includes("writer access")
  ) {
    return "Permessi insufficienti sul calendario Google. Verifica che il calendario GOOGLE_CALENDAR_ID sia condiviso con il service account con permesso 'Apportare modifiche agli eventi'.";
  }

  if (code === 404 || reason === "notFound") {
    return "Calendario Google non trovato. Verifica che GOOGLE_CALENDAR_ID corrisponda all'ID del calendario condiviso.";
  }

  if (
    message.includes("API has not been used") ||
    message.includes("accessNotConfigured")
  ) {
    return "Google Calendar API non abilitata nel progetto Google Cloud.";
  }

  if (context === "booking") {
    return "Non è stato possibile completare la prenotazione in questo momento. Riprova tra qualche istante o scrivici su WhatsApp.";
  }

  return "Impossibile caricare le fasce orarie.";
}
