import { uiEvent } from "./ui";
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
  flow_id?: FlowId;
  data?: Record<string, unknown>;
  ts?: number;
};

export async function logUiEvent(event: UiEvent): Promise<Response> {
  const flowId = event.flow_id ?? event.flow;
  const data = event.data ?? {};

  return uiEvent(event.name, data, flowId, event.ts);
}
