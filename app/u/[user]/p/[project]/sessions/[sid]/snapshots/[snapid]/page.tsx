import { flows } from "@/lib/urlux";
import Link from "next/link";

export default function SnapshotPage({ params }: { params: Record<string, string> }) {
  const flow = flows.approve_publish;

  return (
    <main style={{ padding: "var(--space-6)", display: "grid", gap: "var(--space-4)" }}>
      <header>
        <h1 style={{ fontSize: "var(--font-xl)", marginBottom: "var(--space-2)" }}>
          Snapshot {params.snapid}
        </h1>
        <p style={{ color: "var(--muted)", margin: 0 }}>{flow.goal}</p>
      </header>

      <section style={{ display: "grid", gap: "var(--space-3)" }}>
        <div style={{ borderRadius: "var(--radius-md)", border: `1px solid ${"var(--border)"}`, padding: "var(--space-4)", background: "var(--panel)" }}>
          <h2 style={{ fontSize: "var(--font-lg)", marginTop: 0 }}>Evidence</h2>
          <p style={{ color: "var(--muted)" }}>Attach dry-run diffs, receipts, and trace links here.</p>
        </div>
        <Link
          href="/approvals/token-demo"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--space-2)",
            borderRadius: "var(--radius-md)",
            background: "var(--accent)",
            color: "white",
            textDecoration: "none",
            padding: "var(--space-2) var(--space-4)"
          }}
        >
          Request approval (CAPS)
        </Link>
      </section>
    </main>
  );
}
