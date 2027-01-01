import re

WORK='/data/user/0/ai.antigem/files/home/projects/MMDStudio-Plus/work'

def read(name): return open(f'{WORK}/{name}').read()
def write(name, content): open(f'{WORK}/{name}','w').write(content)

# ============================================================
# 1. Add new API functions to index-p11.js (bundle injection point)
# ============================================================
bundle = read('index-p11.js')

# Find the spot where we can inject new API functions - right before the big `a=` array at the end
# Look for the pattern before the replay/state section
marker = '''},a=`msaa.fxaa.dpr.bloom.exposure.contrast.toneMapping.fog.wireframe.ground.sky.light.groundShadow.setGroundSize.setHandRibbon.setHandSparks.setFireworks.setCandleFlames.setStageLights.setHandThreads.setHandBlossoms.setLaserEyes.setAuraRing.setSummoningCircle.setHolyLight.setStageBrightness.clothEnable.clothAnchor.clothSet.clothBodyEnable.clothBodySet.speed.volume.loop.physics.ik.setIKVisual.setMotionFade.setMotionMirror.setMotionReverse.setBeatStrength.applyFilterPreset.applyLightPreset.setBodyUvDecalAssetOn.setBodyUvDecalAllAlpha.setDecalSlotTexture.setClothesVisible.setMatCategoryHidden.setMaterialVisible.setDecalSlotVisible.setBlushSweatOn.setBlushSweatParam.fov.autoRotate.panLimit.setGroundMirror.setSSR.setGroundReflection.setMotionBlur.setDOF.setLUT.setSaturation.setHueShift.setVignette.setChromaticAberration.setSharpen.setGrain.setSSAO.setShadowQuality.setBloomFine.setToneMappingStyle.setVolumetricLight.setEnvironmentMap.setDepthOfField.setLensFlare.setFXAA.setConvolution.setLookPreset.setWhiteBalance.setColorGrading.setColorLUT.setColorSplit.setAgX.setCDL.setCascadedShadows.setDissolve.setSpotGobo.setHeadFollow.setStylizedPreset.setSceneBackground.setSpotlightFollow.setAmbientParticles.setParticleDensity.setMonoFilter.setInvertFilter.setRetroFilter.setLetterbox.setFpsCap.setWatermark`.split(`.`),'''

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

bundle = bundle.replace(marker, new_api + marker)

# Also add the new API names to the replay list `a`
old_replay = '''`msaa.fxaa.dpr.bloom.exposure.contrast.toneMapping.fog.wireframe.ground.sky.light.groundShadow.setGroundSize.setHandRibbon.setHandSparks.setFireworks.setCandleFlames.setStageLights.setHandThreads.setHandBlossoms.setLaserEyes.setAuraRing.setSummoningCircle.setHolyLight.setStageBrightness.clothEnable.clothAnchor.clothSet.clothBodyEnable.clothBodySet.speed.volume.loop.physics.ik.setIKVisual.setMotionFade.setMotionMirror.setMotionReverse.setBeatStrength.applyFilterPreset.applyLightPreset.setBodyUvDecalAssetOn.setBodyUvDecalAllAlpha.setDecalSlotTexture.setClothesVisible.setMatCategoryHidden.setMaterialVisible.setDecalSlotVisible.setBlushSweatOn.setBlushSweatParam.fov.autoRotate.panLimit.setGroundMirror.setSSR.setGroundReflection.setMotionBlur.setDOF.setLUT.setSaturation.setHueShift.setVignette.setChromaticAberration.setSharpen.setGrain.setSSAO.setShadowQuality.setBloomFine.setToneMappingStyle.setVolumetricLight.setEnvironmentMap.setDepthOfField.setLensFlare.setFXAA.setConvolution.setLookPreset.setWhiteBalance.setColorGrading.setColorLUT.setColorSplit.setAgX.setCDL.setCascadedShadows.setDissolve.setSpotGobo.setHeadFollow.setStylizedPreset.setSceneBackground.setSpotlightFollow.setAmbientParticles.setParticleDensity.setMonoFilter.setInvertFilter.setRetroFilter.setLetterbox.setFpsCap.setWatermark`.split(`.`),'''

new_replay = '''`msaa.fxaa.dpr.bloom.exposure.contrast.toneMapping.fog.wireframe.ground.sky.light.groundShadow.setGroundSize.setHandRibbon.setHandSparks.setFireworks.setCandleFlames.setStageLights.setHandThreads.setHandBlossoms.setLaserEyes.setAuraRing.setSummoningCircle.setHolyLight.setStageBrightness.clothEnable.clothAnchor.clothSet.clothBodyEnable.clothBodySet.speed.volume.loop.physics.ik.setIKVisual.setMotionFade.setMotionMirror.setMotionReverse.setBeatStrength.applyFilterPreset.applyLightPreset.setBodyUvDecalAssetOn.setBodyUvDecalAllAlpha.setDecalSlotTexture.setClothesVisible.setMatCategoryHidden.setMaterialVisible.setDecalSlotVisible.setBlushSweatOn.setBlushSweatParam.setBgImage.setBgVideo.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.fov.autoRotate.panLimit.setGroundMirror.setSSR.setGroundReflection.setMotionBlur.setDOF.setLUT.setSaturation.setHueShift.setVignette.setChromaticAberration.setSharpen.setGrain.setSSAO.setShadowQuality.setBloomFine.setToneMappingStyle.setVolumetricLight.setEnvironmentMap.setDepthOfField.setLensFlare.setFXAA.setConvolution.setLookPreset.setWhiteBalance.setColorGrading.setColorLUT.setColorSplit.setAgX.setCDL.setCascadedShadows.setDissolve.setSpotGobo.setHeadFollow.setStylizedPreset.setSceneBackground.setSpotlightFollow.setAmbientParticles.setParticleDensity.setMonoFilter.setInvertFilter.setRetroFilter.setLetterbox.setFpsCap.setWatermark`.split(`.`),'''

bundle = bundle.replace(old_replay, new_replay)

write('index-plus.js', bundle)
print('Patched index-plus.js with new API functions')

# ============================================================
# 2. Add Background/Lyrics section to plus_ui.js
# ============================================================
pui = read('plus_ui.js')

# Find the EXPORT & RECORDING section and add BACKGROUND & LYRICS after it
anchor = '''    /* --- Export & Recording --- */'''

bg_section = '''    /* --- Background & Lyrics --- */
    body.appendChild(sec('BACKGROUND & LYRICS',
      '<div class="ppu-row"><div class="ppu-lbl">Background</div><div class="ppu-g" id="ppu-bg">' +
        btns([['none','None'],['image','Image'],['video','Video']], 'ppu-bg', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">BG Opacity</div><div class="ppu-g">' +
        '<input id="ppu-bg-op" class="ppu-slider" type="range" min="0" max="100" step="1" value="100">' +
        '<span class="ppu-val" id="ppu-bg-op-v">100</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-bg-pick">Pick Image</button>' +
        '<button type="button" class="ppu-btn" id="ppu-bg-vid-pick">Pick Video</button>' +
        '<button type="button" class="ppu-btn" id="ppu-bg-clear">Clear BG</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Lyrics</div><div class="ppu-g">' +
        '<input id="ppu-lyrics" class="ppu-slider" type="range" min="0" max="100" step="1" value="0">' +
        '<span class="ppu-val" id="ppu-lyrics-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-set">Set Lyrics</button>' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-clear">Clear Lyrics</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Style</div><div class="ppu-g" id="ppu-lyrics-style">' +
        btns([['karaoke','Karaoke'],['scroll','Scroll'],['static','Static']], 'ppu-lyrics-style', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Pick 4K image or video for background. Lyrics overlay supports karaoke (highlighted lines), scrolling, or static. Use progress slider for karaoke sync.</div>'
    ));

'''

pui = pui.replace(anchor, bg_section + anchor)

write('plus_ui.js', pui)
print('Added BACKGROUND & LYRICS section to plus_ui.js')

# ============================================================
# 3. Add wiring for Background/Lyrics in plus_ui.js wire() function
# ============================================================
# Find the Export & Recording wiring anchor
anchor2 = '''    /* ---- Camera Path wiring ---- */'''

bg_wire = '''    /* ---- Background & Lyrics wiring ---- */
    // Background
    wireGrid('ppu-bg', function (v) { run('setBgMode', v); });
    slide('ppu-bg-op', 'ppu-bg-op-v', 0, function (n) { run('setBgOpacity', n / 100); });
    g('ppu-bg-pick').addEventListener('click', function () { pickFile('image/*', function (data) { run('setBgImage', data); }); });
    g('ppu-bg-vid-pick').addEventListener('click', function () { pickFile('video/*', function (data) { run('setBgVideo', data); }); });
    g('ppu-bg-clear').addEventListener('click', function () { run('clearBg'); });

    // Lyrics
    slide('ppu-lyrics', 'ppu-lyrics-v', 0, function (n) { run('setLyricsProgress', n / 100); });
    g('ppu-lyrics-set').addEventListener('click', function () { setLyricsPrompt(); });
    g('ppu-lyrics-clear').addEventListener('click', function () { run('clearLyrics'); });
    wireGrid('ppu-lyrics-style', function (v) { run('setLyricsMode', v); });

    function pickFile(accept, callback) {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = accept;
      input.onchange = function (e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (evt) { callback(evt.target.result); };
        reader.readAsDataURL(file);
      };
      input.click();
    }
    function setLyricsPrompt() {
      var text = prompt('Enter lyrics (one line per line):');
      if (text) run('setLyrics', text);
    }
'''

pui = pui.replace(anchor2, bg_wire + anchor2)

write('plus_ui.js', pui)
print('Added wiring for Background & Lyrics to plus_ui.js')

# ============================================================
# 4. Add the background/lyrics runtime module to index-plus.js
# ============================================================
# We need to inject the runtime code that creates the overlay DOM and handles the API calls
# Find the __MMD hook injection point and add our module there

# The runtime code to inject at the bottom of index-plus.js
runtime_code = '''
/* ---- MMD Studio+ Background & Lyrics Runtime ---- */
(function () {
  'use strict';

  // Create overlay containers
  var bgWrap = document.createElement('div');
  bgWrap.id = 'mmd-bg-wrap';
  bgWrap.style.cssText = 'position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;';
  document.body.appendChild(bgWrap);

  var lyricsWrap = document.createElement('div');
  lyricsWrap.id = 'mmd-lyrics-wrap';
  lyricsWrap.style.cssText = 'position:fixed;inset:0;z-index:2147483001;pointer-events:none;display:flex;align-items:center;justify-content:center;flex-direction:column;';
  document.body.appendChild(lyricsWrap);

  var bgImg = null, bgVid = null, bgMode = 'none', bgOpacity = 1;
  var lyricsText = '', lyricsMode = 'karaoke', lyricsProgress = 0;

  function setBgMode(mode) {
    bgMode = mode;
    updateBg();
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
    if (bgVid) bgVid.style.display = 'block';
    updateBg();
  }

  function setBgOpacity(v) {
    bgOpacity = Math.max(0, Math.min(1, v));
    updateBg();
  }

  function clearBg() {
    bgMode = 'none';
    if (bgImg) { bgImg.style.display = 'none'; }
    if (bgVid) { bgVid.pause(); bgVid.style.display = 'none'; }
  }

  function updateBg() {
    if (!bgWrap) return;
    if (bgMode === 'none') {
      bgWrap.style.display = 'none';
    } else {
      bgWrap.style.display = 'block';
      bgWrap.style.opacity = bgOpacity;
    }
  }

  function setLyrics(text) {
    lyricsText = text || '';
    renderLyrics();
  }

  function setLyricsMode(mode) {
    lyricsMode = mode;
    renderLyrics();
  }

  function setLyricsProgress(v) {
    lyricsProgress = Math.max(0, Math.min(1, v));
    renderLyrics();
  }

  function clearLyrics() {
    lyricsText = '';
    renderLyrics();
  }

  function renderLyrics() {
    if (!lyricsWrap) return;
    if (!lyricsText) {
      lyricsWrap.innerHTML = '';
      return;
    }
    var lines = lyricsText.split('\\n').filter(function(l){return l.trim();});
    if (!lines.length) { lyricsWrap.innerHTML = ''; return; }

    var html = '';
    var highlightIdx = Math.floor(lyricsProgress * (lines.length - 1));
    lines.forEach(function(line, i) {
      var cls = 'mmd-lyric-line';
      if (lyricsMode === 'karaoke' && i === highlightIdx) cls += ' mmd-lyric-active';
      if (lyricsMode === 'scroll') cls += ' mmd-lyric-scroll';
      html += '<div class="' + cls + '" style="opacity:' + (lyricsMode==='karaoke'&&i!==highlightIdx?'0.4':'1') + '">' + escapeHtml(line) + '</div>';
    });
    lyricsWrap.innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
    });
  }

  // Expose API
  window.__MMDplus = {
    setBgMode: setBgMode,
    setBgImage: setBgImage,
    setBgVideo: setBgVideo,
    setBgOpacity: setBgOpacity,
    clearBg: clearBg,
    setLyrics: setLyrics,
    setLyricsMode: setLyricsMode,
    setLyricsProgress: setLyricsProgress,
    clearLyrics: clearLyrics,
  };

  // Inject CSS for lyrics
  var style = document.createElement('style');
  style.textContent = [
    '#mmd-lyric-line{font:700 28px/1.4 system-ui,sans-serif;color:#fff;text-shadow:0 2px 8px #000,0 0 4px #4a90d9;white-space:nowrap;text-align:center;padding:4px 16px;border-radius:8px;background:rgba(0,0,0,0.3);margin:4px;transition:all 0.2s;}',
    '#mmd-lyric-active{color:#ffd166;text-shadow:0 2px 12px #ffd166,0 0 8px #ff8c00;transform:scale(1.05);background:rgba(255,209,102,0.2);}',
    '#mmd-lyric-scroll{animation:mmd-lyric-scroll 20s linear infinite;}',
    '@keyframes mmd-lyric-scroll{0%{transform:translateY(100vh);}100%{transform:translateY(-100vh);}}',
  ].join('');
  document.head.appendChild(style);

})();
'''

# Inject the runtime code before the closing of index-plus.js
# Find a good injection point - right before the last `})();` or at end
# We'll insert before the final `})();` that closes the boot IIFE
# Actually easier: append to the end of the file
with open(f'{WORK}/index-plus.js', 'a') as f:
    f.write('\n' + runtime_code)

print('Appended Background & Lyrics runtime to index-plus.js')