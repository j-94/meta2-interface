type UiEventPayload = {
  type: "ui.event";
  name: string;
  data: Record<string, unknown>;
  flow_id?: string;
  ts: number;
};

export function uiEvent(
  name: string,
  data: Record<string, unknown> = {},
  flowId?: string,
  timestamp?: number
): Promise<Response> {
  const payload: UiEventPayload = {
    type: "ui.event",
    name,
    data,
    ts: timestamp ?? Date.now()
  };

  if (flowId) {
    payload.flow_id = flowId;
  }

  return fetch("/api/trace", {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}
