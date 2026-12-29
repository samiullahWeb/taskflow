
"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import BoardCard from "./BoardCard";
import CreateBoardModal from "./CreateBoardModal";

type Board = {
  id: string;
  title: string;
  createdAt: string;
};

export default function DashboardContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBoards() {
      try {
        const response = await fetch("/api/boards");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch boards");
        }

        setBoards(result.data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchBoards();
  }, []);

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          My Dashboard
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your projects and stay organized.
        </p>
      </div>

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

      {isLoading ? (
        <p className="text-sm text-slate-500">
          Loading boards...
        </p>
      ) : error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : boards.length === 0 ? (
        <p className="text-sm text-slate-500">
          No boards yet. Create your first board!
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {boards.map((board) => (
            <BoardCard
  key={board.id}
  id={board.id}
  title={board.title}
  description="Manage your projects and tasks."
  taskCount={0}
  createdAt={new Date(board.createdAt).toLocaleDateString()}
/>
          ))}
        </div>
      )}

    {isModalOpen && (
  <CreateBoardModal
    onClose={() => setIsModalOpen(false)}
    onCreated={(newBoard) => {
      setBoards((prevBoards) => [newBoard, ...prevBoards]);
    }}
  />
)}
    </main>
  );
}
