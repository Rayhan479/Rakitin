export interface DomainGoalItem {
  quantity: number;
  estimatedPrice: number;
  purchaseStatus: "UNPURCHASED" | "PURCHASED";
}

export interface DomainTransaction {
  type: "DEPOSIT" | "PURCHASE" | "ADJUSTMENT";
  amount: number;
}

export interface GoalFinancialSummary {
  totalEstimatedBudget: number;
  fundsCollected: number;
  totalPurchases: number;
  availableBalance: number;
  deficit: number;
  savingsProgress: number;
  purchaseProgress: number;
  isOverEstimate: boolean;
}

/**
 * Menghitung ringkasan dana, saldo simulasi, defisit, dan progres ganda
 * secara murni dari daftar barang dan riwayat transaksi.
 */
export function calculateGoalSummary(
  items: readonly DomainGoalItem[],
  transactions: readonly DomainTransaction[]
): GoalFinancialSummary {
  const totalEstimatedBudget = items.reduce(
    (sum, item) => sum + item.quantity * item.estimatedPrice,
    0
  );

  let fundsCollected = 0;
  let totalPurchases = 0;

  for (const trx of transactions) {
    if (trx.type === "DEPOSIT" || trx.type === "ADJUSTMENT") {
      fundsCollected += trx.amount;
    } else if (trx.type === "PURCHASE") {
      totalPurchases += trx.amount;
    }
  }

  const availableBalance = Math.max(0, fundsCollected - totalPurchases);
  const deficit = Math.max(0, totalPurchases - fundsCollected);

  const savingsProgress =
    totalEstimatedBudget <= 0 || fundsCollected <= 0
      ? 0
      : Math.min(100, Math.round((fundsCollected / totalEstimatedBudget) * 100));

  const purchasedCount = items.filter(
    (item) => item.purchaseStatus === "PURCHASED"
  ).length;
  const purchaseProgress =
    items.length === 0 ? 0 : Math.round((purchasedCount / items.length) * 100);

  const isOverEstimate = fundsCollected > totalEstimatedBudget;

  return {
    totalEstimatedBudget,
    fundsCollected,
    totalPurchases,
    availableBalance,
    deficit,
    savingsProgress,
    purchaseProgress,
    isOverEstimate,
  };
}
