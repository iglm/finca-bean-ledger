<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep private farm pages under the client-only authenticated layout; public authentication and recovery pages remain accessible for email and OAuth callbacks.
- Read and mutate farm records through authenticated server functions using the user's RLS client, and derive yield from stored activities to avoid inconsistent duplicate totals.
- Scope every farm table to its owner with RLS and clear protected query caches on sign-out; never auto-import shared browser records into an account.
- Account farm CRUD goes through the generic addRecord/updateRecord/deleteRecord server functions in src/lib/farm.functions.ts, validated by the per-table zod schemas in src/lib/farm-records.ts; new farm tables must be added to the TABLES map there.
- Guest access uses the public client-only /invitado route and an explicit ledger context with separate local storage and query keys; never send guest records to account APIs or import them automatically, to preserve account isolation. Guest CRUD validates the shared schemas; attachments and collaboration require an account.
- Dashboard sections live in src/components/ledger-*.tsx behind the tab shell in src/components/farm-ledger.tsx; shared formatters, form helpers and the record-actions hook live in src/components/ledger-shared.tsx.
- Business calculations (liquidaciones, factor de rendimiento, costo por arroba, comparativos) are pure functions in src/lib/farm-calcs.ts with tests in src/test/farm-calcs.test.ts; keep them UI-free.
- PWA: vite-plugin-pwa (generateSW, /sw.js) is configured in vite.config.ts and registered only from src/lib/pwa-register.ts, which refuses registration in dev and Lovable preview hostnames; never register a service worker elsewhere.
- Sharing: a mayordomo invited by email in miembros_finca reads/writes the owner's rows (user_id = owner) via es_miembro() RLS; server functions resolve the owner with aceptar_invitacion(); members cannot delete.
- Offline: src/lib/offline-queue.ts keeps a per-user cached snapshot and a mutation queue in localStorage; useRecordActions enqueues on network failure and useOfflineSync flushes it when back online.
- V2 records use shared per-kind schemas, pure calculations in farm-v2-calcs.ts and the shared farm/lot/period context so all new screens compare the same scope without duplicating legacy totals.
- Versioned backups validate every allowed table before an owner-only transactional restore; guest transfer requires explicit confirmation and preserves the local copy to prevent silent account imports.
- Every lot belongs to a finca: the lot form defaults to an existing finca, and v2 screens that require a lot preselect the only lot in scope or stop with a Spanish message, so no record is saved outside a finca's scope.
- Browser file downloads (backup JSON, CSV) append the anchor to the document and revoke the blob URL after a delay; a detached anchor or immediate revoke silently produces no file.
- Agent integrations: MCP server lives in src/lib/mcp (read-only tools, OAuth via managed auth, caller-scoped RLS client); /auth honors a validated ?next= so OAuth consent survives sign-in.
- Assisted capture uses authenticated server functions and explicit provider consent; guest files are parsed locally and never sent to AI, preserving local-only guest privacy.
- Document imports share existing record schemas, validate all rows/references before writing, preserve generated IDs through generic CRUD, and retain unsaved rows on partial failure; this prevents orphaned references or silent data loss.
- Excel/PDF modules are loaded dynamically in browser events, so document libraries do not enter SSR execution.
- Report exports read stored rows independently of strict backup validation and show download success separately from capture errors, so legacy invalid records cannot block a report or hide its confirmation.
- All user-visible validation errors use the shared farm-errors formatter so serialized schema diagnostics never leak into forms.
- Assisted AI streaming and fixed free-only fallback live in farm-ai.server.ts; the authenticated function delegates to it to keep provider logic testable and server-only.
- Excel templates retain one record discriminator plus schema-derived Spanish headers; imports accept both header languages and skip instruction/example rows to preserve old downloads.
