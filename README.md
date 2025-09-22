# Meta² Interface (PR-002 scaffold)

This package bootstraps the living Meta² development interface. It consumes the SSOT flow contract (`docs/flows.yaml`) and provides:

- A Next.js App Router skeleton with URL-first routes (`/u/:user/p/:project/...`).
- Flow-aware components that surface the goal and steps from the SSOT.
- Telemetry utilities (`logUiEvent`) that post UI events to `/api/trace`.
- Design tokens (`styles/tokens.css`) aligned with the Meta² BoK.

## Getting started

```bash
# from meta2-interface/
pnpm install  # or npm install
pnpm dev
```

The demo entry point lives at `/u/demo/p/sample/sessions/s1/chat?at=ckpt`. The layout mirrors the composer → canvas → inspector loop described in `docs/flows.yaml`.

## Scripts

- `pnpm dev` – run Next.js in development mode.
- `pnpm lint` – run ESLint with the Next.js config.
- `pnpm test` – execute Vitest (unit tests for URL resolution and telemetry).
- `pnpm test:url` / `pnpm test:telemetry` – targeted runs for CI gates planned in PR-003.

## Next steps

- Wire `/api/trace` to the orchestrator ledger (PR-003).
- Add real canvas previews and timeline UI (PR-004).
- Integrate snapshot manifests + CAPS approvals (PR-005).
- Surface TaskGraph analytics (PR-006).
