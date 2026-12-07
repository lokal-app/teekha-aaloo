# src/components/ — app compositions of Kagaz (presentational only)

| Folder      | Holds                                                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `ui/`       | **the Kagaz gateway** — pass-through re-exports of every Kagaz component the app uses (§A7.8)                    |
| `shell/`    | the closed six app-shell pieces: Screen, LoadingState, ErrorState, EmptyState, BottomSheet, ToastMessage (§A7.5) |
| `icons/`    | app icons Kagaz doesn't ship (Kagaz `IconProps`)                                                                 |
| `overlays/` | global overlays shown by app state from anywhere — each reads only its own `use<Name>OverlayStore` (§A8.1)       |
| `common/`   | cross-area BUSINESS components (≥2 areas)                                                                        |
| `<area>/`   | components shared by ≥2 screens of one area                                                                      |

**Kagaz first:** if Kagaz (shared, or gaming's `/components`) ships it, import it from `@/components/ui`
and configure it by props — never rebuild, wrap or restyle it. **Does NOT go here:** single-screen
components (→ that screen's `components/`), data fetching, store reads, navigation.
**Sole exception — `overlays/`:** a global overlay may read its own overlay store and call
`navigationRef` + `lib/analytics`; never `api/`, other stores, `screens/` or React Native `Modal`.
Overlays tied to one screen stay in that screen; ones with a result or back action are route modals.
**Ladder:** Kagaz → shell/icons → screen `components/` → `<area>/` → `common/` (global overlays →
`overlays/`). Move, never copy.
**Lint:** gateway import ban, `import/no-restricted-paths`, all `design-system/*` rules.
**Scaffold:** `/create-component <Name> [<area>|common|icon|overlay]`.
