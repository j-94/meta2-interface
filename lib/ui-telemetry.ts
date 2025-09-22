import type { FlowId } from "./urlux";

type UiEventName =
  | "composer.focus"
  | "composer.preview"
  | "canvas.apply"
  | "gallery.compare"
  | "gallery.select"
  | "inspector.approve";

export type UiEvent = {
  name: UiEventName;
  flow?: FlowId;
  data?: Record<string, unknown>;
  ts?: number;
};

export async function logUiEvent(event: UiEvent): Promise<Response> {
  const body = JSON.stringify({ ...event, ts: event.ts ?? Date.now() });

  return fetch("/api/trace", {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body
  });
}
