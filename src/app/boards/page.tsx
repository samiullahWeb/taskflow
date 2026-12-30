import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import DashboardContent from "@/components/features/DashboardContent";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function BoardsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <DashboardContent heading="My Boards" />
      </div>
    </div>
  );
}
