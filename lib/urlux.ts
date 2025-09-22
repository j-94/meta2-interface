export type FlowId =
  | "compose_preview_apply"
  | "compare_select"
  | "approve_publish"
  | "investigate_trace";

type FlowSurface = {
  primary: string;
  secondary?: string[];
};

type FlowStep = {
  name: string;
  description?: string;
  bits?: Record<string, 0 | 1>;
  gates?: string[];
  evidence?: string[];
  success?: string[];
};

export type FlowSpec = {
  id: FlowId;
  goal: string;
  entry: string;
  url_templates?: string[];
  surfaces: FlowSurface;
  steps: FlowStep[];
  metrics?: string[];
};

export type FlowMap = Record<FlowId, FlowSpec>;

// Minimal inline SSOT projection so the interface can consume flows.json
export const flows: FlowMap = {
  compose_preview_apply: {
    id: "compose_preview_apply",
    goal: "Capture a request, dry-run the change, and apply a tiny diff",
    entry: "/u/:user/p/:project/sessions/:sid/chat?at=:ckpt",
    url_templates: [
      "/u/:user/p/:project/sessions/:sid/chat?at=:ckpt&q=:msg_id",
      "create://timeline?sid=:sid&from=:ckpt"
    ],
    surfaces: { primary: "composer", secondary: ["canvas", "inspector"] },
    steps: [
      { name: "capture_request", bits: { A: 1, E: 1 } },
      { name: "triad_wrap", bits: { A: 1, E: 1, "Δ": 0 }, gates: ["ask_act"] },
      { name: "dry_run_preview", bits: { U: 1, E: 1 }, gates: ["evidence", "caps"] },
      { name: "apply_change", bits: { A: 1, P: 1, "Δ": 0 }, gates: ["ask_act", "caps"] }
    ],
    metrics: ["time_to_preview_ms", "delta_loc", "approvals_needed", "retries"]
  },
  compare_select: {
    id: "compare_select",
    goal: "Compare candidate outputs and pick the best option quickly",
    entry: "/u/:user/p/:project/timelines/:tid?view=gallery",
    url_templates: ["/u/:user/p/:project/timelines/:tid/nodes/:nid?view=gallery"],
    surfaces: { primary: "gallery", secondary: ["canvas", "inspector"] },
    steps: [
      { name: "open_gallery", bits: { A: 1 } },
      { name: "open_compare", bits: { A: 1, "Δ": 0 } },
      { name: "annotate", bits: { E: 1 } },
      { name: "select_option", bits: { A: 1, P: 1, "Δ": 0 }, gates: ["ask_act"] }
    ],
    metrics: ["comparisons_per_session", "selection_latency_ms", "selection_confidence"]
  },
  approve_publish: {
    id: "approve_publish",
    goal: "Review evidence and approve a publish with CAPS gating",
    entry: "/u/:user/p/:project/sessions/:sid/snapshots/:snapid",
    url_templates: [
      "/u/:user/p/:project/sessions/:sid/publish",
      "/approvals/:token"
    ],
    surfaces: { primary: "inspector", secondary: ["snapshots", "canvas"] },
    steps: [
      { name: "open_publish_panel", bits: { A: 1 } },
      { name: "review_dry_run", bits: { E: 1 }, gates: ["evidence"] },
      { name: "approve_caps", bits: { P: 1 }, gates: ["caps"] },
      { name: "publish", bits: { A: 1, P: 1, "Δ": 0 }, gates: ["ask_act", "caps"] }
    ],
    metrics: ["approval_lag_ms", "publish_success_rate", "rollback_rate"]
  },
  investigate_trace: {
    id: "investigate_trace",
    goal: "Inspect a trace node for cost, logs, and gates",
    entry: "/u/:user/p/:project/timelines/:tid/nodes/:nid",
    url_templates: [
      "/u/:user/p/:project/timelines/:tid/nodes/:nid?view=trace"
    ],
    surfaces: { primary: "inspector", secondary: ["timeline"] },
    steps: [
      { name: "open_timeline", bits: { A: 1 } },
      { name: "expand_node", bits: { E: 1 } },
      { name: "open_logs", bits: { E: 1, "Δ": 0 } },
      { name: "copy_trace_id", bits: { A: 1 } }
    ],
    metrics: ["time_to_trace_ms", "trace_depth", "cost_spike_rate"]
  }
};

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
