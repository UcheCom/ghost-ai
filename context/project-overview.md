# Ghost AI

## Overview

Ghost AI is real-time collaborative system design workspace. Users describe a system in plain English, an AI agent maps that system onto a shared canvas, collaborators, and the app generate a technical specification from the resulting gragh.

## Goals

1. Let authenticated users create and manage architecture projects. 
2. Provide a collaborative real-time canvas for system design.
3. Let users import prebuilt starter system design into the canvas.
4. Let AI generate an initial architecture from a natural language prompt.
5. Let collaborators refine the generated architecture.
6. Convert the final gragh into a persistent technical spec.

## Core User Flow

1. User sign in.
2. User creates or selects a project.
3. User enters the project workspace.
4. User optionally imports a starter system design template into the canvas.
5. User prompts the AI to generate or extend the system design.
6. AI generates nodes and edges in the shared canvas.
7. Collaborators edit and refine the design.
8. User triggers spec generation.
9. App persists the generated Markdown spec.
10. User reviews and downloads the spec.

## Features

### Authentication and Projects

- User sign-in and route protection.
- Project creation, ownership, and collaborator access.
- Project list and workspace navigation.

### Collaborative Canvas

- Shared real-time canvas using Liveblocks and React Flow.
- Live cursors, presence indicators, and node/edge editing.
- Canvas snapshots persists to the filesystem.

### Starter System Designs

- A curated library of prebuilt system design templates.
- Users can import a starter template into the canvas at any point during editing.
- Template are static canvas snapshots loaded directly into the active room.
- Covers common patterns: monlith, microservices, event-driven, serverless, and more.

### AI Architecture Generation

- AI generates a system design from a user-supplied prompt.
- Output is structured as canvas nodes and edges written into the shared room.
- Generation runs as a durable background task.

### Spec Generation

- The current canvas gragh is converted into a Markdown technical specification.
- Specs are persisted as files and linked to the project in the database.
- Users can view and download generated specs.

## Scope

### In Scope

- Authenticate and route protection.
- Project creation and ownership.
- Collaborator access by project.
- Starter system design template library amd import.
- Real-time shared canvas with nodes, edges, and presence.
- AI-powered architecture generation from prompts.
- AI-powered Markdown spec generation from canvas gragh.
- Persistent storage for project metadata and generated artifacts
- Spec dowmload

### Out of Scope

- Billing and subscription systems.
- Enterprise permission tiers beyond owner and collaborator
- Versioned spec history and review workflows.
- Production object storage migration.
- Mobile-native application.

## Success Criteria

1. A signed-in user can create and open a project.
2. Multiple users can collaborate in the same canvas simultaneously.
3. A user can import a prebuilt starter design into the canvas.
4. AI can generate an architecture into the shared room from a prompt.
5. The gragh can be converted into a persisted Markdown spec.
6. Project metadata and generated artifacts are stored in the correct layers. 
