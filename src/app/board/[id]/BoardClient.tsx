
"use client";

import { useState } from "react";

type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH";
  position: number;
  columnId: string;
};

type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

type Props = {
  boardTitle: string;
  initialColumns: Column[];
};

export default function BoardClient({
  boardTitle,
  initialColumns,
}: Props) {
  const [columns, setColumns] = useState(initialColumns);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState(
    initialColumns[0]?.id ?? ""
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("MEDIUM");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setEditingTask(null);
    setShowCreate(false);
    setError("");
  }

  function openCreateModal(columnId: string) {
    resetForm();
    setSelectedColumnId(columnId);
    setShowCreate(true);
  }

  function openEditModal(task: Task) {
    setTitle(task.title);
    setDescription(task.description ?? "");
    setPriority(task.priority);
    setEditingTask(task);
    setShowCreate(false);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const isEditing = Boolean(editingTask);

      const response = await fetch(
        isEditing
          ? `/api/tasks/${editingTask!.id}`
          : "/api/tasks",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            priority,
            ...(!isEditing && { columnId: selectedColumnId }),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong");
      }

      const updatedTask: Task = result.data;

      setColumns((current) =>
        current.map((column) => {
          if (column.id !== updatedTask.columnId) return column;

          if (isEditing) {
            return {
              ...column,
              tasks: column.tasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
              ),
            };
          }

          return {
            ...column,
            tasks: [...column.tasks, updatedTask],
          };
        })
      );

      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(task: Task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Delete failed");
      }

      setColumns((current) =>
        current.map((column) => ({
          ...column,
          tasks: column.tasks.filter((item) => item.id !== task.id),
        }))
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    }
  }

  async function handleMove(task: Task, newColumnId: string) {
    if (newColumnId === task.columnId) return;

    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columnId: newColumnId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Move failed");
      }

      const movedTask: Task = result.data;

      setColumns((current) =>
        current.map((column) => {
          if (column.id === task.columnId) {
            return {
              ...column,
              tasks: column.tasks.filter((item) => item.id !== task.id),
            };
          }

          if (column.id === newColumnId) {
            return {
              ...column,
              tasks: [...column.tasks, movedTask],
            };
          }

          return column;
        })
      );
    } catch (err) {
      alert(err instanceof Error ? err.message : "Move failed");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <a
          href="/dashboard"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </a>

        <div className="mb-8 mt-6">
          <h1 className="text-3xl font-bold text-slate-900">
            {boardTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your tasks and projects.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {columns.map((column) => (
            <section
              key={column.id}
              className="min-h-72 rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-slate-800">
                  {column.title}
                </h2>

                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">
                  {column.tasks.length}
                </span>
              </div>

              <button
                onClick={() => openCreateModal(column.id)}
                className="mb-4 w-full rounded-lg border border-dashed border-blue-300 p-2 text-sm text-blue-600 hover:bg-blue-50"
              >
                + Add Task
              </button>

              <div className="space-y-3">
                {column.tasks.length === 0 ? (
                  <p className="text-sm text-slate-400">No tasks yet</p>
                ) : (
                  column.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-lg border border-slate-200 p-3"
                    >
                      <h3 className="font-medium text-slate-800">
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="mt-1 text-sm text-slate-500">
                          {task.description}
                        </p>
                      )}

                      <p className="mt-2 text-xs text-slate-500">
                        Priority: {task.priority}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => openEditModal(task)}
                          className="rounded bg-slate-100 px-2 py-1 text-xs hover:bg-slate-200"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(task)}
                          className="rounded bg-red-50 px-2 py-1 text-xs text-red-600 hover:bg-red-100"
                        >
                          Delete
                        </button>

                        <select
                          value={task.columnId}
                          onChange={(e) =>
                            handleMove(task, e.target.value)
                          }
                          className="min-w-0 rounded border border-slate-200 px-2 py-1 text-xs"
                          aria-label={`Move ${task.title}`}
                        >
                          {columns.map((option) => (
                            <option key={option.id} value={option.id}>
                              Move to {option.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          ))}
        </div>

        {(showCreate || editingTask) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {editingTask ? "Edit Task" : "Create Task"}
              </h2>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Task Title
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  minLength={2}
                  maxLength={100}
                  required
                  className="w-full rounded-lg border border-slate-300 p-2"
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={500}
                  className="w-full rounded-lg border border-slate-300 p-2"
                  placeholder="Enter description"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value as Task["priority"])
                  }
                  className="w-full rounded-lg border border-slate-300 p-2"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>

              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border px-4 py-2 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white disabled:opacity-50"
                >
                  {loading
                    ? "Saving..."
                    : editingTask
                      ? "Update Task"
                      : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
