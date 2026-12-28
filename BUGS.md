# Bugs

Out-of-scope bugs found during development. Newest at the bottom.

```text
2026-12-28
Component: src/components/layout/SettingsSheet.tsx
Expected: The heading and the close button stand side by side
Actual: In Russian the close button covers the last letter of "Настройки приложения"
Repro: Open Settings in Russian in a 360px wide window
Workaround: none
```

```text
2026-12-28
Component: src/features/river-crossing/components/AlertSign.tsx
Expected: The warning sign on a loss is always light, like the rest of the scene
Actual: In the built app it is dark in dark mode. The build resolves light-dark() on :root, so `scheme-light` on the sign does nothing; `pnpm dev` shows it right
Repro: `pnpm build && pnpm preview`, dark mode, lose a level in River Crossing
Workaround: none (see "light-dark() in dev and production" in docs/reference/offline-and-launch.md)
```
