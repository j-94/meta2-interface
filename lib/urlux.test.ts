import { describe, expect, it } from "vitest";
import { resolveFlowByUrl } from "./urlux";

describe("resolveFlowByUrl", () => {
  it("detects compose flow", () => {
    expect(resolveFlowByUrl("/u/a/p/b/sessions/s1/chat?at=ckpt"))
      .toBe("compose_preview_apply");
  });

  it("detects compare flow", () => {
    expect(resolveFlowByUrl("/u/a/p/b/timelines/t1?view=gallery"))
      .toBe("compare_select");
  });

  it("detects publish flow", () => {
    expect(resolveFlowByUrl("/u/a/p/b/sessions/s1/snapshots/sn1"))
      .toBe("approve_publish");
  });

  it("detects investigate flow as fallback", () => {
    expect(resolveFlowByUrl("/u/a/p/b/timelines/t1/nodes/n1"))
      .toBe("investigate_trace");
  });
});
