# stores/ — Zustand client state
stores/<area>/<name>Store.ts + index.ts barrel (+ utils/? — pure helpers for this area's stores
only, imports src/utils/ only, §A6.6). State type + Actions type; actions defined
inside create(); selector-only consumption (useXStore(s => s.field)); getState() only outside
React. persist → MMKV adapter from lib/storage with explicit partialize. NEVER server data
(that's React Query's cache), never at stores/ root, never imported by components/ (sole
exception: components/overlays/ reads its own <name>OverlayStore — client state only, §A8.1).
Scaffold with /add-store.
