"use client";

import { useState } from "react";
import { uiEvent } from "@/lib/ui";
import type { FlowSpec } from "@/lib/flows";
import type { FlowId } from "@/lib/urlux";

type ChatClientProps = {
  flowId: FlowId;
  flow: FlowSpec;
  checkpoint?: string;
};

export function ChatClient({ flowId, flow, checkpoint }: ChatClientProps) {
  const [prompt, setPrompt] = useState("");

  const trackEvent = (name: string, data: Record<string, unknown> = {}) => {
    const enriched = checkpoint ? { ...data, at: checkpoint } : data;
    void uiEvent(name, enriched, flowId);
  };

  return (
    <main style={{ display: "grid", gridTemplateColumns: "280px 1fr", minHeight: "100vh" }}>
      <aside style={{ padding: "var(--space-4)", borderRight: `1px solid ${"var(--border)"}` }}>
        <h2 style={{ fontSize: "var(--font-lg)", marginBottom: "var(--space-3)" }}>Flow</h2>
        <p style={{ color: "var(--muted)", marginBottom: "var(--space-3)" }}>{flow.goal}</p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {flow.steps.map((step) => (
            <li key={step.name} style={{ marginBottom: "var(--space-2)", color: "var(--muted)" }}>
              <strong style={{ color: "var(--text)" }}>{step.name}</strong>
              {step.description ? ` — ${step.description}` : ""}
            </li>
          ))}
        </ul>
      </aside>

      <section style={{ padding: "var(--space-6)", display: "grid", gap: "var(--space-4)" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ fontSize: "var(--font-xl)", margin: 0 }}>Composer</h1>
            <p style={{ color: "var(--muted)", margin: 0 }}>Wrap requests in Triad and preview changes before applying them.</p>
          </div>
          <span style={{ background: "var(--chip)", borderRadius: "var(--radius-sm)", padding: "var(--space-1) var(--space-2)", color: "var(--muted)" }}>
            Flow: {flowId}
          </span>
        </header>

        <textarea
          value={prompt}
          onFocus={() => trackEvent("composer.focus")}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Add a hero section for a fintech landing page"
          style={{
            width: "100%",
            minHeight: "160px",
            borderRadius: "var(--radius-md)",
            border: `1px solid ${"var(--border)"}`,
            background: "var(--panel)",
            color: "var(--text)",
            padding: "var(--space-4)",
            resize: "vertical"
          }}
        />

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)" }}>
          <button
            type="button"
            onClick={() => trackEvent("composer.preview", { promptLength: prompt.length })}
            style={{
              borderRadius: "var(--radius-md)",
              background: "var(--accent)",
              color: "white",
              border: "none",
              padding: "var(--space-2) var(--space-4)",
              cursor: "pointer"
            }}
          >
            Preview (⌘⏎)
          </button>
        </div>

        <article style={{
          borderRadius: "var(--radius-md)",
          border: `1px solid ${"var(--border)"}`,
          background: "var(--panel)",
          padding: "var(--space-5)"
        }}>
          <h2 style={{ fontSize: "var(--font-lg)", marginTop: 0 }}>Canvas</h2>
          <p style={{ color: "var(--muted)" }}>Previews will surface here once the orchestration loop runs.</p>
          <div style={{ marginTop: "var(--space-4)", display: "flex", gap: "var(--space-3)" }}>
            <button
              type="button"
              onClick={() => trackEvent("canvas.apply")}
              style={{
                borderRadius: "var(--radius-md)",
                background: "var(--accent-soft)",
                color: "white",
                border: "none",
                padding: "var(--space-2) var(--space-4)",
                cursor: "pointer"
              }}
            >
              Apply change
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}
