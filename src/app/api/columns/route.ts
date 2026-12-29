
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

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
