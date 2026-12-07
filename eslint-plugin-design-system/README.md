# eslint-plugin-design-system

Local workspace package implementing the Constitution §A12 custom rules. Wired in
`eslint.config.mjs`; every rule is `error` for `src/**` (`configs.recommended` enables all of them).

| Rule                                         | Enforces                                                                                                                                                                               |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `design-system/no-raw-style-values`          | no literal colour, spacing, radius, border width, typography, opacity or shadow value in a style — use `tokens` (the default token-value rule; off only when token-police is opted in) |
| `design-system/no-raw-motion`                | no literal durations or easing curves in animations — use `tokens.motion`                                                                                                              |
| `design-system/styles-pattern`               | `StyleSheet.create` only inside a module-scoped `createStyles(tokens[, params])`; screens keep it in `styles.ts` (which exports `createStyles` only)                                   |
| `design-system/kagaz-style-layout-only`      | `style` on a Kagaz element may hold layout keys only — its look comes from props                                                                                                       |
| `design-system/no-shadowed-kagaz-components` | no app component or export named like a Kagaz export (shared or brand)                                                                                                                 |
| `design-system/kagaz-i18n-props`             | Kagaz text / accessibility props with English defaults must be passed (translated)                                                                                                     |
| `design-system/locked-folders`               | files only where the locked shapes allow (`components/ui`, `components/shell`, `theme`; no `theme/tokens`)                                                                             |
| `design-system/no-layer-root-barrels`        | `index.ts` only at the §A5 whitelist; only `components/ui` re-exports Kagaz                                                                                                            |
| `design-system/kagaz-gateway-pass-through`   | `components/ui/{kagaz,brand,navigation}.ts` hold pass-through named re-exports only                                                                                                    |
| `design-system/kagaz-gap-ledger`             | every `// KAGAZ-GAP(<url>)` file has its `docs/kagaz-gaps.md` row                                                                                                                      |
| `design-system/memo-requires-reason`         | `useMemo` / `useCallback` / `memo` need a `// MEMO: <reason>` comment on the line above (React Compiler is on, §A10 #13)                                                               |

`kagaz-exports.json` and `kagaz-i18n-props.json` are generated from the installed Kagaz
(`pnpm kagaz:exports`). Changing a rule's behaviour is a Constitution change → ADR (`docs/adr/`).
