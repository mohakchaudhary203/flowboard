import { NextRequest, NextResponse } from "next/server";
import { generateTaskDescription } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const { title, columnName } = (await req.json()) as {
    title?: string;
    columnName?: string;
  };

  const result = await generateTaskDescription(title || "", columnName || "");
  return NextResponse.json(result);
}
