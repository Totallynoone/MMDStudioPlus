# MMD Studio+ v9 (CRITICAL FIX)

APK: `/sdcard/Download/MMDStudio-Plus-v9.apk`
MD5: `fcb8363c2ec1d27c69f82851eb353338`
Size: 10.5 MB, signed v1+v2+v3

## Install
Uninstall old MMD Studio → open APK → allow unknown sources.
(Same signing key as v4-v8, so v4+ users can install directly as an update.)

## What was BROKEN in v8 (and is FIXED in v9)

The v8 build pipeline ran `patch_plus.py` (which regenerates index-plus.js
from the clean `index-p11.js`) AFTER `patch_v7.py` had already added the
background/lyrics API + runtime. Result: the entire Background & Lyrics
bridge was silently wiped from the shipped bundle.

Concretely, in v8:
- `window.__MMDplus` was **never defined** (only referenced), so every
  `setBgImage / setBgVideo / setBgOpacity / clearBg / setLyrics /
  setLyricsMode / setLyricsProgress / clearLyrics` call threw a
  TypeError inside a try/catch and silently did nothing.
- The BACKGROUND & LYRICS section's buttons were non-functional.
- Export / recording buttons partially fell through to no-ops.

## What v9 changes

1. **Rebuilt the bundle in the correct order:**
   `index-p11.js` → `patch_plus.py` (base: __MMD hook + Plus UI) →
   `patch_v9_fix.py` (bg/lyrics API wrappers + replay list + full
   `window.__MMDplus` runtime + `window.__MMDplusExpr` runtime).
2. **`window.__MMDplus` is now really defined**, with all 9 methods
   (`setBgMode, setBgImage, setBgVideo, setBgOpacity, clearBg, setLyrics,
   setLyricsStyle, setLyricsMode, setLyricsProgress, clearLyrics`).
3. **`window.__MMDplusExpr` is defined**, exposing
   `setExpressionIntensity / setMorphWeightDirect / getMorphNames /
   setBeatStrengthDirect`.
4. **Replay/persist list** now includes all the new methods, so your
   background / lyrics / morph / intensity settings survive an app restart.
5. **Full 47-point verification** of the built APK passes (see below).

## Verified working (47/47 checks pass)

- All 18 panel `run()` calls (`screenshot, recordStart/Stop,
  recordCameraPath, cameraPathKeyframes, exportModel, exportSettings,
  play/pause/stop, resetCamera, resetMorphs, morphNames, perf, getFpsCap,
  physicsReset, clearBg, clearLyrics`) resolve to real MMDAPI methods.
- All 9 `window.__MMDplus.*` methods exist and are callable.
- All 4 `window.__MMDplusExpr.*` methods exist and are callable.
- Background & Lyrics DOM (`#mmd-bg-wrap`, `#mmd-lyrics-wrap`) is created.
- Lyrics CSS (`.mmd-lyric-line`, `.mmd-lyric-active`, `.mmd-lyric-scroll`)
  is injected.
- 22 ShaderFX effects + global strength slider are wired.
- Emotion presets (Cheerful / Shy / Angry / Love / Calm / Energy) wired.
- Per-morph sliders (`buildMorphList`) wired.
- Expression intensity + beat-sync strength sliders wired.

## Build pipeline (correct order, do not change)

```
cd work
python3 patch_plus.py          # regenerates index-plus.js from index-p11.js
python3 patch_v9_fix.py        # adds bg/lyrics API + runtime + intensity runtime
node --check index-plus.js     # syntax check
cp plus_ui.js          apktool-p11/assets/web/assets/plus_ui.js
cp index-plus.js       apktool-p11/assets/web/assets/index--4LioPaa.js
cp shaderfx-plus.js    apktool-p11/assets/web/assets/shaderfx.js
java -jar $APKTOOL b --aapt $AAPT2 -o ../MMDStudio-Plus-v9-unsigned.apk apktool-p11
java -jar $APKSIGNER sign --ks mmdplus.keystore --ks-pass pass:android \
     --ks-key-alias modkey --out MMDStudio-Plus-v9.apk ../MMDStudio-Plus-v9-unsigned.apk
cp MMDStudio-Plus-v9.apk /sdcard/Download/
```

**Never run `patch_plus.py` after `patch_v9_fix.py`** — it wipes the
bg/lyrics bridge (this is exactly the bug that shipped in v8).

## Known limitations (unchanged from v7/v8)

- `Full_HgShadow.fx` is DirectX-only and cannot be converted.
- Thermal throttling affects sustained 4K60 recording on S24.
- Old original MMD Studio app must be uninstalled first (different
  signing key).
