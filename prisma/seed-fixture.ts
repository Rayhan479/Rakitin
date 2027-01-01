export const DEMO_USER = {
  id: "user_demo_rakitin",
  name: "Raka Pratama",
  email: "demo@rakitin.id",
  passwordPlain: "rakitin123",
} as const;

export interface SeedItem {
  id: string;
  name: string;
  quantity: number;
  estimatedPrice: number;
  actualPrice: number | null;
  purchaseStatus: "UNPURCHASED" | "PURCHASED";
  productUrl: string | null;
}

export interface SeedTransaction {
  id: string;
  itemId: string | null;
  type: "DEPOSIT" | "PURCHASE" | "ADJUSTMENT";
  amount: number;
  note: string | null;
}

export interface SeedGoal {
  id: string;
  title: string;
  category: string;
  targetDate: string | null;
  archivedAt: string | null;
  items: SeedItem[];
  transactions: SeedTransaction[];
}

/**
 * Angka agregat tujuan aktif (4 tujuan aktif, 1 tujuan arsip):
 * - Total Estimasi: 3.200.000 + 6.500.000 + 1.800.000 + 900.000 = 12.400.000
 * - Dana Terkumpul: 1.500.000 + 2.250.000 + 1.000.000 + 0 = 4.750.000
 * - Total Pembelian: 660.000 + 900.000 = 1.560.000
 * - Saldo Tersedia: 4.750.000 - 1.560.000 = 3.190.000
 */
export const SEED_GOALS: SeedGoal[] = [
  {
    id: "goal_sepeda_gunung",
    title: "Sepeda gunung",
    category: "Hobi & Rakitan",
    targetDate: "2026-12-31T00:00:00.000Z",
    archivedAt: null,
    items: [
      {
        id: "item_sg_frame",
        name: "Frame Alloy 27.5",
        quantity: 1,
        estimatedPrice: 1800000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: "https://example.com/frame-alloy",
      },
      {
        id: "item_sg_groupset",
        name: "Groupset 10-Speed",
        quantity: 1,
        estimatedPrice: 750000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
      {
        id: "item_sg_wheelset",
        name: "Wheelset & Ban 27.5",
        quantity: 1,
        estimatedPrice: 650000,
        actualPrice: 660000,
        purchaseStatus: "PURCHASED",
        productUrl: "https://example.com/wheelset",
      },
    ],
    transactions: [
      {
        id: "trx_sg_dep_1",
        itemId: null,
        type: "DEPOSIT",
        amount: 1000000,
        note: "Tabungan awal",
      },
      {
        id: "trx_sg_dep_2",
        itemId: null,
        type: "DEPOSIT",
        amount: 500000,
        note: "Sisihan gaji",
      },
      {
        id: "trx_sg_pur_1",
        itemId: "item_sg_wheelset",
        type: "PURCHASE",
        amount: 660000,
        note: "Beli Wheelset & Ban 27.5",
      },
    ],
  },
  {
    id: "goal_pc_kerja",
    title: "PC Kerja & Desain",
    category: "Elektronik",
    targetDate: "2027-03-15T00:00:00.000Z",
    archivedAt: null,
    items: [
      {
        id: "item_pc_cpu",
        name: "Processor Ryzen 5",
        quantity: 1,
        estimatedPrice: 2500000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
      {
        id: "item_pc_ram",
        name: "RAM DDR5 32GB (2x16GB)",
        quantity: 2,
        estimatedPrice: 750000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
      {
        id: "item_pc_ssd",
        name: "SSD NVMe 1TB",
        quantity: 1,
        estimatedPrice: 1000000,
        actualPrice: 900000,
        purchaseStatus: "PURCHASED",
        productUrl: null,
      },
      {
        id: "item_pc_psu",
        name: "PSU 650W 80+ Gold",
        quantity: 1,
        estimatedPrice: 1500000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
    ],
    transactions: [
      {
        id: "trx_pc_dep_1",
        itemId: null,
        type: "DEPOSIT",
        amount: 2250000,
        note: "Dana proyek freelance",
      },
      {
        id: "trx_pc_pur_1",
        itemId: "item_pc_ssd",
        type: "PURCHASE",
        amount: 900000,
        note: "Beli SSD NVMe 1TB",
      },
    ],
  },
  {
    id: "goal_meja_ergonomis",
    title: "Setup Meja Ergonomis",
    category: "Rumah & Kerja",
    targetDate: "2027-02-01T00:00:00.000Z",
    archivedAt: null,
    items: [
      {
        id: "item_meja_desk",
        name: "Meja Kayu 140x70cm",
        quantity: 1,
        estimatedPrice: 1200000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
      {
        id: "item_meja_arm",
        name: "Monitor Arm Dual",
        quantity: 1,
        estimatedPrice: 600000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
    ],
    transactions: [
      {
        id: "trx_meja_dep_1",
        itemId: null,
        type: "DEPOSIT",
        amount: 1000000,
        note: "Tabungan bulanan",
      },
    ],
  },
  {
    id: "goal_audio_studio",
    title: "Audio Podcast Pemula",
    category: "Hobi & Rakitan",
    targetDate: null,
    archivedAt: null,
    items: [
      {
        id: "item_aud_mic",
        name: "Dynamic Microphone USB/XLR",
        quantity: 1,
        estimatedPrice: 900000,
        actualPrice: null,
        purchaseStatus: "UNPURCHASED",
        productUrl: null,
      },
    ],
    transactions: [],
  },
  {
    id: "goal_arsip_kamera",
    title: "Kamera Mirrorless Lama",
    category: "Hobi & Rakitan",
    targetDate: "2026-06-01T00:00:00.000Z",
    archivedAt: "2026-08-10T00:00:00.000Z",
    items: [
      {
        id: "item_kam_body",
        name: "Body Kamera Bekas",
        quantity: 1,
        estimatedPrice: 4500000,
        actualPrice: 4400000,
        purchaseStatus: "PURCHASED",
        productUrl: null,
      },
    ],
    transactions: [
      {
        id: "trx_kam_dep_1",
        itemId: null,
        type: "DEPOSIT",
        amount: 4500000,
        note: "Tabungan kamera",
      },
      {
        id: "trx_kam_pur_1",
        itemId: "item_kam_body",
        type: "PURCHASE",
        amount: 4400000,
        note: "Beli Body Kamera",
      },
    ],
  },
];
