import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const TRACE_LOG = "/tmp/ui.jsonl";

export async function POST(request: NextRequest) {
  const payload = await request.json();

  if (!payload || typeof payload.name !== "string") {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const row = {
    ...payload,
    ts: payload.ts ?? Date.now()
  };

  const line = `${JSON.stringify(row)}\n`;
  fs.appendFileSync(path.resolve(TRACE_LOG), line, "utf8");

  return NextResponse.json({ ok: true });
}
