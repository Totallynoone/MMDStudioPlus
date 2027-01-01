/* ---- MMD Studio+ Background & Lyrics Runtime ---- */
(function () {
  'use strict';

  var bgWrap = document.createElement('div');
  bgWrap.id = 'mmd-bg-wrap';
  bgWrap.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;';
  document.body.appendChild(bgWrap);

  var lyricsWrap = document.createElement('div');
  lyricsWrap.id = 'mmd-lyrics-wrap';
  lyricsWrap.style.cssText = 'position:fixed;inset:0;z-index:2147483001;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;';
  document.body.appendChild(lyricsWrap);

  var bgImg = null, bgVid = null, bgMode = 'none', bgOpacity = 1;
  var lyricsText = '', lyricsMode = 'karaoke', lyricsProgress = 0;

  // Track skybox state to restore properly.
  // Captured state = exactly what was showing BEFORE a bg image/video hid it,
  // so clearBg() restores the user's prior choice (solid color / HDR sky /
  // gradient / default) instead of forcing the default gradient sky.
  var skyboxWasEnabled = null;
  var originalSkyMaterial = null;
  var originalClearColor = null;
  var skyHidden = false; // true only while a bg image/video is hiding the skybox

  function captureSkyboxState(mmd) {
    if (!mmd || !mmd.skybox) return;
    var skybox = mmd.skybox;
    if (skyboxWasEnabled === null) {
      skyboxWasEnabled = skybox.isEnabled ? skybox.isEnabled() : true;
    }
    if (!originalSkyMaterial && skybox.material !== undefined) {
      originalSkyMaterial = skybox.material;
    }
    var scene = mmd.scene;
    if (scene && scene.clearColor) {
      originalClearColor = (scene.clearColor.clone
        ? scene.clearColor.clone()
        : scene.clearColor);
    }
  }

  function setBgMode(mode) {
    var mmd = window.__MMD;
    captureSkyboxState(mmd);
    bgMode = (mode === 'image' || mode === 'video') ? mode : 'none';
    updateBg();
    syncCanvasAlpha(mmd);
  }

  function syncCanvasAlpha(mmd) {
    try {
      if (!mmd) mmd = window.__MMD;
      if (!mmd || !mmd.scene) return;
      var scene = mmd.scene;
      var skybox = mmd.skybox;
      if (bgMode === 'image' || bgMode === 'video') {
        scene.clearColor = new F(0, 0, 0, 0);
        document.body.style.background = 'transparent';
        // Disable skybox so background image/video shows through
        if (skybox && skybox.setEnabled) {
          skybox.setEnabled(false);
        }
        skyHidden = true;
      } else {
        // Only restore if we actually hid the skybox.
        // clearBg() without an active background must leave the app's own
        // sky/clearColor untouched.
        if (skyHidden) {
          skyHidden = false;
          if (originalClearColor && scene.clearColor.copyFrom) {
            scene.clearColor.copyFrom(originalClearColor);
          } else if (originalClearColor) {
            scene.clearColor = originalClearColor;
          } else {
            scene.clearColor = new F(.04, .05, .09, 1);
          }
          document.body.style.background = '#0a0c14';
          if (skybox && skybox.setEnabled) {
            if (skyboxWasEnabled) {
              skybox.setEnabled(true);
            } else if (skybox.isEnabled && skybox.isEnabled()) {
              skybox.setEnabled(false);
            }
            if (originalSkyMaterial && skybox.material !== originalSkyMaterial) {
              skybox.material = originalSkyMaterial;
            }
          }
        }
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
      return { '&': '&', '<': '<', '>': '>', '"': '"' }[c];
    });
  }

  function renderLyrics() {
    if (!lyricsWrap) return;
    if (!lyricsText) { lyricsWrap.innerHTML = ''; return; }
    var lines = lyricsText.split('\\n').filter(function (l) { return l.trim(); });
    if (!lines.length) { lyricsWrap.innerHTML = ''; return; }

    var html = '';
    var highlightIdx = Math.floor(lyricsProgress * (lines.length - 1));
    lines.forEach(function (line, i) {
      var cls = 'mmd-lyric-line';
      if (lyricsMode === 'karaoke' && i === highlightIdx) cls += ' mmd-lyric-active';
      if (lyricsMode === 'scroll') cls += ' mmd-lyric-scroll';
      var op = (lyricsMode === 'karaoke' && i !== highlightIdx) ? '0.4' : '1';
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
    '#mmd-lyric-line{font:700 28px/1.4 system-ui,sans-serif;color:#fff;text-shadow:0 2px 8px #000,0 0 4px #4a90d9;white-space:nowrap;text-align:center;padding:4px 16px;border-radius:8px;background:rgba(0,0,0,0.3);margin:4px;transition:all 0.2s;}',
    '.mmd-lyric-active{color:#ffd166;text-shadow:0 2px 12px #ffd166,0 0 8px #ff8c00;transform:scale(1.05);background:rgba(255,209,102,0.2);}',
    '.mmd-lyric-scroll{animation:mmd-lyric-scroll 20s linear infinite;}',
    '@keyframes mmd-lyric-scroll{0%{transform:translateY(100vh);}100%{transform:translateY(-100vh);}}'
  ].join('');
  document.head.appendChild(style);
})();