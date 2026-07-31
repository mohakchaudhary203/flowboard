import { NextRequest, NextResponse } from "next/server";
import { readBoard, writeBoard } from "@/lib/storage";
import { Priority } from "@/lib/types";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = (await req.json()) as {
    title?: string;
    description?: string;
    priority?: Priority;
    assignee?: string;
    columnId?: string;
    order?: number;
  };

  const board = readBoard();
  const task = board.tasks.find((t) => t.id === params.id);

  if (!task) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }

  if (body.title !== undefined) task.title = body.title.trim() || task.title;
  if (body.description !== undefined) task.description = body.description;
  if (body.priority !== undefined) task.priority = body.priority;
  if (body.assignee !== undefined) task.assignee = body.assignee.trim() || "Unassigned";
  if (body.columnId !== undefined) task.columnId = body.columnId;
  if (body.order !== undefined) task.order = body.order;
  task.updatedAt = new Date().toISOString();

  writeBoard(board);
  return NextResponse.json({ task });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const board = readBoard();
  const exists = board.tasks.some((t) => t.id === params.id);

  if (!exists) {
    return NextResponse.json({ error: "Task not found." }, { status: 404 });
  }

  board.tasks = board.tasks.filter((t) => t.id !== params.id);
  writeBoard(board);
  return NextResponse.json({ success: true });
}
