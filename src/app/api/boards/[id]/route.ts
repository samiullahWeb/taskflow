
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

const boardSchema = z.object({
  title: z.string().trim().min(2).max(50),
});

// Rename Board
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await params;
  const body = await request.json();
  const validation = boardSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      { success: false, message: "Invalid board title" },
      { status: 400 }
    );
  }

  const result = await prisma.board.updateMany({
    where: {
      id,
      ownerId: session.user.id,
    },
    data: {
      title: validation.data.title,
    },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { success: false, message: "Board not found" },
      { status: 404 }
    );
  }

  const board = await prisma.board.findUnique({
    where: { id },
  });

  return NextResponse.json({
    success: true,
    data: board,
  });
}

// Delete Board
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await params;

  const result = await prisma.board.deleteMany({
    where: {
      id,
      ownerId: session.user.id,
    },
  });

  if (result.count === 0) {
    return NextResponse.json(
      { success: false, message: "Board not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Board deleted successfully",
  });
}
