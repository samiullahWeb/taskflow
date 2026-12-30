
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

export async function GET(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const boardId = searchParams.get("boardId");

  if (!boardId) {
    return NextResponse.json(
      { success: false, message: "boardId is required" },
      { status: 400 }
    );
  }

  const board = await prisma.board.findFirst({
    where: {
      id: boardId,
      ownerId: session.user.id,
    },
    include: {
      columns: {
        orderBy: {
          position: "asc",
        },
      },
    },
  });

  if (!board) {
    return NextResponse.json(
      { success: false, message: "Board not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: board.columns,
  });
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const parsed = z
    .object({ boardId: z.string().min(1), title: z.string().trim().min(1).max(50) })
    .safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ message: "Invalid data" }, { status: 400 });
  const { boardId, title } = parsed.data;

  const board = await prisma.board.findFirst({ where: { id: boardId, ownerId: session.user.id } });
  if (!board) return NextResponse.json({ message: "Board not found" }, { status: 404 });

  const last = await prisma.column.findFirst({ where: { boardId }, orderBy: { position: "desc" } });
  const column = await prisma.column.create({ data: { boardId, title, position: (last?.position ?? -1) + 1 } });
  return NextResponse.json({ success: true, data: column }, { status: 201 });
}
