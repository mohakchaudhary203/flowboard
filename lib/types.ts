export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  key: string; // e.g. "TASK-1"
  columnId: string;
  title: string;
  description: string;
  priority: Priority;
  assignee: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Column {
  id: string;
  name: string;
  order: number;
}

export interface BoardData {
  columns: Column[];
  tasks: Task[];
  nextTaskNumber: number;
}
