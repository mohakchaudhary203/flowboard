import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { readBoard, writeBoard } from "@/lib/storage";
import { Priority, Task } from "@/lib/types";

export async function GET() {
  const board = readBoard();
  return NextResponse.json({ tasks: board.tasks });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    columnId: string;
    title?: string;
    description?: string;
    priority?: Priority;
    assignee?: string;
  };

  if (!body.columnId) {
    return NextResponse.json({ error: "columnId is required." }, { status: 400 });
  }

  const board = readBoard();
  const now = new Date().toISOString();
  const order = board.tasks.filter((t) => t.columnId === body.columnId).length;

  const task: Task = {
    id: uuidv4(),
    key: `TASK-${board.nextTaskNumber}`,
    columnId: body.columnId,
    title: body.title?.trim() || "Untitled task",
    description: body.description ?? "",
    priority: body.priority ?? "medium",
    assignee: body.assignee?.trim() || "Unassigned",
    order,
    createdAt: now,
    updatedAt: now,
  };

  board.tasks.push(task);
  board.nextTaskNumber += 1;
  writeBoard(board);
  return NextResponse.json({ task }, { status: 201 });
}
