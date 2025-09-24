import yaml from "js-yaml";

export type FlowBits = Record<string, 0 | 1>;

export type FlowStep = {
  name: string;
  description?: string;
  bits?: FlowBits;
  gates?: string[];
  evidence?: string[];
  success?: string[];
};

export type FlowSurfaces = {
  primary: string;
  secondary?: string[];
};

export type FlowSpec = {
  id: string;
  goal: string;
  entry: string;
  url_templates?: string[];
  surfaces: FlowSurfaces;
  steps: FlowStep[];
  metrics?: string[];
};

export type FlowDocument = {
  version: string;
  flows: FlowSpec[];
};

const loadDocument = (): FlowDocument => {
  if (typeof window !== "undefined") {
    throw new Error("FlowSpec is server-only");
  }

  const fs = (eval("require")("fs") as typeof import("fs"));
  const path = (eval("require")("path") as typeof import("path"));
  const filePath = path.join(process.cwd(), "docs", "flows.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");

  return yaml.load(fileContents) as FlowDocument;
};

export const FLOWS = loadDocument();

export const getFlow = (id: string): FlowSpec | undefined =>
  FLOWS.flows.find((flow) => flow.id === id);
