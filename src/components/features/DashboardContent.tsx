
"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import BoardCard from "./BoardCard";
import CreateBoardModal from "./CreateBoardModal";

export default function DashboardContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          My Dashboard
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your projects and stay organized.
        </p>
      </div>

      {/* Boards Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-800">
          My Boards
        </h2>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          New Board
        </button>
      </div>

      {/* Board Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <BoardCard
          title="Website Development"
          description="Manage website development tasks."
          taskCount={6}
          createdAt="Today"
        />

        <BoardCard
          title="Learning Roadmap"
          description="Organize your learning goals."
          taskCount={12}
          createdAt="Yesterday"
        />

        <BoardCard
          title="Personal Projects"
          description="Manage your personal projects."
          taskCount={4}
          createdAt="Dec 25"
        />
      </div>

      {/* Create Board Modal */}
      {isModalOpen && (
        <CreateBoardModal
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </main>
  );
}
