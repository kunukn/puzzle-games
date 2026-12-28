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
