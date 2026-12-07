# utils/ — pure helpers (domain-neutral or shared by ≥2 areas)
No React, no hooks, no side effects, no I/O, no clock/randomness (take `now` as a param).
Deterministic input → output. Needs a hook → src/hooks/. Touches a vendor → lib/.
Imports: other utils/ files + pure npm libs (zod, dayjs) ONLY — nothing else from src/, not
even types: take structural parameter types ({ price: number }), not app types.
Admission: domain-neutral (format, time, phone, JSON, maths) OR consumers in ≥2 areas. One
consuming area → nearest home (§A6.6): screen folder <job>.ts • stores/<area>/utils/ •
features/<x>/utils.ts.
Never here: backend ids / wire enum values (→ api/<resource>/transformer.ts maps them to app
values), env values (→ lib/env), strings (→ translations), tokens (→ @/theme), screen constants.
One topic per camelCase file, named exports, one-line JSDoc per export. Flat until a topic has
≥3 files → a kebab-case subfolder. No index.ts, no helpers.ts/common.ts/misc.ts grab-bags.
Promotion/demotion is a move in the PR that changes the consumer count — never a copy.
