import { headers } from "next/headers";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type Context = { params: Promise<{ id: string }> };
const schema = z.object({ title: z.string().trim().min(1).max(50) });

export async function PATCH(request: Request, { params }: Context) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ message: "Invalid title" }, { status: 400 });

  const { id } = await params;
  const result = await prisma.column.updateMany({
    where: { id, board: { ownerId: session.user.id } },
    data: parsed.data,
  });
  if (!result.count) return Response.json({ message: "Column not found" }, { status: 404 });
  return Response.json({ success: true });
}

export async function DELETE(_request: Request, { params }: Context) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ message: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  // Sirf apna aur khali column mitega
  const result = await prisma.column.deleteMany({
    where: { id, board: { ownerId: session.user.id }, tasks: { none: {} } },
  });
  if (!result.count) return Response.json({ message: "Only empty columns can be deleted" }, { status: 400 });
  return Response.json({ success: true });
}
