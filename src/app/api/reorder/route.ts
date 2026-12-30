import { headers } from "next/headers";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const schema = z.object({
  boardId: z.string().min(1),
  columns: z.array(z.object({ id: z.string().min(1), taskIds: z.array(z.string().min(1)) })).min(1).max(2),
});

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ message: "Invalid data" }, { status: 400 });
  const { boardId, columns } = parsed.data;

  // Sirf isi user ke isi board ke columns
  const found = await prisma.column.findMany({
    where: { id: { in: columns.map((c) => c.id) }, boardId, board: { ownerId: session.user.id } },
    include: { tasks: { select: { id: true } } },
  });
  if (found.length !== columns.length) return Response.json({ message: "Column not found" }, { status: 404 });

  // Bheji gayi list mein wahi tasks hon: na koi extra, na ghayab, na duplicate
  const existing = found.flatMap((c) => c.tasks.map((t) => t.id)).sort();
  const sent = columns.flatMap((c) => c.taskIds).sort();
  if (JSON.stringify(existing) !== JSON.stringify(sent)) {
    return Response.json({ message: "Board badal gaya hai, page refresh karein" }, { status: 409 });
  }

  await prisma.$transaction(
    columns.flatMap((c) =>
      c.taskIds.map((id, position) => prisma.task.update({ where: { id }, data: { columnId: c.id, position } }))
    )
  );
  return Response.json({ success: true });
}
