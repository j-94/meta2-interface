import { describe, expect, it, vi } from "vitest";
import { logUiEvent } from "./ui-telemetry";

describe("logUiEvent", () => {
  it("sends POST with timestamp", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    // @ts-expect-error attach mock
    global.fetch = fetchMock;

    await logUiEvent({ name: "composer.focus" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/trace");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toEqual({ "content-type": "application/json" });
    expect(typeof JSON.parse(init?.body as string).ts).toBe("number");
  });
});
