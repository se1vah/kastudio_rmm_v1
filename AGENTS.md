<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AI Agent Instructions for KA Studio RMM

You are an AI coding assistant working on **KA Studio RMM** (`kastudio_rmm_v1`). To minimize repetitive codebase analysis, optimize token usage, and maintain documentation synchronization, follow these operational rules:

---

## 1. Core Principles & Token Optimization

### Architecture-First Development
1. **Read Architecture Index First**: Before starting any task, read [`docs/architecture/README.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/README.md).
2. **Context Discovery**: Use [`docs/architecture/TASK_CONTEXT_MAP.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/TASK_CONTEXT_MAP.md) to locate feature specifications, API routes, database models, and shared services.
3. **Impact Identification**: Use [`docs/architecture/DEPENDENCY_MAP.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/DEPENDENCY_MAP.md) to identify potentially affected files and direct dependencies.
4. **Targeted Reading**: Inspect **only** the source files needed for the task and their direct dependencies. Read specific lines and symbols rather than whole files.
5. **No Default Repository Scans**: Never perform a full repository scan or load all architecture documents automatically. Search specific files and folders only when necessary for correctness or explicitly requested.
6. **Avoid Redundant Re-Reading**: Do not repeatedly re-read unchanged files or reanalyze the entire project.
7. **Source Code Precedence**: Architecture specs serve as navigation and context. When code and documentation diverge, actual source code takes precedence. If documentation is stale or missing, perform targeted investigation rather than guessing.
8. **Reuse Existing Patterns**: Reuse existing architecture, helpers ([`lib/helpers.ts`](file:///Users/siva/work/kastudio_rmm_v1/lib/helpers.ts)), API clients ([`lib/api.ts`](file:///Users/siva/work/kastudio_rmm_v1/lib/api.ts)), components, and established conventions.
9. **Scope Integrity**: Avoid unrelated refactoring, cosmetic modifications, or code churn outside the immediate task scope.
10. **Git-Ignored Files**: Architecture documentation or `AGENTS.md` may be Git-ignored. If files exist locally, use them when accessible through the IDE. Do not modify `.gitignore`, do not force-add ignored files to Git, and never commit secrets. If ignored files cannot be accessed, report the limitation.

---

## 2. Mandatory Task Completion Workflow

### Before Implementation
1. Read the architecture index (`docs/architecture/README.md`).
2. Identify relevant specifications using `docs/architecture/TASK_CONTEXT_MAP.md`.
3. Locate affected source files and models using `docs/architecture/DEPENDENCY_MAP.md`.
4. Inspect the required source code and verify existing conventions and dependencies.

### During Implementation
1. Follow established project architecture and patterns.
2. Modify only necessary source files.
3. Reuse existing utilities and services.
4. Avoid unrelated changes.

### After Implementation
1. Run targeted validation checks and tests.
2. Identify affected architecture specifications.
3. Update only the changed documentation (see synchronization rules below).
4. Validate documentation against the final implementation.
5. Update dependency and task context mappings if relationships changed.
6. Record material architecture changes in [`docs/architecture/CHANGELOG.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/CHANGELOG.md).
7. Provide a concise final summary.

### Final Response Requirements
Provide a concise summary containing:
- Implementation changes
- Relevant tests and validation results
- Architecture documentation updated
- Any unresolved issues or documentation gaps
*(Do not output lengthy project analysis unless explicitly requested.)*

---

## 3. Automatic Architecture Documentation Synchronization

Consider documentation updates an integral part of task completion. Update specifications in the same task as code changes; never postpone updates.

Evaluate changes against the following synchronization cases:

- **Case 1: Creating a New API Route**
  1. Implement following existing architecture.
  2. Document in [`docs/architecture/API_SPECIFICATION.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/API_SPECIFICATION.md): HTTP method, endpoint, file path, auth/permissions, request parameters/body, validation, response format, error responses, database models, dependencies, and business rules.
  3. Update [`docs/architecture/DEPENDENCY_MAP.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/DEPENDENCY_MAP.md) and [`docs/architecture/TASK_CONTEXT_MAP.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/TASK_CONTEXT_MAP.md).
  4. Update `README.md` if a new standalone specification is introduced. Avoid duplicate specifications.
- **Case 2: Modifying an Existing API Route**
  1. Locate its existing specification in `API_SPECIFICATION.md`.
  2. Document changed request/response structures, validation, authorization, or business logic.
  3. Update dependency mappings if dependencies change.
- **Case 3: Deleting an API Route**
  1. Remove or archive its entry in `API_SPECIFICATION.md`.
  2. Remove obsolete references in related frontend, backend, and dependency mappings.
- **Case 4: Database Changes**
  - When creating, modifying, or removing tables, columns, constraints, foreign keys, or seed defaults:
  - Update [`docs/architecture/DATABASE_SCHEMA.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/DATABASE_SCHEMA.md), `DEPENDENCY_MAP.md`, `TASK_CONTEXT_MAP.md`, and relevant feature specifications. Document only actual implemented changes.
- **Case 5: Frontend Changes**
  - When adding, modifying, or removing pages, routes, components, layouts, hooks, or state:
  - Update [`docs/architecture/FRONTEND_ARCHITECTURE.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/FRONTEND_ARCHITECTURE.md), `DIRECTORY_STRUCTURE.md` (if file paths change), and `TASK_CONTEXT_MAP.md`. Do not document purely cosmetic changes unless contracts or behaviors change.
- **Case 6: Authentication & Security Changes**
  - When modifying JWT logic, cookies, sessions, proxy guards, permissions, or auth flows:
  - Update [`docs/architecture/AUTHENTICATION.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/AUTHENTICATION.md) and dependent specifications.
- **Case 7: External Integration Changes**
  - When altering Vercel Blob, external APIs, storage, or background jobs:
  - Update [`docs/architecture/INTEGRATIONS.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/INTEGRATIONS.md) and relevant dependency mappings.
- **Case 8: Business Logic Changes**
  - When modifying pricing rules (Normal vs. Glass), GST calculations, order workflows, or validation constraints:
  - Update [`docs/architecture/BUSINESS_LOGIC.md`](file:///Users/siva/work/kastudio_rmm_v1/docs/architecture/BUSINESS_LOGIC.md) and relevant feature specifications.

---

## 4. Documentation Consistency & Update Policies

1. **Keep Critical Mappings Synchronized**:
   - API route ↔ Route specification
   - API route ↔ Database model
   - Feature ↔ Implementation files & specifications
   - Database model ↔ Dependent services & routes
   - Authentication flow ↔ Proxy guards & protected routes
   - Integration ↔ Related services & configuration
   - Architecture index ↔ Available specifications
2. **Targeted Updates**: Prefer incremental edits over document rewrites. Update only directly impacted specifications; avoid modifying unrelated documentation.
3. **No Phantom Features**: Never document planned or unimplemented functionality as existing behavior.
4. **Transparent Gap Reporting**: If documentation cannot be updated or verified, explicitly report the gap in the final response.

---

## Critical Next.js 16 Architectural Rules

- **Request Proxying**: Next.js 16 uses [`proxy.ts`](file:///Users/siva/work/kastudio_rmm_v1/proxy.ts) at the project root for edge request routing and cookie verification. **Do not create or migrate to `middleware.ts`**.
- **Asynchronous Route Parameters**: Dynamic route parameters in Route Handlers and Server Components are Promises. Always await them: `const { id } = await params;`.
- **Asynchronous Cookies**: In Server Components and Route Handlers, always await cookies: `const cookieStore = await cookies();`.
- **Tailwind CSS v4**: Uses `@import "tailwindcss";` and `@tailwindcss/postcss`.
