import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Card from "@/components/ui/Card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Checkout from "./Checkout";

export const instant = false;

export default async function UpgradePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const used = await prisma.board.count({ where: { ownerId: session.user.id } });
  const full = used >= 3;
  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/dashboard" className="text-sm text-blue-600 hover:underline">Back to Dashboard</Link>
        <h1 className="text-3xl font-bold text-slate-900">Plan and billing</h1>
        <Card>
          <div className="mb-3 flex justify-between text-sm font-medium text-slate-700">
            <span>Current plan: Free</span>
            <span>{used} of 3 boards used</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full ${full ? "bg-amber-500" : "bg-blue-600"}`} style={{ width: `${Math.min(used / 3, 1) * 100}%` }} />
          </div>
          <p className="mt-3 text-sm text-slate-500">{full ? "You have reached the Free plan limit." : `You can create ${3 - used} more.`}</p>
        </Card>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-xl font-semibold">Pro: $9 / month</h2>
            <p className="mt-3 text-slate-600">Planned: unlimited boards and priority support.</p>
          </Card>
          <Card><Checkout /></Card>
        </div>
      </div>
    </main>
  );
}
