"use client";

import { useState } from "react";
import { Column, Task } from "@/lib/types";
import TaskCard from "./TaskCard";

interface ColumnProps {
  column: Column;
  tasks: Task[];
  draggedTaskId: string | null;
  onDragStartTask: (id: string) => void;
  onDragEndTask: () => void;
  onDropBefore: (columnId: string, order: number) => void;
  onDropEnd: (columnId: string) => void;
  onOpenTask: (id: string) => void;
  onAddTask: (columnId: string, title: string) => void;
  onRenameColumn: (id: string, name: string) => void;
  onDeleteColumn: (id: string) => void;
}

export default function BoardColumn({
  column,
  tasks,
  draggedTaskId,
  onDragStartTask,
  onDragEndTask,
  onDropBefore,
  onDropEnd,
  onOpenTask,
  onAddTask,
  onRenameColumn,
  onDeleteColumn,
}: ColumnProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(column.name);
  const [showAddForm, setShowAddForm] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [dragOver, setDragOver] = useState(false);

  function commitName() {
    setEditingName(false);
    if (nameDraft.trim() && nameDraft !== column.name) {
      onRenameColumn(column.id, nameDraft.trim());
    } else {
      setNameDraft(column.name);
    }
  }

  function submitAdd() {
    if (!titleDraft.trim()) return;
    onAddTask(column.id, titleDraft.trim());
    setTitleDraft("");
    setShowAddForm(false);
  }

  return (
    <div
      className={`flex h-full w-72 shrink-0 flex-col rounded-lg border border-line bg-canvas transition ${
        dragOver ? "column-drop-target" : ""
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        onDropEnd(column.id);
      }}
    >
      <div className="pegboard-header flex items-center justify-between gap-2 rounded-t-lg border-b border-line px-3 py-2.5">
        {editingName ? (
          <input
            autoFocus
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            onBlur={commitName}
            onKeyDown={(e) => e.key === "Enter" && commitName()}
            className="w-32 rounded-sm border border-indigo bg-surface px-1.5 py-0.5 font-display text-sm font-semibold text-ink focus:outline-none"
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="truncate font-display text-sm font-semibold text-ink"
          >
            {column.name}
          </button>
        )}
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-surface px-1.5 py-0.5 font-mono text-[10px] text-inksoft">
            {tasks.length}
          </span>
          <button
            onClick={() => {
              if (confirm(`Delete "${column.name}" and all its tasks?`)) {
                onDeleteColumn(column.id);
              }
            }}
            aria-label={`Delete ${column.name}`}
            className="text-inksoft/50 transition hover:text-high"
          >
            ×
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-2.5 py-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isDragging={draggedTaskId === task.id}
            onDragStart={onDragStartTask}
            onDragEnd={onDragEndTask}
            onDropBefore={onDropBefore}
            onOpen={() => onOpenTask(task.id)}
          />
        ))}
      </div>

      <div className="border-t border-line px-2.5 py-2.5">
        {showAddForm ? (
          <div className="flex flex-col gap-2">
            <textarea
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submitAdd();
                }
                if (e.key === "Escape") setShowAddForm(false);
              }}
              placeholder="Task title…"
              rows={2}
              className="w-full resize-none rounded-md border border-line bg-surface px-2.5 py-1.5 font-body text-sm focus:border-indigo focus:outline-none"
            />
            <div className="flex gap-2">
              <button
                onClick={submitAdd}
                className="rounded-md bg-indigo px-3 py-1 font-mono text-xs uppercase tracking-wide text-white transition hover:bg-indigodark"
              >
                Add
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="rounded-md px-3 py-1 font-mono text-xs uppercase tracking-wide text-inksoft transition hover:text-ink"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full rounded-md px-2.5 py-1.5 text-left font-body text-sm text-inksoft transition hover:bg-surface hover:text-ink"
          >
            + Add task
          </button>
        )}
      </div>
    </div>
  );
}
