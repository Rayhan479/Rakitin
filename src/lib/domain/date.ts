const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

/**
 * Memformat tanggal ke format Indonesia dengan zona waktu Asia/Jakarta.
 * Contoh: "2026-12-12T00:00:00.000Z" -> "12 Desember 2026".
 */
export function formatIndonesianDate(date: Date | string): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  return DATE_FORMATTER.format(parsed);
}
