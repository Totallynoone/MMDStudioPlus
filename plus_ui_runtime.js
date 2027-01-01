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

  // Snapshot of the scene state before a background image/video hides it.
  // One snapshot per background cycle. Restore on None / Clear BG, then reset.
  var skySnapshot = null;
  var skyHidden = false; // true only while a bg image/video is hiding the skybox

  function isBackgroundActive() {
    return bgMode === 'image' || bgMode === 'video';
  }

  function cloneColor(c) {
    if (!c) return null;
    if (typeof c.clone === 'function') return c.clone();
    var copy = {};
    for (var k in c) {
      if (Object.prototype.hasOwnProperty.call(c, k) && typeof c[k] !== 'function') {
        copy[k] = c[k];
      }
    }
    return copy;
  }

  function readSkyboxEnabled(skybox) {
    if (!skybox) return true;
    if (typeof skybox.isEnabled === 'function') return !!skybox.isEnabled();
    if (typeof skybox.isEnabled === 'boolean') return skybox.isEnabled;
    return true;
  }

  function captureSkyboxState(mmd) {
    // Never overwrite the snapshot while a background is active or hidden.
    if (skySnapshot || skyHidden) return;
    if (!mmd || !mmd.scene) return;
    var scene = mmd.scene;
    var skybox = mmd.skybox || null;
    skySnapshot = {
      hasClearColor: !!scene.clearColor,
      clearColor: cloneColor(scene.clearColor),
      hasSkybox: !!skybox,
      enabled: skybox ? readSkyboxEnabled(skybox) : true,
      hasMaterial: !!(skybox && 'material' in skybox),
      material: skybox ? skybox.material : undefined
    };
  }

  function makeColor(mmd, r, g, b, a) {
    var scene = mmd && mmd.scene;
    var existing = scene && scene.clearColor;
    if (typeof F === 'function') return new F(r, g, b, a);
    if (existing && typeof existing.constructor === 'function' && existing.constructor !== Object) {
      try { return new existing.constructor(r, g, b, a); } catch (e) {}
    }
    return { r: r, g: g, b: b, a: a };
  }

  function applyClearColor(scene, snapshotColor) {
    if (!scene || !snapshotColor) return;
    if (scene.clearColor && typeof scene.clearColor.copyFrom === 'function') {
      try {
        scene.clearColor.copyFrom(snapshotColor);
        return;
      } catch (e) {}
    }
    scene.clearColor = cloneColor(snapshotColor) || snapshotColor;
  }

  function restoreSkyboxState(mmd) {
    var snapshot = skySnapshot;
    var scene = mmd && mmd.scene;
    if (scene && snapshot) {
      if (snapshot.hasClearColor) applyClearColor(scene, snapshot.clearColor);
      var skybox = mmd.skybox || null;
      if (skybox && snapshot.hasSkybox) {
        if (snapshot.hasMaterial && 'material' in skybox) {
          skybox.material = snapshot.material;
        }
        if (typeof skybox.setEnabled === 'function') {
          skybox.setEnabled(snapshot.enabled);
        }
      }
    }
    if (skyHidden) {
      try { document.body.style.background = '#0a0c14'; } catch (e) {}
    }
    // Reset only after the restore attempt so the next cycle captures the new sky.
    skyHidden = false;
    skySnapshot = null;
  }

  function syncCanvasAlpha(mmd) {
    try {
      if (!mmd) mmd = window.__MMD;
      if (!mmd || !mmd.scene) return;
      var scene = mmd.scene;
      var skybox = mmd.skybox || null;
      if (isBackgroundActive()) {
        if (!skySnapshot) captureSkyboxState(mmd);
        scene.clearColor = makeColor(mmd, 0, 0, 0, 0);
        document.body.style.background = 'transparent';
        if (skybox && typeof skybox.setEnabled === 'function') {
          skybox.setEnabled(false);
        }
        skyHidden = true;
      } else if (skyHidden) {
        restoreSkyboxState(mmd);
      }
    } catch (e) {
      console.warn('[Plus] syncCanvasAlpha failed:', e);
    }
  }

  function activateBackground(mmd, mode) {
    captureSkyboxState(mmd);
    bgMode = mode;
    updateBg();
    syncCanvasAlpha(mmd);
  }

  function setBgMode(mode) {
    var mmd = window.__MMD;
    if (mode === 'image' || mode === 'video') {
      activateBackground(mmd, mode);
      return;
    }
    bgMode = 'none';
    updateBg();
    syncCanvasAlpha(mmd);
  }

  function setBgImage(dataUrl) {
    var mmd = window.__MMD;
    if (bgImg) { bgImg.src = dataUrl; }
    else {
      bgImg = document.createElement('img');
      bgImg.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
      bgImg.src = dataUrl;
      bgWrap.appendChild(bgImg);
    }
    if (bgVid) { bgVid.pause(); bgVid.style.display = 'none'; }
    if (bgImg) bgImg.style.display = 'block';
    activateBackground(mmd, 'image');
  }

  function setBgVideo(dataUrl) {
    var mmd = window.__MMD;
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
    activateBackground(mmd, 'video');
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
    var lines = lyricsText.split('\n').filter(function (l) { return l.trim(); });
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
