
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const updateTaskSchema = z.object({
  title: z.string().trim().min(2).max(100).optional(),
  description: z.string().trim().max(500).nullable().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).optional(),
  columnId: z.string().min(1).optional(),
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
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field is required" }
);

// PATCH: Update or move task
export async function PATCH(
  request: Request,
  { params }: RouteContext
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
  const validation = updateTaskSchema.safeParse(body);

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

  const task = await prisma.task.findFirst({
    where: {
      id,
      column: {
        board: {
          ownerId: session.user.id,
        },
      },
    },
    include: {
      column: true,
    },
  });

  if (!task) {
    return NextResponse.json(
      { success: false, message: "Task not found" },
      { status: 404 }
    );
  }

  const { columnId, dueDate, ...updateData } = validation.data;

  let position = task.position;

  // If moving to another column
  if (columnId && columnId !== task.columnId) {
    const destinationColumn = await prisma.column.findFirst({
      where: {
        id: columnId,
        boardId: task.column.boardId,
        board: {
          ownerId: session.user.id,
        },
      },
    });

    if (!destinationColumn) {
      return NextResponse.json(
        { success: false, message: "Destination column not found" },
        { status: 404 }
      );
    }

    const lastTask = await prisma.task.findFirst({
      where: { columnId },
      orderBy: { position: "desc" },
      select: { position: true },
    });

    position = lastTask ? lastTask.position + 1 : 0;
  }

  const updatedTask = await prisma.task.update({
    where: { id },
    data: {
      ...updateData,
      ...(dueDate !== undefined
        ? {
            dueDate: dueDate
              ? new Date(`${dueDate}T00:00:00.000Z`)
              : null,
          }
        : {}),
      ...(columnId ? { columnId } : {}),
      ...(columnId && columnId !== task.columnId
        ? { position }
        : {}),
    },
  });

  return NextResponse.json({
    success: true,
    data: updatedTask,
  });
}

// DELETE: Remove task
export async function DELETE(
  request: Request,
  { params }: RouteContext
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

  const task = await prisma.task.findFirst({
    where: {
      id,
      column: {
        board: {
          ownerId: session.user.id,
        },
      },
    },
  });

  if (!task) {
    return NextResponse.json(
      { success: false, message: "Task not found" },
      { status: 404 }
    );
  }

  await prisma.task.delete({
    where: { id },
  });

  return NextResponse.json({
    success: true,
    message: "Task deleted successfully",
  });
}
