
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import BoardClient from "./BoardClient";

export const instant = false;

type BoardPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BoardPage({
  params,
}: BoardPageProps) {
  const { id } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const board = await prisma.board.findFirst({
    where: {
      id,
      ownerId: session.user.id,
    },
    include: {
      columns: {
        orderBy: {
          position: "asc",
        },
        include: {
          tasks: {
            orderBy: {
              position: "asc",
            },
          },
        },
      },
    },
  });

  if (!board) {
    notFound();
  }

 return (
  <BoardClient
    boardId={board.id}
    boardTitle={board.title}
    initialColumns={board.columns.map((column) => ({
      ...column,
      tasks: column.tasks.map((task) => ({
        ...task,
        dueDate: task.dueDate?.toISOString() ?? null,
      })),
    }))}
  />
);
}
