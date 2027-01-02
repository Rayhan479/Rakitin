/**
 * Memformat nominal Rupiah penuh tanpa spasi setelah "Rp" dan tanpa desimal.
 * Contoh: 10000000 -> "Rp10.000.000", -500000 -> "-Rp500.000".
 */
export function formatRupiah(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(abs);
  return amount < 0 ? `-Rp${formatted}` : `Rp${formatted}`;
}
