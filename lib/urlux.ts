import { FLOWS, type FlowSpec } from "./flows";

export type FlowId =
  | "compose_preview_apply"
  | "compare_select"
  | "approve_publish"
  | "investigate_trace";

export type FlowMap = Record<FlowId, FlowSpec>;

const FLOW_IDS: FlowId[] = [
  "compose_preview_apply",
  "compare_select",
  "approve_publish",
  "investigate_trace"
];

const resolveFromDocument = (): FlowMap => {
  const map: Partial<FlowMap> = {};

  for (const id of FLOW_IDS) {
    const spec = FLOWS.flows.find((flow) => flow.id === id);

    if (!spec) {
      throw new Error(`Flow ${id} missing from docs/flows.yaml`);
    }

    map[id] = spec;
  }

  return map as FlowMap;
};

export const flows: FlowMap = resolveFromDocument();

export function resolveFlowByUrl(path: string): FlowId | undefined {
  const normalised = path.split("?")[0];

  if (normalised.includes("/chat")) {
    return "compose_preview_apply";
  }
  if (normalised.includes("/timelines") && normalised.includes("gallery")) {
    return "compare_select";
  }
  if (normalised.includes("/snapshots")) {
    return "approve_publish";
  }
  if (normalised.includes("/timelines")) {
    return "investigate_trace";
  }

  return undefined;
}
