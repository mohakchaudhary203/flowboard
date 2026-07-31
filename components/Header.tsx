"use client";

import { Priority } from "@/lib/types";

interface HeaderProps {
  query: string;
  onQueryChange: (q: string) => void;
  priorityFilter: Priority | "all";
  onPriorityFilterChange: (p: Priority | "all") => void;
  onAddColumn: () => void;
  taskCount: number;
}

export default function Header({
  query,
  onQueryChange,
  priorityFilter,
  onPriorityFilterChange,
  onAddColumn,
  taskCount,
}: HeaderProps) {
  return (
    <header className="border-b border-line bg-surface px-6 py-4">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ink font-mono text-sm text-white">
            ▦
          </div>
          <div>
            <h1 className="font-display text-lg font-semibold leading-none text-ink">Flowboard</h1>
            <p className="font-mono text-[11px] text-inksoft">{taskCount} task{taskCount === 1 ? "" : "s"}</p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search tasks…"
            className="w-48 rounded-md border border-line bg-canvas px-3 py-1.5 font-body text-sm text-ink placeholder:text-inksoft/70 focus:border-indigo focus:outline-none"
          />
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityFilterChange(e.target.value as Priority | "all")}
            className="rounded-md border border-line bg-canvas px-2.5 py-1.5 font-mono text-xs uppercase tracking-wide text-inksoft focus:border-indigo focus:outline-none"
          >
            <option value="all">All priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            onClick={onAddColumn}
            className="rounded-md bg-indigo px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide text-white transition hover:bg-indigodark"
          >
            + Column
          </button>
        </div>
      </div>
    </header>
  );
}
