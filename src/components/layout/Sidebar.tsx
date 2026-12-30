import Link from "next/link";

import { Layers, LayoutDashboard, Kanban, Settings, LogOut } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 lg:flex">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-2">
        <div className="rounded-lg bg-blue-600 p-2 text-white">
          <Layers size={22} />
        </div>
        <span className="text-xl font-bold text-blue-600">
          TaskFlow
        </span>
      </div>

      {/* Navigation */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      <nav className="space-y-2">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-600">
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-600">
          <Kanban size={20} />
          My Boards
        </div>

        <Link href="/settings" className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-600">
          <Settings size={20} />
          Settings
        </Link>
      </nav>

      {/* Logout */}
      <div className="mt-auto flex items-center gap-3 rounded-lg px-4 py-3 text-red-500">
        <LogOut size={20} />
        Logout
      </div>
    </aside>
  );
}
