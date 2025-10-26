import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { itemInputSchema } from "@/lib/validations/item";

type PrismaItem = Awaited<ReturnType<typeof prisma.item.findFirst>>;

type SerializableItem = NonNullable<PrismaItem>;

function serializeItem(item: SerializableItem) {
  return {
    ...item,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  };
}

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.item.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ items: items.map((item) => serializeItem(item)) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const json = await request.json().catch(() => null);
  const result = itemInputSchema.safeParse(json);

  if (!result.success) {
    const issue = result.error.issues[0];
    return NextResponse.json(
      { error: issue?.message ?? "Invalid request." },
      { status: 400 },
    );
  }

  const item = await prisma.item.create({
    data: {
      title: result.data.title,
      description: result.data.description,
      userId: user.id,
    },
  });

  return NextResponse.json({ item: serializeItem(item) }, { status: 201 });
}
