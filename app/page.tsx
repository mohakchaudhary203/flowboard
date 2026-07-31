"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import BoardColumn from "@/components/Column";
import TaskDetail from "@/components/TaskDetail";
import { moveTask } from "@/lib/reorder";
import { Column, Priority, Task } from "@/lib/types";

export default function Home() {
  const [columns, setColumns] = useState<Column[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");

  useEffect(() => {
    fetch("/api/board")
      .then((r) => r.json())
      .then((data: { columns: Column[]; tasks: Task[] }) => {
        setColumns(data.columns.sort((a, b) => a.order - b.order));
        setTasks(data.tasks);
        setLoading(false);
      });
  }, []);

  async function handleAddColumn() {
    const res = await fetch("/api/columns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New column" }),
    });
    const data: { column: Column } = await res.json();
    setColumns((prev) => [...prev, data.column]);
  }

  function handleRenameColumn(id: string, name: string) {
    setColumns((prev) => prev.map((c) => (c.id === id ? { ...c, name } : c)));
    fetch(`/api/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
  }

  function handleDeleteColumn(id: string) {
    setColumns((prev) => prev.filter((c) => c.id !== id));
    setTasks((prev) => prev.filter((t) => t.columnId !== id));
    fetch(`/api/columns/${id}`, { method: "DELETE" });
  }

  async function handleAddTask(columnId: string, title: string) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ columnId, title }),
    });
    const data: { task: Task } = await res.json();
    setTasks((prev) => [...prev, data.task]);
  }

  function handleUpdateTask(id: string, patch: Partial<Task>) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    fetch(`/api/tasks/${id}`, { method: "DELETE" });
  }

  function handleMove(targetColumnId: string, targetIndex: number) {
    if (!draggedTaskId) return;
    const dragged = tasks.find((t) => t.id === draggedTaskId);
    if (!dragged) return;
    // Dropping onto itself at the same spot is a no-op.
    if (dragged.columnId === targetColumnId && dragged.order === targetIndex) return;

    const next = moveTask(tasks, draggedTaskId, targetColumnId, targetIndex);
    const changed = next.filter((t) => {
      const old = tasks.find((p) => p.id === t.id);
      return old && (old.columnId !== t.columnId || old.order !== t.order);
    });
    setTasks(next);
    changed.forEach((t) => {
      fetch(`/api/tasks/${t.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columnId: t.columnId, order: t.order }),
      });
    });
  }

  function handleDropBefore(columnId: string, order: number) {
    handleMove(columnId, order);
    setDraggedTaskId(null);
  }

  function handleDropEnd(columnId: string) {
    const countExcludingSelf = tasks.filter(
      (t) => t.columnId === columnId && t.id !== draggedTaskId
    ).length;
    handleMove(columnId, countExcludingSelf);
    setDraggedTaskId(null);
  }

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.assignee.toLowerCase().includes(q) ||
        t.key.toLowerCase().includes(q)
      );
    });
  }, [tasks, query, priorityFilter]);

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) ?? null;

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center bg-canvas">
        <p className="font-mono text-sm text-inksoft">Loading board…</p>
      </main>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-canvas">
      <Header
        query={query}
        onQueryChange={setQuery}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        onAddColumn={handleAddColumn}
        taskCount={tasks.length}
      />

      <div className="flex flex-1 gap-4 overflow-x-auto p-6">
        {columns.map((column) => (
          <BoardColumn
            key={column.id}
            column={column}
            tasks={filteredTasks
              .filter((t) => t.columnId === column.id)
              .sort((a, b) => a.order - b.order)}
            draggedTaskId={draggedTaskId}
            onDragStartTask={setDraggedTaskId}
            onDragEndTask={() => setDraggedTaskId(null)}
            onDropBefore={handleDropBefore}
            onDropEnd={handleDropEnd}
            onOpenTask={setSelectedTaskId}
            onAddTask={handleAddTask}
            onRenameColumn={handleRenameColumn}
            onDeleteColumn={handleDeleteColumn}
          />
        ))}
      </div>

      <TaskDetail
        task={selectedTask}
        columns={columns}
        onClose={() => setSelectedTaskId(null)}
        onUpdate={handleUpdateTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
