import { NextRequest, NextResponse } from "next/server";

const MAX_DELTA = 5;
const EVIDENCE_THRESHOLD = 0.5;

export async function POST(request: NextRequest) {
  const body = await request.json();
  const permission = body?.P === 1;
  const delta = typeof body?.delta === "number" ? body.delta : Number.POSITIVE_INFINITY;
  const uncertainty = typeof body?.U === "number" ? body.U : 0;
  const evidenceProvided = Boolean(body?.evidence);

  const askActSatisfied = permission && delta <= MAX_DELTA;
  if (!askActSatisfied) {
    return NextResponse.json({ ok: false, gate: "Ask-Act" }, { status: 412 });
  }

  const evidenceRequired = uncertainty >= EVIDENCE_THRESHOLD;
  if (evidenceRequired && !evidenceProvided) {
    return NextResponse.json({ ok: false, gate: "Evidence" }, { status: 412 });
  }

  return NextResponse.json({ ok: true });
}
