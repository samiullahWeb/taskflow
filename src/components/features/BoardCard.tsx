
"use client";

import Link from "next/link";
import {
  FolderKanban,
  ArrowUpRight,
  CheckSquare,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";

type BoardCardProps = {
  id: string;
  title: string;
  description: string;
  taskCount: number;
  createdAt: string;
  onRename: () => void;
  onDelete: () => void;
};

export default function BoardCard({
  id,
  title,
  description,
  taskCount,
  createdAt,
  onRename,
  onDelete,
}: BoardCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md">
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
          <FolderKanban size={24} />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Board options"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute right-5 top-16 z-10 w-40 rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          <button
            onClick={() => {
              setIsMenuOpen(false);
              onRename();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
          >
            <Pencil size={16} />
            Rename
          </button>

          <button
            onClick={() => {
              setIsMenuOpen(false);
              onDelete();
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      )}

      <Link href={`/board/${id}`} className="block">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">
            {title}
          </h3>

          <ArrowUpRight
            size={20}
            className="text-slate-400"
          />
        </div>

        <p className="mt-2 text-sm text-slate-500">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CheckSquare size={17} />
            <span>{taskCount} Tasks</span>
          </div>

          <span className="text-xs text-slate-400">
            {createdAt}
          </span>
        </div>
      </Link>
    </div>
  );
}
