---
name: Artifact re-registration for imported GitHub projects
description: How to register an existing artifact directory (imported from GitHub) that Replit's system doesn't know about, without losing source code.
---

## The problem
When a project is imported from GitHub rather than bootstrapped with `createArtifact()`, the `artifacts/<slug>/.replit-artifact/artifact.toml` file exists and the workflow may run, but `listArtifacts()` returns `[]` and `presentArtifact()` throws "Artifact not found". The preview pane shows nothing.

## Why
`createArtifact()` both scaffolds files AND registers the artifact in Replit's internal registry. A GitHub import gets the files but skips the registry step.

## The fix
1. **Back up** all real source files: `src/`, `public/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `package.json` → `/tmp/`
2. **Delete** the artifact directory: `rm -rf artifacts/<slug>`
3. **Call `createArtifact()`** with the same slug, previewPath `/`, and correct title — this registers it AND creates a fresh scaffold
4. **Restore** the real source files from `/tmp/` back into `artifacts/<slug>/`
5. **Fix any scaffold leftovers**: remove backend-only deps from `package.json`, clean up `tsconfig.json` references
6. **Run `pnpm install`** so the lockfile reflects the cleaned deps
7. **Restart** the managed workflow with `WorkflowsRestart`
8. **Call `presentArtifact()`** — now it works

**Why:**  The only requirement `createArtifact()` cannot do without is the slug directory not existing. The scaffold files it creates are completely replaceable; only the registry entry it writes matters.
