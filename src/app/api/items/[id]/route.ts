import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";
import { itemInputSchema } from "@/lib/validations/item";

type ItemRecord = NonNullable<Awaited<ReturnType<typeof prisma.item.findUnique>>>;

function serializeItem(item: ItemRecord) {
  return {
    ...item,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  };
}

interface RouteContext {
  params: {
    id: string;
  };
}

export async function GET(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const item = await prisma.item.findUnique({ where: { id: params.id } });

  if (!item || item.userId !== user.id) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json({ item: serializeItem(item) });
}

export async function PUT(request: Request, { params }: RouteContext) {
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

  const existingItem = await prisma.item.findUnique({ where: { id: params.id } });

  if (!existingItem || existingItem.userId !== user.id) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  const updated = await prisma.item.update({
    where: { id: params.id },
    data: {
      title: result.data.title,
      description: result.data.description,
    },
  });

  return NextResponse.json({ item: serializeItem(updated) });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const existingItem = await prisma.item.findUnique({ where: { id: params.id } });

  if (!existingItem || existingItem.userId !== user.id) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  await prisma.item.delete({ where: { id: params.id } });

  return NextResponse.json({ success: true });
}
