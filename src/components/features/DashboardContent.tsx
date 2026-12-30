
"use client";

import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import BoardCard from "./BoardCard";
import CreateBoardModal from "./CreateBoardModal";

type Board = {
  id: string;
  title: string;
  createdAt: string;
  taskCount?: number;
};

export default function DashboardContent({ heading = "My Dashboard" }: { heading?: string }) {
  const [search, setSearch] = useState("");
  useEffect(() => {
    const listen = (e: Event) => setSearch((e as CustomEvent<string>).detail);
    window.addEventListener("board-search", listen);
    return () => window.removeEventListener("board-search", listen);
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedBoard, setSelectedBoard] = useState<Board | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [isRenaming, setIsRenaming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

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

  function openRenameModal(board: Board) {
    setSelectedBoard(board);
    setNewTitle(board.title);
    setActionError("");
    setIsRenaming(true);
  }

  function openDeleteModal(board: Board) {
    setSelectedBoard(board);
    setActionError("");
    setIsDeleting(true);
  }

  async function handleRename() {
    if (!selectedBoard) return;

    try {
      setActionError("");

      const response = await fetch(`/api/boards/${selectedBoard.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: newTitle }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to rename board");
      }

      setBoards((prev) =>
        prev.map((board) =>
          board.id === selectedBoard.id
            ? { ...board, title: result.data.title }
            : board
        )
      );

      setIsRenaming(false);
      setSelectedBoard(null);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  }

  async function handleDelete() {
    if (!selectedBoard) return;

    try {
      setActionError("");

      const response = await fetch(`/api/boards/${selectedBoard.id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete board");
      }

      setBoards((prev) =>
        prev.filter((board) => board.id !== selectedBoard.id)
      );

      setIsDeleting(false);
      setSelectedBoard(null);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  }

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">{heading}</h1>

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
        <p className="text-sm text-slate-500">Loading boards...</p>
      ) : error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : boards.length === 0 ? (
        <p className="text-sm text-slate-500">
          No boards yet. Create your first board!
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {boards.filter((b) => b.title.toLowerCase().includes(search.trim().toLowerCase())).map((board) => (
            <BoardCard
              key={board.id}
              id={board.id}
              title={board.title}
              description="Manage your projects and tasks."
              taskCount={board.taskCount ?? 0}
              createdAt={new Date(board.createdAt).toLocaleDateString()}
              onRename={() => openRenameModal(board)}
              onDelete={() => openDeleteModal(board)}
            />
          ))}
        </div>
      )}

      {isModalOpen && (
        <CreateBoardModal
          onClose={() => setIsModalOpen(false)}
          onCreated={(newBoard) => {
            setBoards((prev) => [newBoard, ...prev]);
          }}
        />
      )}

      {isRenaming && selectedBoard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Rename Board
              </h2>

              <button onClick={() => setIsRenaming(false)}>
                <X size={20} />
              </button>
            </div>

            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              maxLength={50}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
              placeholder="Enter board title"
            />

            {actionError && (
              <p className="mt-2 text-sm text-red-600">{actionError}</p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setIsRenaming(false)}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleRename}
                disabled={newTitle.trim().length < 2}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleting && selectedBoard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-slate-900">
              Delete Board?
            </h2>

            <p className="mt-3 text-sm text-slate-600">
              Are you sure you want to delete &quot;{selectedBoard.title}&quot;?
              Its columns and tasks will also be deleted.
            </p>

            {actionError && (
              <p className="mt-2 text-sm text-red-600">{actionError}</p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setIsDeleting(false)}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                No, Cancel
              </button>

              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div> 
      )}
    </main>
  );
}
