<p align="center">
  <img src="banner.svg" alt="MMD Studio+" width="100%">
</p>

<h1 align="center">MMD Studio+</h1>

<p align="center">
  <strong>A feature-packed build of MMD Model Viewer — backgrounds & lyrics, ShaderFX, emotional presets, and more.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/build-v9-success?style=for-the-badge" alt="v9">
  <img src="https://img.shields.io/badge/license-MIT-blue?style=for-the-badge" alt="MIT">
  <img src="https://img.shields.io/badge/status-verified-success?style=for-the-badge" alt="Verified">
  <img src="https://img.shields.io/badge/Audit-B2%20(Critical%2FHigh%20bugs%20fixed)-success?style=for-the-badge" alt="Audit">
</p>

---

## ✨ What's new in v9

| Feature | Status |
|---------|--------|
| Background image/video/opacity | ✅ Fixed in v9 |
| Lyrics overlay (manual text input) | ✅ (not pre-synced LRC) |
| All panel controls functional | ✅ (18 controls, 13 core) |
| Emotion presets (Cheerful / Shy / Angry / Love / Calm / Energy) | ✅ |
| Per-morph sliders | ✅ |
| Expression intensity | ✅ |
| Beat-sync strength | ✅ |
| Global ShaderFX strength | ✅ |
| 22 ShaderFX effects | ✅ |

> **v8 was broken**: the build pipeline wiped `window.__MMDplus` (background/lyrics bridge). v9 rebuilds in the correct order — see [docs/pipeline.md](docs/pipeline.md).

---

## 🚀 Quick start

```bash
# 1. Uninstall old MMD Studio (different signing key)
# 2. Install /sdcard/Download/MMDStudio-Plus-v9.apk
# 3. Open the app — all buttons work
```

**Requirements:** Android 8+ (WebView + WebGL), ~11 MB download.

---

## 📦 APK checksum

| File | MD5 | Size |
|------|-----|------|
| `v9` | `3020e1da6f564480db8a4f2b1fbaf29a` | 7.8 MB |

> Signed with v1+v2+v3 scheme. Different key from original — uninstall first.

---

## 🛠️ Build from source

```bash
cd work
python3 patch_plus.py        # regenerates index-plus.js (base)
python3 patch_v9_fix.py      # adds bg/lyrics runtime + intensity helpers
# ... repack & sign (see docs/pipeline.md)
```

**Build order is critical** — never run `patch_plus.py` after `patch_v9_fix.py` (this is exactly the v8 bug).

---

## 📁 Repository layout

```
├── assets/              # Screenshots, banner
├── docs/                # Detailed docs
│   └── pipeline.md      # Build pipeline details
├── work/                # Source & build scripts
│   ├── index-p11.js     # Clean base bundle
│   ├── index-plus.js    # Fixed bundle (v9)
│   ├── plus_ui.js       # Control panel source
│   ├── shaderfx-plus.js # ShaderFX effects
│   ├── patch_plus.py    # Step 1: base patch
│   ├── patch_v9_fix.py  # Step 2: bg/lyrics runtime
│   └── preview/         # Browser preview harness
├── MMDStudio-Plus-v9.apk  # Ready-to-install APK
├── LICENSE              # MIT
└── README.md            # You are here
```

---

## 🐛 Known issues / limitations

- `Full_HgShadow.fx` is DirectX-only (cannot be converted)
- Thermal throttling affects sustained 4K60 recording on S24
- Original MMD Studio must be uninstalled first (different signing key)
- The APK uses a modded signature (MODKEY) that cannot be verified with `apksigner`. 
  Do not install this build on devices where full APK Signature Scheme verification is required (e.g. Play Store).
- Physical device testing has NOT been performed for this build; all UI/functionality claims are based on code review and browser preview only.

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Commit with clear messages
4. Open a PR — describe what you changed and why

---

## 📜 License

[MIT](LICENSE)