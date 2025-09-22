import Link from "next/link";

const demoUrl = "/u/demo/p/sample/sessions/s1/chat?at=ckpt";

export default function Home() {
  return (
    <main style={{ padding: "var(--space-6)" }}>
      <h1 style={{ fontSize: "var(--font-xl)", marginBottom: "var(--space-4)" }}>
        Meta² Interface Prototype
      </h1>
      <p style={{ maxWidth: 520, marginBottom: "var(--space-4)", color: "var(--muted)" }}>
        Start with the canonical chat → canvas flow. All URLs resolve to flows defined
        in <code>docs/flows.yaml</code>; telemetry hooks and inspector surfaces live on
        the dynamic routes under <code>/u/[user]/p/[project]</code>.
      </p>
      <Link
        href={demoUrl}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-2)",
          padding: "var(--space-2) var(--space-4)",
          borderRadius: "var(--radius-md)",
          background: "var(--accent)",
          color: "white",
          textDecoration: "none"
        }}
      >
        Open demo session ↗
      </Link>
    </main>
  );
}
