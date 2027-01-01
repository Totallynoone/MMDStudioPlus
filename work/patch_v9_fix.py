# Patch index-plus.js (output of patch_plus.py) -> final index-plus.js:
#  1. inject bg/lyrics API wrappers into MMDAPI (before the replay array)
#  2. update the replay list to include the new methods
#  3. append the canonical Background & Lyrics runtime (../plus_ui_runtime.js)
#  4. append the Expression & Morph Intensity runtime
# NOTE: reads index-plus.js (patch_plus.py output); never base_plus.js (does not exist).
import os

s = open('index-plus.js').read()

# ---- 1. new API wrappers ----
new_api = ''',
setBgImage(e){try{window.__MMDplus&&window.__MMDplus.setBgImage(e)}catch(e){L.warn(`setBgImage: `+e)}},
setBgVideo(e){try{window.__MMDplus&&window.__MMDplus.setBgVideo(e)}catch(e){L.warn(`setBgVideo: `+e)}},
setBgOpacity(e){try{window.__MMDplus&&window.__MMDplus.setBgOpacity(e)}catch(e){L.warn(`setBgOpacity: `+e)}},
clearBg(){try{window.__MMDplus&&window.__MMDplus.clearBg()}catch(e){L.warn(`clearBg: `+e)}},
setLyrics(e){try{window.__MMDplus&&window.__MMDplus.setLyrics(e)}catch(e){L.warn(`setLyrics: `+e)}},
setLyricsStyle(e){try{window.__MMDplus&&window.__MMDplus.setLyricsStyle(e)}catch(e){L.warn(`setLyricsStyle: `+e)}},
clearLyrics(){try{window.__MMDplus&&window.__MMDplus.clearLyrics()}catch(e){L.warn(`clearLyrics: `+e)}},
setLyricsProgress(e){try{window.__MMDplus&&window.__MMDplus.setLyricsProgress(e)}catch(e){L.warn(`setLyricsProgress: `+e)}},
setLyricsMode(e){try{window.__MMDplus&&window.__MMDplus.setLyricsMode(e)}catch(e){L.warn(`setLyricsMode: `+e)}},
'''

# insert before the final method close of object 'i' - anchor: the end of setWatermark def + the replay array start
marker = '},a=`msaa.fxaa.dpr.bloom'
assert s.count(marker) == 1, f"marker count: {s.count(marker)}"
s = s.replace(marker, new_api + '},a=`msaa.fxaa.dpr.bloom')

# ---- 2. replay list ----
old_seg = '.setBlushSweatParam.fov.autoRotate'
new_seg = '.setBlushSweatParam.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.fov.autoRotate'
assert s.count(old_seg) == 1, f"replay seg count: {s.count(old_seg)}"
s = s.replace(old_seg, new_seg)

# ---- 3. canonical background & lyrics runtime ----
runtime_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'plus_ui_runtime.js')
with open(runtime_path, encoding='utf-8') as fh:
    runtime_code = '\n' + fh.read()

# ---- 4. expression & morph intensity runtime ----
expr_code = '''
/* ---- MMD Studio+ Expression & Morph Intensity Runtime ---- */
(function () {
  'use strict';
  window.__MMDplusExpr = {
    setExpressionIntensity: function (name, intensity) {
      try { window.MMDAPI.morph(name, Math.max(0, Math.min(1.5, intensity))); } catch (e) {}
    },
    setMorphWeightDirect: function (name, weight) {
      try { window.MMDAPI.morph(name, Math.max(0, Math.min(1, weight))); } catch (e) {}
    },
    getMorphNames: function () {
      try { return JSON.parse(window.MMDAPI.morphNames()); } catch (e) { return []; }
    },
    setBeatStrengthDirect: function (v) {
      try { window.MMDAPI.setBeatStrength(v); } catch (e) {}
    }
  };
})();
'''

s = s + runtime_code + expr_code
open('index-plus.js', 'w', encoding='utf-8').write(s)
print(f'index-plus.js rebuilt: {len(s)} chars')
