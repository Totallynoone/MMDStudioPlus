# Patch index-plus.js (output of patch_plus.py) -> final index-plus.js:
#  1. inject bg/lyrics API wrappers into MMDAPI (before the replay array)
#  2. update the replay list to include the new methods
#  3. append the Background & Lyrics runtime (defines window.__MMDplus)
# NOTE: reads index-plus.js (patch_plus.py output); never base_plus.js (does not exist).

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
setMirrorQuality(e){try{window.__MMDplusMirror&&window.__MMDplusMirror.setMirrorQuality(e)}catch(e){L.warn(`setMirrorQuality: `+e)}},
setGroundMirrorLevel(e){try{window.__MMDplusMirror&&window.__MMDplusMirror.setGroundMirrorLevel(e)}catch(e){L.warn(`setGroundMirrorLevel: `+e)}},
crazyMirror(){try{window.__MMDplusMirror&&window.__MMDplusMirror.crazyMirror()}catch(e){L.warn(`crazyMirror: `+e)}},
'''

# insert before the final method close of object 'i' - anchor: the end of setWatermark def + the replay array start
marker = '},a=`msaa.fxaa.dpr.bloom'
assert s.count(marker) == 1, f"marker count: {s.count(marker)}"
s = s.replace(marker, new_api + '},a=`msaa.fxaa.dpr.bloom')

# ---- 2. replay list ----
old_seg = '.setBlushSweatParam.fov.autoRotate'
new_seg = '.setBlushSweatParam.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.setMirrorQuality.setGroundMirrorLevel.crazyMirror.fov.autoRotate'
assert s.count(old_seg) == 1, f"replay seg count: {s.count(old_seg)}"
s = s.replace(old_seg, new_seg)

# ---- 3. runtime ----
runtime_code = '''
/* ---- MMD Studio+ Background & Lyrics Runtime ---- */
(function () {
  'use strict';

  var bgWrap = document.createElement('div');
  bgWrap.id = 'mmd-bg-wrap';
  bgWrap.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;';
  bgWrap.dataset.z = '0';
  document.body.appendChild(bgWrap);

  var lyricsWrap = document.createElement('div');
  lyricsWrap.id = 'mmd-lyrics-wrap';
  lyricsWrap.style.cssText = 'position:fixed;inset:0;z-index:2147483001;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;';
  document.body.appendChild(lyricsWrap);

  var bgImg = null, bgVid = null, bgMode = 'none', bgOpacity = 1;
  var lyricsText = '', lyricsMode = 'karaoke', lyricsProgress = 0;

  function setBgMode(mode) {
    bgMode = (mode === 'image' || mode === 'video') ? mode : 'none';
    updateBg();
    syncCanvasAlpha();
  }

  function syncCanvasAlpha() {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.scene) return;
      var scene = mmd.scene;
      if (bgMode === 'image' || bgMode === 'video') {
        scene.clearColor = new F(0, 0, 0, 0);
        document.body.style.background = 'transparent';
      } else {
        scene.clearColor = new F(.04, .05, .09, 1);
        document.body.style.background = '#0a0c14';
      }
    } catch (e) {
      console.warn('[Plus] syncCanvasAlpha failed:', e);
    }
  }

  function setBgImage(dataUrl) {
    bgMode = 'image';
    if (bgImg) { bgImg.src = dataUrl; }
    else {
      bgImg = document.createElement('img');
      bgImg.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      bgImg.src = dataUrl;
      bgWrap.appendChild(bgImg);
    }
    if (bgVid) { bgVid.pause(); bgVid.style.display = 'none'; }
    if (bgImg) bgImg.style.display = 'block';
    updateBg();
    syncCanvasAlpha();
  }

  function setBgVideo(dataUrl) {
    bgMode = 'video';
    if (bgVid) { bgVid.src = dataUrl; bgVid.load(); }
    else {
      bgVid = document.createElement('video');
      bgVid.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      bgVid.autoplay = true;
      bgVid.loop = true;
      bgVid.muted = true;
      bgVid.playsInline = true;
      bgVid.src = dataUrl;
      bgWrap.appendChild(bgVid);
    }
    if (bgImg) bgImg.style.display = 'none';
    if (bgVid) { bgVid.style.display = 'block'; bgVid.play().catch(function(){}); }
    updateBg();
    syncCanvasAlpha();
  }

  function setBgOpacity(v) {
    bgOpacity = Math.max(0, Math.min(1, Number(v) || 0));
    updateBg();
  }

  function clearBg() {
    bgMode = 'none';
    if (bgImg) bgImg.style.display = 'none';
    if (bgVid) { bgVid.pause(); bgVid.style.display = 'none'; }
    updateBg();
    syncCanvasAlpha();
  }

  function updateBg() {
    if (!bgWrap) return;
    if (bgMode === 'none') bgWrap.style.display = 'none';
    else { bgWrap.style.display = 'block'; bgWrap.style.opacity = String(bgOpacity); }
  }

  function setLyrics(text) {
    lyricsText = text || '';
    renderLyrics();
  }

  function setLyricsStyle(style) {
    setLyricsMode(style);
  }

  function setLyricsMode(mode) {
    lyricsMode = (mode === 'scroll' || mode === 'static') ? mode : 'karaoke';
    renderLyrics();
  }

  function setLyricsProgress(v) {
    lyricsProgress = Math.max(0, Math.min(1, Number(v) || 0));
    renderLyrics();
  }

  function clearLyrics() {
    lyricsText = '';
    renderLyrics();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderLyrics() {
    if (!lyricsWrap) return;
    if (!lyricsText) { lyricsWrap.innerHTML = ''; return; }
    var lines = lyricsText.split('\\n').filter(function (l) { return l.trim(); });
    if (!lines.length) { lyricsWrap.innerHTML = ''; return; }

    var html = '';
    var hi = Math.floor(lyricsProgress * (lines.length - 1));
    lines.forEach(function (line, i) {
      var cls = 'mmd-lyric-line';
      if (lyricsMode === 'karaoke' && i === hi) cls += ' mmd-lyric-active';
      if (lyricsMode === 'scroll') cls += ' mmd-lyric-scroll';
      var op = (lyricsMode === 'karaoke' && i !== hi) ? '0.4' : '1';
      html += '<div class="' + cls + '" style="opacity:' + op + '">' + escapeHtml(line) + '</div>';
    });
    lyricsWrap.innerHTML = html;
  }

  window.__MMDplus = {
    setBgMode: setBgMode,
    setBgImage: setBgImage,
    setBgVideo: setBgVideo,
    setBgOpacity: setBgOpacity,
    clearBg: clearBg,
    setLyrics: setLyrics,
    setLyricsStyle: setLyricsStyle,
    setLyricsMode: setLyricsMode,
    setLyricsProgress: setLyricsProgress,
    clearLyrics: clearLyrics
  };

  var style = document.createElement('style');
  style.textContent = [
    '#mmd-lyrics-wrap{font:700 22px/1.5 system-ui,sans-serif;}',
    '.mmd-lyric-line{color:#fff;text-shadow:0 2px 8px #000,0 0 4px #4a90d9;white-space:pre-wrap;text-align:center;padding:4px 16px;border-radius:8px;background:rgba(0,0,0,0.3);margin:4px;transition:opacity .2s, transform .2s;max-width:92vw;}',
    '.mmd-lyric-active{color:#ffd166;text-shadow:0 2px 12px #ffd166,0 0 8px #ff8c00;transform:scale(1.05);background:rgba(255,209,102,0.2);}',
    '.mmd-lyric-scroll{animation:mmd-lyric-scroll 20s linear infinite;}',
    '@keyframes mmd-lyric-scroll{0%{transform:translateY(100vh);}100%{transform:translateY(-100vh);}}'
  ].join('');
  document.head.appendChild(style);
})();

/* ---- MMD Studio+ Mirror & Reflection Runtime ---- */
(function () {
  'use strict';

  // Mirror texture reference
  var mirrorTexture = null;
  var ssrQuality = 'mid';

  function setMirrorQuality(quality) {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.scene || !mmd.mirrorTexture) {
        console.log('[Mirror] Mirror not active, quality cannot be applied');
        return;
      }

      mirrorTexture = mmd.mirrorTexture;

      var res = quality === 'low' ? 256 : quality === 'high' ? 1024 : 512;
      var blurKernel = quality === 'low' ? 8 : quality === 'high' ? 32 : 16;
      var level = quality === 'low' ? 0.5 : quality === 'high' ? 0.9 : 0.85;

      if (mirrorTexture && mirrorTexture.renderList && mirrorTexture.renderList.length > 0) {
        var oldRenderList = mirrorTexture.renderList.slice();
        mirrorTexture.dispose();

        var newMirror = new _(`groundMirror`, {width: res, height: res}, mmd.scene, true);
        newMirror.mirrorPlane = new d(0, -1, 0, 0);
        newMirror.adaptiveBlurKernel = blurKernel;
        newMirror.level = level;
        newMirror.renderList = oldRenderList;

        mmd.mirrorTexture = newMirror;

        var ground = mmd.scene.getMeshByName('ground');
        if (ground && ground.material) {
          ground.material.reflectionTexture = newMirror;
        }

        console.log('[Mirror] Quality set to ' + quality + ' (' + res + 'px, blur=' + blurKernel + ')');
      }
    } catch (e) {
      console.warn('[Mirror] setMirrorQuality failed:', e);
    }
  }

  function setGroundMirrorLevel(level) {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.mirrorTexture) return;

      var clamped = Math.max(0, Math.min(1, Number(level) || 0));
      mmd.mirrorTexture.level = clamped;

      var ground = mmd.scene.getMeshByName('ground');
      if (ground && ground.material && ground.material.reflectionTexture) {
        ground.material.reflectionTexture.level = clamped;
      }

      console.log('[Mirror] Ground mirror level set to ' + clamped.toFixed(2));
    } catch (e) {
      console.warn('[Mirror] setGroundMirrorLevel failed:', e);
    }
  }

  function crazyMirror() {
    try {
      var api = window.MMDAPI;
      if (!api) return;

      console.log('[Mirror] Activating CRAZY MIRROR look...');

      // SSR high quality
      api.setSSR(true, 'high');
      ssrQuality = 'high';

      // Ground mirror at high quality
      api.setGroundMirror(true);

      // Boost bloom
      api.bloom(true, 0.5);

      // Rim light for edge highlights
      api.setRimLight(true, 1.8, '#4488ff');

      // Cinematic tone mapping
      api.setToneMappingStyle('film');

      // Color grading
      api.setColorGrading('shadows', -20, 15, 0);
      api.setColorGrading('highlights', 15, -5, 0);

      // Vignette
      api.setVignette(true, 0.5);

      // Chromatic aberration
      api.setChromaticAberration(true, 12);

      console.log('[Mirror] CRAZY MIRROR activated! SSR + Mirror + Bloom + Rim + Film + Color + Vignette + ChromAberr');
    } catch (e) {
      console.warn('[Mirror] crazyMirror failed:', e);
    }
  }

  window.__MMDplusMirror = {
    setMirrorQuality: setMirrorQuality,
    setGroundMirrorLevel: setGroundMirrorLevel,
    crazyMirror: crazyMirror
  };

  // Auto-initialize on scene ready
  var initCheck = setInterval(function() {
    if (window.__MMD && window.__MMD.scene) {
      clearInterval(initCheck);
      var ground = window.__MMD.scene.getMeshByName('ground');
      if (ground) {
        console.log('[Mirror] Mirror runtime ready');
      }
    }
  }, 500);

})();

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

s = s + runtime_code
open('index-plus.js', 'w').write(s)
print(f'index-plus.js rebuilt: {len(s)} chars')
