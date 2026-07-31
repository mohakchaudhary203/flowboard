import { NextResponse } from "next/server";
import { readBoard } from "@/lib/storage";

export async function GET() {
  const board = readBoard();
  return NextResponse.json(board);
}
