import type { DomainGoalItem } from "./progress";

export type DerivedGoalStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "ARCHIVED";

export interface DeriveGoalStatusInput {
  archivedAt: Date | string | null;
  items: readonly Pick<DomainGoalItem, "purchaseStatus">[];
  transactionCount: number;
}

/**
 * Menurunkan status tujuan secara dinamis sesuai aturan PRD §12.1:
 * 1. archivedAt terisi -> ARCHIVED
 * 2. Semua barang PURCHASED dan jumlah barang > 0 -> COMPLETED
 * 3. Ada barang atau transaksi -> IN_PROGRESS
 * 4. Selain itu -> NOT_STARTED
 */
export function deriveGoalStatus({
  archivedAt,
  items,
  transactionCount,
}: DeriveGoalStatusInput): DerivedGoalStatus {
  if (archivedAt !== null) {
    return "ARCHIVED";
  }

  if (
    items.length > 0 &&
    items.every((item) => item.purchaseStatus === "PURCHASED")
  ) {
    return "COMPLETED";
  }

  if (items.length > 0 || transactionCount > 0) {
    return "IN_PROGRESS";
  }

  return "NOT_STARTED";
}
