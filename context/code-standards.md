# Code Standards

## General

- Keep modules small and single-purpose.
- Fix root causes, do not layer workarounds
- Do not mix unrelated concerns in one
  component or route.
- Respect the system boundaries defined in architecture-context.md.

## TypeScript

- Strict mode is required throughout the project
- Avoid any — use explicit interfaces or narrowly
  scoped types
- Validate unknown external input at system
  boundaries before trusting it.
- Use interface for object contracts.

## Next.js

- Default to React server components.
- Add "use client" only when the components needs browser
  interactivity, hooks, or real-time
- Keep route handlers focused on a
  single responsibility.
- Long-running work belongs in background tasks, not in request handlers.

## Styling

- Use CSS custom property tokens defined in global.css — no raw Tailwind color classes like zinc-* or
  hardcoded hex values.
- Reference tokens through their Tailwind utility names: bg-base, text-copy-primary, border-surface-border, text-brand, etc.
- Follow the border radius scale: rounded-xl for small elements, rounded-2xl for cards, rounded-3xl for models.

## API Routes

- Validate and parse request input before
  any logic runs.
- Enforce auth and project ownership checks before any mutation.
- Return consistent, predictable response shapes.

## Data and Storage

- Project metadata and relationships belongs in the PostgreSQL via Prisma.
- Canvas snapshots and generated content/specs belongs in Vercel Blob; Prisma stores only the bblob URL reference.
- Do not store large content directly in
  the database.
- Task run records are first-class relational data- treat ownership and run IDs as verified before any token issuance.

## File Organization

- lib/ — shared infrastructure: Prisma client, auth helpers, utilities.
- trigger/ — all durable background tasks and AI workflows.
- components/ — UI composition only; no bussiness logic.
- app/api/ — route handlers for auth,triggering and persistence.
- Name files after responsibilty they contain, not the technology.
