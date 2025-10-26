import type { Metadata } from "next";

import { ItemsClient } from "@/components/items/items-client";
import { requireUser } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Items | BlackboxAI",
};

export default async function ItemsPage() {
  const user = await requireUser();

  const items = await prisma.item.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  const serializedItems = items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-50">Items</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          Demonstration CRUD interface backed by Prisma route handlers, React Hook Form, and Zod validation.
        </p>
      </header>
      <ItemsClient items={serializedItems} />
    </div>
  );
}
