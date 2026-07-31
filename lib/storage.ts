import fs from "fs";
import path from "path";
import { BoardData } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const BOARD_FILE = path.join(DATA_DIR, "board.json");

function ensureDir(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function seedBoard(): BoardData {
  const now = new Date().toISOString();
  const columns = [
    { id: "col-backlog", name: "Backlog", order: 0 },
    { id: "col-progress", name: "In Progress", order: 1 },
    { id: "col-review", name: "In Review", order: 2 },
    { id: "col-done", name: "Done", order: 3 },
  ];

  const tasks = [
    {
      id: "task-1",
      key: "TASK-1",
      columnId: "col-backlog",
      title: "Design rate-limit strategy for public API",
      description: "Evaluate token-bucket vs sliding-window and propose limits per plan tier.",
      priority: "medium" as const,
      assignee: "Priya",
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "task-2",
      key: "TASK-2",
      columnId: "col-backlog",
      title: "Spike: WebSocket support for live updates",
      description: "Prototype a WS channel for board updates so multiple clients stay in sync.",
      priority: "low" as const,
      assignee: "Unassigned",
      order: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "task-3",
      key: "TASK-3",
      columnId: "col-progress",
      title: "Fix pagination bug on /tasks endpoint",
      description: "Cursor breaks when items are deleted mid-page. Reported by two customers.",
      priority: "high" as const,
      assignee: "Sam",
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "task-4",
      key: "TASK-4",
      columnId: "col-progress",
      title: "Add dark mode toggle to settings",
      description: "Persist preference to user profile, respect prefers-color-scheme by default.",
      priority: "low" as const,
      assignee: "Jamie",
      order: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "task-5",
      key: "TASK-5",
      columnId: "col-review",
      title: "Refactor auth middleware to support API keys",
      description: "PR up — adds key-based auth alongside existing session auth.",
      priority: "high" as const,
      assignee: "Priya",
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "task-6",
      key: "TASK-6",
      columnId: "col-done",
      title: "Set up CI pipeline for preview deploys",
      description: "Every PR now gets a preview URL via GitHub Actions.",
      priority: "medium" as const,
      assignee: "Sam",
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
  ];

  return { columns, tasks, nextTaskNumber: 7 };
}

export function readBoard(): BoardData {
  ensureDir();
  if (!fs.existsSync(BOARD_FILE)) {
    fs.writeFileSync(BOARD_FILE, JSON.stringify(seedBoard(), null, 2));
  }
  return JSON.parse(fs.readFileSync(BOARD_FILE, "utf-8"));
}

export function writeBoard(board: BoardData): void {
  ensureDir();
  fs.writeFileSync(BOARD_FILE, JSON.stringify(board, null, 2));
}
