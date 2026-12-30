import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";

export async function GET() {
  // 1. Check user session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // 2. Agar login nahi hai
  if (!session) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  // 3. Sirf current user ke boards
  const boards = await prisma.board.findMany({
    where: {
      ownerId: session.user.id,
    },
    orderBy: {
      updatedAt: "desc",
    },
    include: { columns: { select: { _count: { select: { tasks: true } } } } },
  });

  // 4. Response
  return NextResponse.json({
    success: true,
    data: boards.map(({ columns, ...board }) => ({
      ...board,
      taskCount: columns.reduce((sum, c) => sum + c._count.tasks, 0),
    })),
  });
}

const boardSchema = z.object({
  title: z.string().trim().min(2).max(50),
});

export async function POST(request: Request) {
  // 1. Session check
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  // 2. Request body read
  const body = await request.json();

  // 3. Title validation
  const validation = boardSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Title must be between 2 and 50 characters",
      },
      { status: 400 }
    );
  }

  // 4. Free plan: maximum 3 boards
const boardCount = await prisma.board.count({
  where: {
    ownerId: session.user.id,
  },
});

if (boardCount >= 3) {
  return NextResponse.json(
    {
      success: false,
      message: "Free plan allows only 3 boards. Please upgrade to create more.",
    },
    { status: 403 }
  );
}

  // 4. Board + default columns create
  const board = await prisma.$transaction(async (tx) => {
    return tx.board.create({
      data: {
        title: validation.data.title,
        ownerId: session.user.id,
        columns: {
          create: [
            { title: "To Do", position: 0 },
            { title: "In Progress", position: 1 },
            { title: "Done", position: 2 },
          ],
        },
      },
      include: {
        columns: true,
      },
    });
  });

  // 5. Response
  return NextResponse.json(
    {
      success: true,
      data: board,
    },
    { status: 201 }
  );
}