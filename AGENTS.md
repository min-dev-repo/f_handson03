# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

- Language: TypeScript
- Runtime: Node.js
- Package manager: pnpm (do not use npm or yarn; do not commit `package-lock.json` or `yarn.lock`)

## Commands

| Task                   | Command          |
| ---------------------- | ---------------- |
| Install dependencies   | `pnpm install`   |
| Start the dev server   | `pnpm dev`       |
| Run tests              | `pnpm test`      |
| Type-check             | `pnpm typecheck` |
| Lint                   | `pnpm lint`      |

## Verification Gate

Before declaring any work finished, run these commands in this exact order:

1. `pnpm typecheck`
2. `pnpm lint`
3. `pnpm test`

Rules:

- All three commands must exit successfully (exit code 0).
- Run them in the order above. If a step fails, fix the problem and restart from step 1.
- Do not skip, reorder, or bypass any step (for example, by disabling lint rules, adding `@ts-ignore`, or skipping tests) to make the gate pass.
- When reporting completion, state which commands you ran and their results.
- If a command cannot be run (for example, a missing script or dependency), say so explicitly instead of declaring the work finished.
