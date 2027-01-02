import { describe, expect, it } from "vitest";
import { calculateGoalSummary } from "@/lib/domain/progress";
import { deriveGoalStatus } from "@/lib/domain/status";
import { formatRupiah } from "@/lib/domain/money";
import { formatIndonesianDate } from "@/lib/domain/date";

describe("calculateGoalSummary", () => {
  it("menangani tujuan tanpa data (items dan transaksi kosong)", () => {
    const result = calculateGoalSummary([], []);
    expect(result).toEqual({
      totalEstimatedBudget: 0,
      fundsCollected: 0,
      totalPurchases: 0,
      availableBalance: 0,
      deficit: 0,
      savingsProgress: 0,
      purchaseProgress: 0,
      isOverEstimate: false,
    });
  });

  it("menangani total estimasi 0 tanpa pembagian nol", () => {
    const result = calculateGoalSummary(
      [{ quantity: 1, estimatedPrice: 0, purchaseStatus: "UNPURCHASED" }],
      [{ type: "DEPOSIT", amount: 500000 }]
    );
    expect(result.totalEstimatedBudget).toBe(0);
    expect(result.fundsCollected).toBe(500000);
    expect(result.savingsProgress).toBe(0);
    expect(result.isOverEstimate).toBe(true);
  });

  it("menangani adjustment negatif dan defisit", () => {
    const result = calculateGoalSummary(
      [{ quantity: 1, estimatedPrice: 1000000, purchaseStatus: "PURCHASED" }],
      [
        { type: "DEPOSIT", amount: 600000 },
        { type: "ADJUSTMENT", amount: -800000 },
        { type: "PURCHASE", amount: 500000 },
      ]
    );
    expect(result.fundsCollected).toBe(-200000);
    expect(result.totalPurchases).toBe(500000);
    expect(result.availableBalance).toBe(0);
    expect(result.deficit).toBe(700000);
    expect(result.savingsProgress).toBe(0);
  });

  it("membatasi savingsProgress maksimal 100% saat dana melebihi estimasi", () => {
    const result = calculateGoalSummary(
      [{ quantity: 2, estimatedPrice: 500000, purchaseStatus: "UNPURCHASED" }],
      [{ type: "DEPOSIT", amount: 1500000 }]
    );
    expect(result.totalEstimatedBudget).toBe(1000000);
    expect(result.fundsCollected).toBe(1500000);
    expect(result.savingsProgress).toBe(100);
    expect(result.isOverEstimate).toBe(true);
  });

  it("menjaga savingsProgress tidak turun saat pembelian dicatat", () => {
    const result = calculateGoalSummary(
      [
        { quantity: 1, estimatedPrice: 1000000, purchaseStatus: "PURCHASED" },
        { quantity: 1, estimatedPrice: 1000000, purchaseStatus: "UNPURCHASED" },
      ],
      [
        { type: "DEPOSIT", amount: 1200000 },
        { type: "PURCHASE", amount: 1000000 },
      ]
    );
    expect(result.fundsCollected).toBe(1200000);
    expect(result.availableBalance).toBe(200000);
    expect(result.savingsProgress).toBe(60);
    expect(result.purchaseProgress).toBe(50);
  });
});

describe("deriveGoalStatus", () => {
  it("mengembalikan ARCHIVED jika archivedAt terisi", () => {
    expect(
      deriveGoalStatus({
        archivedAt: new Date("2026-08-10T00:00:00.000Z"),
        items: [{ purchaseStatus: "PURCHASED" }],
        transactionCount: 2,
      })
    ).toBe("ARCHIVED");
  });

  it("mengembalikan COMPLETED jika semua barang dibeli dan jumlah > 0", () => {
    expect(
      deriveGoalStatus({
        archivedAt: null,
        items: [{ purchaseStatus: "PURCHASED" }, { purchaseStatus: "PURCHASED" }],
        transactionCount: 2,
      })
    ).toBe("COMPLETED");
  });

  it("mengembalikan IN_PROGRESS jika ada barang belum dibeli atau ada transaksi", () => {
    expect(
      deriveGoalStatus({
        archivedAt: null,
        items: [{ purchaseStatus: "PURCHASED" }, { purchaseStatus: "UNPURCHASED" }],
        transactionCount: 1,
      })
    ).toBe("IN_PROGRESS");

    expect(
      deriveGoalStatus({
        archivedAt: null,
        items: [],
        transactionCount: 1,
      })
    ).toBe("IN_PROGRESS");
  });

  it("mengembalikan NOT_STARTED jika kosong tanpa barang dan transaksi", () => {
    expect(
      deriveGoalStatus({
        archivedAt: null,
        items: [],
        transactionCount: 0,
      })
    ).toBe("NOT_STARTED");
  });
});

describe("formatters", () => {
  it("memformat Rupiah tanpa spasi setelah Rp", () => {
    expect(formatRupiah(10000000)).toBe("Rp10.000.000");
    expect(formatRupiah(0)).toBe("Rp0");
    expect(formatRupiah(-500000)).toBe("-Rp500.000");
  });

  it("memformat tanggal Indonesia dengan zona waktu Asia/Jakarta", () => {
    expect(formatIndonesianDate("2026-12-12T00:00:00.000Z")).toBe(
      "12 Desember 2026"
    );
  });
});
