import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  if (!payload || typeof payload.name !== "string") {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  // TODO: forward to orchestrator trace ledger (PR-003 follow-up)
  console.debug("ui-event", payload);

  return NextResponse.json({ ok: true }, { status: 202 });
}
