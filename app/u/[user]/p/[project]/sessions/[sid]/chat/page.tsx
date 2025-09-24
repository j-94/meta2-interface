import { ChatClient } from "./ChatClient";
import { flows, resolveFlowByUrl } from "@/lib/urlux";

interface PageParams {
  params: {
    user: string;
    project: string;
    sid: string;
  };
  searchParams?: Record<string, string | string[] | undefined>;
}

export default function ChatPage({ params, searchParams = {} }: PageParams) {
  const path = `/u/${params.user}/p/${params.project}/sessions/${params.sid}/chat`;
  const flowId = resolveFlowByUrl(path) ?? "compose_preview_apply";
  const flow = flows[flowId];

  if (!flow) {
    throw new Error(`Flow ${flowId} missing from FlowSpec`);
  }

  const atParam = searchParams.at;
  const checkpoint = Array.isArray(atParam) ? atParam[0] : atParam;

  return <ChatClient flowId={flowId} flow={flow} checkpoint={checkpoint} />;
}
