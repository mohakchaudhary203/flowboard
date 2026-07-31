import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { readBoard, writeBoard } from "@/lib/storage";
import { Column } from "@/lib/types";

export async function GET() {
  const board = readBoard();
  return NextResponse.json({ columns: board.columns });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { name?: string };
  const board = readBoard();

  const column: Column = {
    id: uuidv4(),
    name: body.name?.trim() || "New column",
    order: board.columns.length,
  };

  board.columns.push(column);
  writeBoard(board);
  return NextResponse.json({ column }, { status: 201 });
}
