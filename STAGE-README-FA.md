# EdgeTunnel Stage — Cyberpunk Gaming EN/FA

This is a Stage-specific HTML package based on the official EdgeTunnel Pages source.

## UI contents
- English default, Persian secondary (RTL) using the existing locale layer.
- Cyberpunk Gaming visual skin (CSS-only).
- Original creator login/admin scripts and ECH controls preserved.
- Stage FinalMask & Cipher Suites settings UI writes the `FinalMaskConfig` object through `/admin/config.json`.
- Generated node-name preview for `ALL`, `MCI-TCI`, and `MTN-RTL` groups.

## Important backend compatibility
The official EdgeTunnel Worker source used as the baseline does not contain `FinalMaskConfig` / `CipherSuites` generation logic or OMID-style `ALL`, `MCI-TCI`, `MTN-RTL` output grouping. The Stage UI can save and preview the settings, but those settings will not alter generated share links unless the connected Worker has a matching backend implementation. ECH is already supported by the creator Worker.

Do not treat the FinalMask / Cipher Suites and group-name previews as operational until the corresponding Worker backend is verified. No Worker code is included or modified in this HTML package.

## Deploy
Upload the ZIP contents to the dedicated Stage Pages project, preserving paths (`admin/index.html`, `login/index.html`, etc.). Keep a rollback copy of the currently deployed HTML.

## Font
Persian CSS prioritizes B Zar, then Vazirmatn and Tahoma. No B Zar webfont binary is bundled; add a licensed WOFF2 file under `assets/fonts/` before referencing it with `@font-face`.
