import { NextRequest, NextResponse } from "next/server";
import { readBoard, writeBoard } from "@/lib/storage";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = (await req.json()) as { name?: string; order?: number };
  const board = readBoard();
  const column = board.columns.find((c) => c.id === params.id);

  if (!column) {
    return NextResponse.json({ error: "Column not found." }, { status: 404 });
  }

  if (body.name !== undefined) column.name = body.name.trim() || column.name;
  if (body.order !== undefined) column.order = body.order;

  writeBoard(board);
  return NextResponse.json({ column });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const board = readBoard();
  const exists = board.columns.some((c) => c.id === params.id);

  if (!exists) {
    return NextResponse.json({ error: "Column not found." }, { status: 404 });
  }

  board.columns = board.columns.filter((c) => c.id !== params.id);
  board.tasks = board.tasks.filter((t) => t.columnId !== params.id);
  writeBoard(board);
  return NextResponse.json({ success: true });
}
