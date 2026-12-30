
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  LogOut,
  User,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");

  const { data: session } = authClient.useSession();

  const user = session?.user;

  async function handleLogout() {
    setError("");

    try {
      const { error } = await authClient.signOut();

      if (error) {
        setError(error.message || "Logout failed.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
      <button
        type="button"
        aria-label="Open menu"
        className="text-slate-600 lg:hidden"
      >
        <Menu size={24} />
      </button>

      <div className="flex w-full max-w-md items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 sm:px-4">
        <Search size={20} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      <div className="ml-3 flex items-center gap-3 sm:ml-6 sm:gap-6">
        <button
          type="button"
          aria-label="Notifications"
          className="text-slate-500 hover:text-blue-600"
        >
          <Bell size={21} />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 sm:gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || "Loading..."}
              </p>
              <p className="text-xs text-slate-500">
                {user?.email || ""}
              </p>
            </div>

            <ChevronDown size={16} className="text-slate-500" />
          </button>

          {isOpen && (
            <div className="absolute right-0 z-50 mt-3 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {user?.name}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {user?.email}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  router.push("/dashboard");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
              >
                <User size={17} />
                Dashboard
              </button>

              <button type="button" onClick={() => router.push("/settings")} className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50">
                Settings
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>

              {error && (
                <p className="px-3 py-2 text-xs text-red-600">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
