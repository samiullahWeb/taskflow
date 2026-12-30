"use client";

import { useState, type ReactNode } from "react";
import { useDroppable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export function DropColumn({ id, children }: { id: string; children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <section ref={setNodeRef} className={`min-h-72 w-72 shrink-0 rounded-xl border bg-white p-4 shadow-sm md:w-auto md:min-w-72 md:flex-1 md:basis-0 ${isOver ? "border-blue-500 ring-2 ring-blue-200" : "border-slate-200"}`}>
      {children}
    </section>
  );
}

export function SortableTask({ id, children }: { id: string; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging, isOver } = useSortable({ id });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`break-words rounded-lg border bg-white p-3 shadow-sm ${isOver ? "border-blue-500" : "border-slate-200"} ${isDragging ? "opacity-40" : ""}`}>
      <div ref={setActivatorNodeRef} {...attributes} {...listeners} aria-label="Drag task"
        className="mb-1 cursor-grab touch-none select-none text-center text-slate-400">⠿</div>
      {children}
    </div>
  );
}

type TitleProps = { id: string; title: string; empty: boolean; onRename: (title: string) => void; onDelete: () => void };

export function ColumnTitle({ id, title, empty, onRename, onDelete }: TitleProps) {
  const [editing, setEditing] = useState(false);
  if (editing) {
    return (
      <form onSubmit={(e) => {
        e.preventDefault();
        const value = String(new FormData(e.currentTarget).get("title")).trim();
        if (value) onRename(value);
        setEditing(false);
      }}>
        <Input id={`column-${id}`} name="title" label="Column name (Enter se save)" defaultValue={title}
          maxLength={50} autoFocus onBlur={() => setEditing(false)} />
      </form>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <h2 className="cursor-text font-semibold text-slate-800" title="Double click se naam badlein" onDoubleClick={() => setEditing(true)}>
        {title}
      </h2>
      {empty && <Button variant="secondary" className="px-2 py-1" aria-label={`Delete ${title}`} onClick={onDelete}>×</Button>}
    </div>
  );
}

export function AddColumn({ onAdd }: { onAdd: (title: string) => void }) {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <Button variant="secondary" className="w-48 shrink-0 self-start border-dashed" onClick={() => setOpen(true)}>
        + Add column
      </Button>
    );
  }
  return (
    <form className="w-72 shrink-0 space-y-3 self-start rounded-xl border border-slate-200 bg-white p-4 shadow-sm" onSubmit={(e) => {
      e.preventDefault();
      const value = String(new FormData(e.currentTarget).get("title")).trim();
      if (value) onAdd(value);
      setOpen(false);
    }}>
      <Input id="new-column" name="title" label="Column name" maxLength={50} required autoFocus />
      <div className="flex gap-2">
        <Button type="submit" className="px-3 py-2">Add</Button>
        <Button variant="secondary" className="px-3 py-2" onClick={() => setOpen(false)}>Cancel</Button>
      </div>
    </form>
  );
}
