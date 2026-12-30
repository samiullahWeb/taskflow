
"use client";

import { useState } from "react";
import {
  DndContext, DragOverlay, KeyboardSensor, MouseSensor, TouchSensor,
  closestCorners, useSensor, useSensors, type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Input from "@/components/ui/Input";
import Toast from "@/components/ui/Toast";
import { AddColumn, ColumnTitle, DropColumn, SortableTask } from "./DnD";

type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: "LOW" | "MEDIUM" | "HIGH";
  position: number;
  columnId: string;
  dueDate: string | null;
};

type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

type Props = {
  boardId: string;
  boardTitle: string;
  initialColumns: Column[];
};

export default function BoardClient({
  boardId,
  boardTitle,
  initialColumns,
}: Props) {
  const [columns, setColumns] = useState(initialColumns);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [dueDate, setDueDate] = useState("");
  const [selectedColumnId, setSelectedColumnId] = useState(
    initialColumns[0]?.id ?? ""
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("MEDIUM");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [filterText, setFilterText] = useState("");
  const [filterPriority, setFilterPriority] = useState("ALL");
  const [saving, setSaving] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const activeTask = columns.flatMap((c) => c.tasks).find((t) => t.id === activeId);

  async function send(url: string, method: string, body?: object) {
    setNotice("");
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Kuch ghalat hua");
    return result;
  }

  const fail = (err: unknown) => setNotice(err instanceof Error ? err.message : "Request failed");

  async function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    if (!over || active.id === over.id || saving) return;
    if (filterText || filterPriority !== "ALL") return setNotice("Drag karne ke liye pehle filter hatayein");
    const find = (id: string) => columns.find((c) => c.id === id || c.tasks.some((t) => t.id === id));
    const from = find(String(active.id));
    const to = find(String(over.id));
    const task = from?.tasks.find((t) => t.id === active.id);
    if (!from || !to || !task) return;

    const overIndex = to.tasks.findIndex((t) => t.id === over.id);
    const target = to.tasks.filter((t) => t.id !== task.id);
    target.splice(overIndex < 0 ? target.length : overIndex, 0, { ...task, columnId: to.id });
    const next = columns.map((c) =>
      c.id === to.id ? { ...c, tasks: target }
      : c.id === from.id ? { ...c, tasks: c.tasks.filter((t) => t.id !== task.id) }
      : c
    );

    const previous = columns;
    setColumns(next); // optimistic: screen pehle badalti hai
    setSaving(true);
    try {
      await send("/api/reorder", "POST", {
        boardId,
        columns: next.filter((c) => c.id === to.id || c.id === from.id)
          .map((c) => ({ id: c.id, taskIds: c.tasks.map((t) => t.id) })),
      });
    } catch (err) {
      setColumns(previous);
      fail(err);
    } finally {
      setSaving(false);
    }
  }

  async function addColumn(title: string) {
    try {
      const { data } = await send("/api/columns", "POST", { boardId, title });
      setColumns((current) => [...current, { ...data, tasks: [] }]);
    } catch (err) { fail(err); }
  }

  async function renameColumn(id: string, title: string) {
    try {
      await send(`/api/columns/${id}`, "PATCH", { title });
      setColumns((current) => current.map((c) => (c.id === id ? { ...c, title } : c)));
    } catch (err) { fail(err); }
  }

  async function deleteColumn(id: string) {
    try {
      await send(`/api/columns/${id}`, "DELETE");
      setColumns((current) => current.filter((c) => c.id !== id));
    } catch (err) { fail(err); }
  }

  function resetForm() {
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setDueDate("");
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
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    setEditingTask(task);
    setShowCreate(false);
    setError("");
  }

  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    const isEditing = Boolean(editingTask);
    let optimisticTaskId: string | null = null;

    try {
      // Create task ko server response se pehle UI mein show karo.
      if (!isEditing) {
        optimisticTaskId = `temp-${Date.now()}`;

       const optimisticTask: Task = {
  id: optimisticTaskId,
  title: title.trim(),
  description: description.trim() || null,
  priority,
  dueDate: dueDate || null,
  position:
    columns.find((column) => column.id === selectedColumnId)
      ?.tasks.length ?? 0,
  columnId: selectedColumnId,
};

        setColumns((current) =>
          current.map((column) =>
            column.id === selectedColumnId
              ? {
                  ...column,
                  tasks: [...column.tasks, optimisticTask],
                }
              : column
          )
        );
      }
      const response = await fetch(
        isEditing ? `/api/tasks/${editingTask!.id}` : "/api/tasks",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
  title,
  description,
  priority,
  dueDate: dueDate || null,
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
          if (isEditing) {
            return {
              ...column,
              tasks: column.tasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
              ),
            };
          }

          if (column.id === selectedColumnId) {
            return {
              ...column,
              tasks: column.tasks.map((task) =>
                task.id === optimisticTaskId ? updatedTask : task
              ),
            };
          }

          return column;
        })
      );

      resetForm();
      setNotice("Task save ho gaya");
    } catch (err) {
      // Server fail ho to temporary task remove karo.
      if (optimisticTaskId) {
        setColumns((current) =>
          current.map((column) => ({
            ...column,
            tasks: column.tasks.filter(
              (task) => task.id !== optimisticTaskId
            ),
          }))
        );
      }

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
      setNotice("Task mit gaya");
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Delete failed");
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
      setNotice(err instanceof Error ? err.message : "Move failed");
    }
  }

  return (
    <main className="min-h-screen w-full min-w-0 bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <a
          href="/dashboard"
          className="text-sm text-blue-600 hover:underline"
        >
          Back to Dashboard
        </a>

        <div className="mb-8 mt-6">
          <h1 className="text-3xl font-bold text-slate-900">
            {boardTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {columns.length} columns · {columns.reduce((sum, c) => sum + c.tasks.length, 0)} tasks
          </p>
        </div>

        <Toast message={notice} onClose={() => setNotice("")} />
        <div className="mb-5 flex flex-wrap items-end gap-3">
          <div className="w-full max-w-xs">
            <Input id="search" label="Search tasks" placeholder="Task ka naam..." value={filterText} onChange={(e) => setFilterText(e.target.value)} />
          </div>
          <select aria-label="Priority filter" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm">
            <option value="ALL">All priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
        <DndContext id="board" sensors={sensors} collisionDetection={closestCorners}
          onDragStart={({ active }) => setActiveId(String(active.id))}
          onDragCancel={() => setActiveId(null)} onDragEnd={handleDragEnd}>
        <div className="flex items-stretch gap-5 overflow-x-auto pb-4">
          {columns.map((column) => (
            <DropColumn key={column.id} id={column.id}>
              <div className="mb-4 flex items-center justify-between">
                <ColumnTitle id={column.id} title={column.title} empty={column.tasks.length === 0}
                  onRename={(title) => renameColumn(column.id, title)} onDelete={() => deleteColumn(column.id)} />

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

              <SortableContext items={column.tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-3">
                {column.tasks.length === 0 ? (
                  <p className="text-sm text-slate-400">No tasks yet</p>
                ) : (
                  column.tasks
                    .filter((task) => task.title.toLowerCase().includes(filterText.trim().toLowerCase()) && (filterPriority === "ALL" || task.priority === filterPriority))
                    .map((task) => (
                    <SortableTask key={task.id} id={task.id}>
                      <h3 className="font-medium text-slate-800">
                        {task.title}
                      </h3>

                      {task.description && (
                        <p className="mt-1 text-sm text-slate-500">
                          {task.description}
                        </p>
                      )}

                      <span
  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${
    task.priority === "LOW"
      ? "bg-green-100 text-green-700"
      : task.priority === "MEDIUM"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
  }`}
>
  {task.priority}
</span>

                      {task.dueDate && (
                        <div className="mt-2 flex items-center gap-2 text-xs">
                          <span className="text-slate-500">
                            Due: {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                          {column.title.trim().toLowerCase() !== "done" && new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) && (
                            <span className="rounded-full bg-red-100 px-2 py-1 font-medium text-red-700">
                              Overdue
                            </span>
                          )}
                        </div>
                      )}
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
                    </SortableTask>
                  ))
                )}
              </div>
            </SortableContext>
            </DropColumn>
          ))}
          <AddColumn onAdd={addColumn} />
        </div>
        <DragOverlay>
          {activeTask && (
            <div className="rotate-3 rounded-lg border border-blue-400 bg-white p-3 font-medium shadow-xl">{activeTask.title}</div>
          )}
        </DragOverlay>
        </DndContext>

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

              <div>
  <label className="mb-1 block text-sm font-medium text-slate-700">
    Due Date
  </label>

  <input
    type="date"
    value={dueDate}
    onChange={(e) => setDueDate(e.target.value)}
    className="w-full rounded-lg border border-slate-300 px-3 py-2"
  />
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











