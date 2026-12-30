
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const taskSchema = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().max(500).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  columnId: z.string().min(1),
  dueDate: z
    .string()
    .nullable()
    .optional()
    .refine((value) => {
      if (!value) return true;

      const date = new Date(`${value}T00:00:00.000Z`);

      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    }, "Invalid due date"),
});

// GET: Fetch tasks of a column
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
  const columnId = searchParams.get("columnId");

  if (!columnId) {
    return NextResponse.json(
      { success: false, message: "columnId is required" },
      { status: 400 }
    );
  }

  const column = await prisma.column.findFirst({
    where: {
      id: columnId,
      board: {
        ownerId: session.user.id,
      },
    },
  });

  if (!column) {
    return NextResponse.json(
      { success: false, message: "Column not found" },
      { status: 404 }
    );
  }

  const tasks = await prisma.task.findMany({
    where: {
      columnId,
    },
    orderBy: {
      position: "asc",
    },
  });

  return NextResponse.json({
    success: true,
    data: tasks,
  });
}

// POST: Create a task
export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const validation = taskSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid task data",
        errors: validation.error.flatten(),
      },
      { status: 400 }
    );
  }

  const { title, description, priority, columnId, dueDate } =
    validation.data;

  // Verify column ownership
  const column = await prisma.column.findFirst({
    where: {
      id: columnId,
      board: {
        ownerId: session.user.id,
      },
    },
  });

  if (!column) {
    return NextResponse.json(
      { success: false, message: "Column not found" },
      { status: 404 }
    );
  }

  // Find the last task position
  const lastTask = await prisma.task.findFirst({
    where: {
      columnId,
    },
    orderBy: {
      position: "desc",
    },
    select: {
      position: true,
    },
  });

  const task = await prisma.task.create({
    data: {
      title,
      description,
      priority,
      columnId,
      position: lastTask ? lastTask.position + 1 : 0,
      dueDate: dueDate
        ? new Date(`${dueDate}T00:00:00.000Z`)
        : null,
    },
  });

  return NextResponse.json(
    {
      success: true,
      data: task,
    },
    { status: 201 }
  );
}
