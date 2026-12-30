import SidebarNav from "./SidebarNav";

import { Layers } from "lucide-react";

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

      <SidebarNav />
    </aside>
  );
}
