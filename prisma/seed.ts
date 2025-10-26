import { config } from "dotenv";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

config({ path: ".env" });
config({ path: ".env.local", override: true });

const prisma = new PrismaClient();

async function main() {
  if (process.env.SEED_DEMO_DATA !== "true") {
    console.log("SEED_DEMO_DATA is not set to true; skipping seed.");
    return;
  }

  const email = process.env.SEED_DEMO_EMAIL ?? "demo@example.com";
  const password = process.env.SEED_DEMO_PASSWORD ?? "password123";

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: {},
    create: {
      name: "Demo User",
      email: email.toLowerCase(),
      hashedPassword,
    },
  });

  const itemsCount = await prisma.item.count({ where: { userId: user.id } });

  if (itemsCount === 0) {
    await prisma.item.createMany({
      data: [
        {
          title: "Welcome checklist",
          description: "Explore the dashboard, configure env vars, and run npm run prisma:migrate.",
          userId: user.id,
        },
        {
          title: "Integrate Stripe",
          description: "Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY and STRIPE_SECRET_KEY to enable checkout.",
          userId: user.id,
        },
        {
          title: "Invite collaborators",
          description: "Hook up Google OAuth and invite teammates with secure auth.",
          userId: user.id,
        },
      ],
    });
  }

  console.log(`Seed completed. Demo user: ${email}`);
}

main()
  .catch((error) => {
    console.error("Seeding failed", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
