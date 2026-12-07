# src/utils/ — pure helpers

**Goes here:** deterministic input → output helpers and constants with no React, no hooks, no
side effects, no I/O. Never design values — those are Kagaz tokens (touch targets: `tokens.touchTarget`).
**Does NOT:** hooks (→ `hooks/`), vendor/integration code (→ `lib/`), business logic tied to a
resource (→ `api/<resource>/transformer.ts`). No `index.ts`.
**Admission:** domain-neutral (format, time, phone, JSON, maths) or used by ≥2 areas. A helper with
one consuming area lives next to it instead: a screen's `<job>.ts`, `stores/<area>/utils/`, or a
feature's `utils.ts` (§A6.6). Never backend ids or enum values — the owning `transformer.ts` maps those.
**Imports:** other `utils/` files and pure npm libraries (zod, dayjs) only — nothing else from
`src/`, not even types: take a structural parameter type (`{ price: number }`), not an app type.
Lint: `import/no-restricted-paths` + `@typescript-eslint/no-restricted-imports`.
**Structure:** one topic per camelCase file; flat until a topic has ≥3 files; no `helpers.ts` /
`misc.ts` grab-bags.
