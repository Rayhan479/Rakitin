import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { DEMO_USER, SEED_GOALS } from "./seed-fixture";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_USER.passwordPlain, 10);

  const user = await prisma.user.upsert({
    where: { email: DEMO_USER.email },
    update: {
      name: DEMO_USER.name,
      passwordHash,
    },
    create: {
      id: DEMO_USER.id,
      name: DEMO_USER.name,
      email: DEMO_USER.email,
      passwordHash,
    },
  });

  for (const goalData of SEED_GOALS) {
    await prisma.goal.upsert({
      where: { id: goalData.id },
      update: {
        title: goalData.title,
        category: goalData.category,
        targetDate: goalData.targetDate ? new Date(goalData.targetDate) : null,
        archivedAt: goalData.archivedAt ? new Date(goalData.archivedAt) : null,
      },
      create: {
        id: goalData.id,
        userId: user.id,
        title: goalData.title,
        category: goalData.category,
        targetDate: goalData.targetDate ? new Date(goalData.targetDate) : null,
        archivedAt: goalData.archivedAt ? new Date(goalData.archivedAt) : null,
      },
    });

    for (const itemData of goalData.items) {
      await prisma.goalItem.upsert({
        where: { id: itemData.id },
        update: {
          name: itemData.name,
          quantity: itemData.quantity,
          estimatedPrice: itemData.estimatedPrice,
          actualPrice: itemData.actualPrice,
          purchaseStatus: itemData.purchaseStatus,
          productUrl: itemData.productUrl,
        },
        create: {
          id: itemData.id,
          goalId: goalData.id,
          name: itemData.name,
          quantity: itemData.quantity,
          estimatedPrice: itemData.estimatedPrice,
          actualPrice: itemData.actualPrice,
          purchaseStatus: itemData.purchaseStatus,
          productUrl: itemData.productUrl,
        },
      });
    }

    for (const trxData of goalData.transactions) {
      await prisma.transaction.upsert({
        where: { id: trxData.id },
        update: {
          itemId: trxData.itemId,
          type: trxData.type,
          amount: trxData.amount,
          note: trxData.note,
        },
        create: {
          id: trxData.id,
          goalId: goalData.id,
          itemId: trxData.itemId,
          type: trxData.type,
          amount: trxData.amount,
          note: trxData.note,
        },
      });
    }
  }

  console.log(`Seed selesai: 1 user (${user.email}), ${SEED_GOALS.length} goals.`);
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
