
import Link from "next/link";
import {
  FolderKanban,
  ArrowUpRight,
  CheckSquare,
} from "lucide-react";

type BoardCardProps = {
  id: string;
  title: string;
  description: string;
  taskCount: number;
  createdAt: string;
};

export default function BoardCard({
  id,
  title,
  description,
  taskCount,
  createdAt,
}: BoardCardProps) {
  return (
    <Link
      href={`/board/${id}`}
      className="group block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
          <FolderKanban size={24} />
        </div>

        <ArrowUpRight
          size={20}
          className="text-slate-400 group-hover:text-blue-600"
        />
      </div>

      <h3 className="text-lg font-semibold text-slate-900">
        {title}
      </h3>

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
  );
}
