"use client";

import { useEffect, useState } from "react";
import { Column, Priority, Task } from "@/lib/types";

interface TaskDetailProps {
  task: Task | null;
  columns: Column[];
  onClose: () => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

const PRIORITIES: Priority[] = ["low", "medium", "high"];

export default function TaskDetail({ task, columns, onClose, onUpdate, onDelete }: TaskDetailProps) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [assignee, setAssignee] = useState(task?.assignee ?? "");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    setTitle(task?.title ?? "");
    setDescription(task?.description ?? "");
    setAssignee(task?.assignee ?? "");
    setGenerating(false);
  }, [task?.id]);

  if (!task) return null;

  const columnName = columns.find((c) => c.id === task.columnId)?.name ?? "";

  async function handleGenerateDescription() {
    if (generating || !task) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/task-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task.title, columnName }),
      });
      const data: { description: string } = await res.json();
      setDescription(data.description);
      onUpdate(task.id, { description: data.description });
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <button
        aria-label="Close task detail"
        onClick={onClose}
        className="absolute inset-0 bg-ink/30 backdrop-blur-[1px]"
      />
      <div className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-line bg-surface p-6 shadow-pop">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-xs text-inksoft">{task.key}</span>
          <button onClick={onClose} className="font-mono text-xs text-inksoft transition hover:text-ink">
            Close ✕
          </button>
        </div>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => title.trim() && onUpdate(task.id, { title: title.trim() })}
          className="mb-5 w-full rounded-md border border-transparent bg-transparent font-display text-xl font-semibold text-ink focus:border-line focus:bg-canvas focus:px-2 focus:py-1 focus:outline-none"
        />

        <div className="mb-1.5 flex items-center justify-between">
          <label className="block font-mono text-[11px] uppercase tracking-wide text-inksoft">
            Description
          </label>
          <button
            onClick={handleGenerateDescription}
            disabled={generating}
            className="font-mono text-[11px] uppercase tracking-wide text-inksoft transition hover:text-indigo disabled:opacity-60"
          >
            {generating ? "Thinking…" : "✨ Generate with AI"}
          </button>
        </div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={() => onUpdate(task.id, { description })}
          rows={5}
          placeholder="Add more detail…"
          className="mb-5 w-full resize-y rounded-md border border-line bg-canvas px-3 py-2 font-body text-sm text-ink focus:border-indigo focus:outline-none"
        />

        <div className="mb-5 grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-inksoft">
              Priority
            </label>
            <select
              value={task.priority}
              onChange={(e) => onUpdate(task.id, { priority: e.target.value as Priority })}
              className="w-full rounded-md border border-line bg-canvas px-2.5 py-1.5 font-body text-sm capitalize text-ink focus:border-indigo focus:outline-none"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-inksoft">
              Column
            </label>
            <select
              value={task.columnId}
              onChange={(e) => onUpdate(task.id, { columnId: e.target.value })}
              className="w-full rounded-md border border-line bg-canvas px-2.5 py-1.5 font-body text-sm text-ink focus:border-indigo focus:outline-none"
            >
              {columns.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-inksoft">
          Assignee
        </label>
        <input
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          onBlur={() => onUpdate(task.id, { assignee: assignee.trim() || "Unassigned" })}
          placeholder="Unassigned"
          className="mb-8 w-full rounded-md border border-line bg-canvas px-3 py-1.5 font-body text-sm text-ink focus:border-indigo focus:outline-none"
        />

        <button
          onClick={() => {
            if (confirm(`Delete task "${task.title}"?`)) {
              onDelete(task.id);
              onClose();
            }
          }}
          className="mt-auto self-start rounded-md border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-high transition hover:border-high hover:bg-high/10"
        >
          Delete task
        </button>
      </div>
    </div>
  );
}
