
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import DashboardContent from "@/components/features/DashboardContent";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <DashboardContent />
      </div>
    </div>
  );
}
