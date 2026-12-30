"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Kanban, LayoutDashboard, LogOut, Settings, Sparkles } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Button from "@/components/ui/Button";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/boards", label: "My Boards", icon: Kanban },
  { href: "/upgrade", label: "Upgrade", icon: Sparkles },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function SidebarNav() {
  const pathname = usePathname();
  async function logout() {
    await authClient.signOut();
    window.location.replace(new URL("/login", window.location.origin));
  }
  return (
    <>
      <nav className="space-y-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-4 py-3 ${pathname === href ? "bg-blue-50 font-medium text-blue-600" : "text-slate-600 hover:bg-slate-50"}`}>
            <Icon size={20} />
            {label}
          </Link>
        ))}
      </nav>
      <Button variant="secondary" className="mt-auto" onClick={logout}>
        <LogOut size={18} /> Logout
      </Button>
    </>
  );
}
