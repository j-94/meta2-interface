import Link from "next/link";
import { flows } from "@/lib/urlux";

export default function TimelinePage({ params, searchParams }: { params: Record<string, string>; searchParams: Record<string, string | string[]>; }) {
  const view = typeof searchParams.view === "string" ? searchParams.view : undefined;
  const flowId = view === "gallery" ? "compare_select" : "investigate_trace";
  const flow = flows[flowId];

  return (
    <main style={{ padding: "var(--space-6)", display: "grid", gap: "var(--space-4)" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ fontSize: "var(--font-xl)", margin: 0 }}>Timeline {params.tid}</h1>
          <p style={{ color: "var(--muted)", margin: 0 }}>{flow.goal}</p>
        </div>
        <Link
          href={`?view=${view === "gallery" ? "trace" : "gallery"}`}
          style={{
            borderRadius: "var(--radius-md)",
            background: "var(--chip)",
            color: "var(--text)",
            padding: "var(--space-2) var(--space-4)",
            textDecoration: "none"
          }}
        >
          Toggle view → {view === "gallery" ? "Trace" : "Gallery"}
        </Link>
      </header>

      <section style={{ border: `1px solid ${"var(--border)"}`, borderRadius: "var(--radius-md)", padding: "var(--space-4)", background: "var(--panel)" }}>
        <h2 style={{ fontSize: "var(--font-lg)", marginTop: 0 }}>Flow steps</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {flow.steps.map((step) => (
            <li key={step.name} style={{ marginBottom: "var(--space-2)", color: "var(--muted)" }}>
              <strong style={{ color: "var(--text)" }}>{step.name}</strong>
              {step.gates ? ` — gates: ${step.gates.join(", ")}` : ""}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
