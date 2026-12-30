"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import Button from "@/components/ui/Button";

type Item = { id: string; title: string; dueDate: string; column: { boardId: string } };

export default function NotificationBell() {
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    fetch("/api/notifications").then((r) => (r.ok ? r.json() : null)).then((r) => r && setItems(r.data)).catch(() => {});
  }, []);
  return (
    <div className="relative">
      <Button variant="secondary" className="px-3 py-2" aria-label={`Notifications: ${items.length}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Bell size={20} />
        {items.length > 0 && <span className="rounded-full bg-red-600 px-2 text-xs text-white">{items.length}</span>}
      </Button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 max-h-80 w-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          {items.length === 0 && <p className="p-3 text-sm text-slate-500">Koi notification nahi.</p>}
          {items.map((item) => (
            <Link key={item.id} href={`/board/${item.column.boardId}`} className="block rounded-lg p-3 text-sm hover:bg-slate-50">
              <p className="font-medium text-slate-800">{item.title}</p>
              <p className="text-slate-500">Due: {new Date(item.dueDate).toLocaleDateString()}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
