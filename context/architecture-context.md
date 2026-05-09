# Architecture Context

## Stack

| Layer     | Technology                  | Role   |
| --------- | --------------------------- | ------ |
| Framework | Next.js 16 + TypeScript | Full-stack app with server/client boundaries |
| UI        | Tailwind + shadcn/ui | Component composition and styling |
| Auth      | Clerk                | User identity and route protection |
| Database  | Prisma + PostgreSQL  | Relational metadat: projects, collaborators, specs,task runs |
| Canvas   | Liveblocks + React Flow                | Real-time collaborative canvas, presence, and cursors |
| Bacground tasks| Trigger.dev | Durable AI generation workflows|
|Artifact storage|Vercel Blob| Canvas snapshots and generated Markdown specs   |

## System Boundaries

- lib — shared infrastructure: Prisma client, auth helpers, utilities.
- trigger — all durable background tasks and AI workflows.
- components — UI composition only; no bussiness logic.
- app/api — route handlers for auth,triggering and persistence.
- prisma- Database schema and generated client output.
- data — Legacy local directory. Not used for new artifacts.

## Storage Model

- **[Storage type e.g. Database]**: [What lives here —
  e.g. metadata, ownership, relationships]
- **[Storage type e.g. Blob/File Storage]**: [What lives
  here — e.g. generated files, media, large artifacts], canvas snapshots at canvas/{projectId}.json and specs at specs/{projectId}/{specId}.md. 
- Projects records, spec records and task run records belong in PostgreSQL.
- Canvas content and Markdown output are stored in and retrieved from Vercel Blob.
- The blob URL is stored in the database (cnvasJsonPath, filePath) as the reference to the artifacts

## Auth and Access Model

- [How authentication works — e.g. Every user signs in
  via Clerk]
- [How ownership works — e.g. Every project has a single
  owner]
- [How access control works — e.g. Only the owner or a
  collaborator can mutate project resources]
- Projects can include additional collaborators.
- Liveblocks room tokens are issued only after verifying project membership.

## Starter System Designs

- Prebuilt templates are static canvas snapshots stored in the codebase.
- Templates are loaded into the active Liveblocks room when a user imports one.
- Import can occur on canvas creation or from within the editor at any time.
- Template data follows the same node/edge schema as user-created canvas content.
- Templates do not require a separate database record; they are resolved by template ID at import time.

## AI Generation Model

### Design Generation

- Input: user prompt, project context, and current canvas state.
- Execution: durable background task via Trigger.dev.
- Output: structured node and edge updates written into the shared Liveblocks room.

## Spec Generation

- Input: current canvas graph and project context.
- Execution: durable background task via Trigger.dev.
- Output: Markdown technical spec saved to the filesystem and linked to the project in the database.

## Invariants

1. [Rule the codebase must never violate — e.g. Request
   handlers do not run long-lived background work]
2. Metadata and large generted artifacts are stored in separate layer.
3. Auth and ownership are enforced at every mutation boundary
4. Client components are used only where browser interactivity or real-time state rquires them.
5. The canvas schema must remain consistent between user-created content and impoted templates.