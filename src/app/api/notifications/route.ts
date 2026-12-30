import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// Notifications asli tasks se: overdue ya agle 3 din mein due
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });

  const tasks = await prisma.task.findMany({
    where: {
      dueDate: { lte: new Date(Date.now() + 3 * 86_400_000) },
      column: { board: { ownerId: session.user.id }, NOT: { title: { equals: "Done", mode: "insensitive" } } },
    },
    orderBy: { dueDate: "asc" },
    take: 20,
    select: { id: true, title: true, dueDate: true, column: { select: { boardId: true } } },
  });
  return Response.json({ data: tasks });
}
