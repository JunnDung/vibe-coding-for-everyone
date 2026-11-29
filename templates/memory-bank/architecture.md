# Architecture

## High-Level Flow
`Client UI` → `API / Server Actions` → `Service / Validation Layer` → `Database / External APIs`

## Folder Structure
```text
src/
├── app/            # Routes, layouts, API endpoints
├── components/     # Reusable UI components
├── lib/            # Core utilities, DB clients, validation schemas
├── services/       # Business logic decoupled from UI
└── types/          # Shared TypeScript interfaces
```

## Key Invariants
- All user input is validated at API/action boundaries.
- Secrets only exist on the server; never imported into client components.
- Business logic lives in `services/` so it can be unit-tested cleanly.
