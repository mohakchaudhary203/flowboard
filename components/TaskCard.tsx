"use client";

import { Task } from "@/lib/types";

interface TaskCardProps {
  task: Task;
  isDragging: boolean;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDropBefore: (columnId: string, order: number) => void;
  onOpen: () => void;
}

const PRIORITY_STYLES: Record<Task["priority"], { rail: string; label: string; text: string }> = {
  high: { rail: "bg-high", label: "High", text: "text-high" },
  medium: { rail: "bg-medium", label: "Medium", text: "text-medium" },
  low: { rail: "bg-low", label: "Low", text: "text-low" },
};

function initials(name: string): string {
  if (!name || name === "Unassigned") return "—";
  return name
    .split(" ")
    .map((p) => p.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function TaskCard({
  task,
  isDragging,
  onDragStart,
  onDragEnd,
  onDropBefore,
  onOpen,
}: TaskCardProps) {
  const style = PRIORITY_STYLES[task.priority];

  return (
    <div
      draggable
      onDragStart={() => onDragStart(task.id)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onDropBefore(task.columnId, task.order);
      }}
      onClick={onOpen}
      className={`task-card group relative flex overflow-hidden rounded-md border border-line bg-surface shadow-card transition hover:border-indigo/50 hover:shadow-pop ${
        isDragging ? "dragging" : ""
      }`}
    >
      <span className={`w-1 shrink-0 ${style.rail}`} />
      <div className="flex-1 px-3 py-2.5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-inksoft">{task.key}</span>
          <span className={`font-mono text-[10px] uppercase tracking-wide ${style.text}`}>
            {style.label}
          </span>
        </div>
        <p className="mb-2 font-body text-sm leading-5 text-ink">{task.title}</p>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-inksoft">{task.assignee}</span>
          <span
            className="flex h-5 w-5 items-center justify-center rounded-full bg-canvas font-mono text-[9px] text-inksoft"
            title={task.assignee}
          >
            {initials(task.assignee)}
          </span>
        </div>
      </div>
    </div>
  );
}
