import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Card from "@/components/ui/Card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const instant = false;

export default async function UpgradePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const used = await prisma.board.count({ where: { ownerId: session.user.id } });
  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link href="/dashboard" className="text-sm text-blue-600 hover:underline">Back to Dashboard</Link>
        <h1 className="text-3xl font-bold text-slate-900">Your plan: Free</h1>
        <Card>
          <p className="mb-3 text-slate-700">{used} of 3 boards used</p>
          <progress className="w-full" value={Math.min(used, 3)} max={3} />
        </Card>
        <Card>
          <h2 className="mb-2 text-xl font-semibold">Pro: $9 / month</h2>
          <p className="text-slate-600">Unlimited boards. Online payment abhi shuru nahi hui, is liye aap se koi paisa nahi liya jayega. Coming soon.</p>
        </Card>
      </div>
    </main>
  );
}
