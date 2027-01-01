import re

WORK='/data/user/0/ai.antigem/files/home/projects/MMDStudio-Plus/work'

def read(name): return open(f'{WORK}/{name}').read()
def write(name, content): open(f'{WORK}/{name}','w').write(content)

# ============================================================
# 1. Expand FACIAL & EXPRESSIONS section in plus_ui.js
# ============================================================
pui = read('plus_ui.js')

old_facial = """    /* --- Facial / Lip-sync --- */
    body.appendChild(sec('FACIAL & EXPRESSIONS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-expr">' +
        btns([['neutral','Neutral'],['smile','Smile'],['eyesClosed','Eyes Closed'],
              ['angry','Angry'],['surprised','Surprised']], 'ppu-expr', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Blink</div><div class="ppu-g" id="ppu-blink">' +
        btns([['1','On'],['0','Off']], 'ppu-blink', null).innerHTML +
        '<input id="ppu-blink-rate" class="ppu-slider" type="range" min="0" max="60" step="1" value="12">' +
        '<span class="ppu-val" id="ppu-blink-rate-v">12/min</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Audio-reactive</div><div class="ppu-g" id="ppu-audiorx">' +
        btns([['1','On'],['0','Off']], 'ppu-audiorx', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Expressions call the app morph preset. Blink auto-animates eye-close morphs if present. Audio-reactive uses setBeatSync.</div>'
    ));"""

new_facial = """    /* --- Facial / Lip-sync --- */
    body.appendChild(sec('FACIAL & EXPRESSIONS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-expr">' +
        btns([['neutral','Neutral'],['smile','Smile'],['eyesClosed','Eyes Closed'],
              ['angry','Angry'],['surprised','Surprised']], 'ppu-expr', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Expression intensity</div><div class="ppu-g">' +
        '<input id="ppu-expr-int" class="ppu-slider" type="range" min="0.1" max="1.5" step="0.05" value="1">' +
        '<span class="ppu-val" id="ppu-expr-int-v">1.00</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Morph weight</div><div class="ppu-g" id="ppu-morph-list">' +
        '<div class="ppu-hint">Loading morphs...</div>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Blink</div><div class="ppu-g" id="ppu-blink">' +
        btns([['1','On'],['0','Off']], 'ppu-blink', null).innerHTML +
        '<input id="ppu-blink-rate" class="ppu-slider" type="range" min="0" max="60" step="1" value="12">' +
        '<span class="ppu-val" id="ppu-blink-rate-v">12/min</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Audio-reactive</div><div class="ppu-g" id="ppu-audiorx">' +
        btns([['1','On'],['0','Off']], 'ppu-audiorx', null).innerHTML +
        '<input id="ppu-beat-str" class="ppu-slider" type="range" min="0" max="2" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-beat-str-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Emotion presets</div><div class="ppu-g" id="ppu-emotion">' +
        btns([['emo-cheerful','Cheerful'],['emo-shy','Shy'],['emo-angry','Angry'],\n              ['emo-love','Love'],['emo-calm','Calm'],['emo-energy','Energy']], 'ppu-emotion', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Intensity applies to expression presets. Morph weight sliders populate after loading morphNames from the model.</div>'
    ));"""

assert pui.count(old_facial) == 1, 'facial section not found'
pui = pui.replace(old_facial, new_facial)
print('Facial section expanded')

# ============================================================
# 2. Expand SHADERFX section with global strength slider
# ============================================================
old_sfx = """    /* --- ShaderFX (MME-style post chain) --- */
    body.appendChild(sec('MME POST (SHADERFX)',
      '<div class="ppu-hint">MME-style GLSL post chain. Tap a chip to toggle; the FX panel has detailed sliders.</div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-sfx">' +"""

new_sfx = """    /* --- ShaderFX (MME-style post chain) --- */
    body.appendChild(sec('MME POST (SHADERFX)',
      '<div class="ppu-row"><div class="ppu-lbl">Global strength</div><div class="ppu-g">' +
        '<input id="ppu-sfx-str" class="ppu-slider" type="range" min="0" max="2" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-sfx-str-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-sfx">' +"""

assert pui.count(old_sfx) == 1, 'sfx section not found'
pui = pui.replace(old_sfx, new_sfx)
print('SFX section expanded with global strength slider')

# ============================================================
# 3. Wiring
# ============================================================
old_wire = """    /* ---- Facial / Lip-sync wiring ---- */
    var EXPR = { on: 'neutral' };
    wireGrid('ppu-expr', function (v) {
      EXPR.on = v; run('expressionPreset', v);
    });
    var BLINK = { on: false, rate: 12, next: 0, morphs: [] };
    wireGrid('ppu-blink', function (v) { BLINK.on = v === '1'; });
    slide('ppu-blink-rate', 'ppu-blink-rate-v', 0, function (n) {
      BLINK.rate = Math.max(0, n);
      g('ppu-blink-rate-v').textContent = n + '/min';
    });
    function blinkTick() {
      if (!BLINK.on || BLINK.rate <= 0) return;
      var now = Date.now();
      if (now < BLINK.next) return;
      BLINK.next = now + Math.max(150, Math.round(60000 / Math.max(1, BLINK.rate)) * (0.7 + Math.random() * 0.9));
      if (!BLINK.morphs.length) {
        try { BLINK.morphs = JSON.parse(run('morphNames')); } catch (e) {}
      }
      var eyes = BLINK.morphs.filter(function (m) { return /閉|瞑|close|blink|eyes/i.test(m); });
      if (!eyes.length) eyes = BLINK.morphs.filter(function (m) { return /eye/i.test(m); });
      if (eyes.length) {
        run('morph', eyes[0], 0.95);
        setTimeout(function () { run('morph', eyes[0], 0); }, 80);
      }
    }
    wireGrid('ppu-audiorx', function (v) { run('setBeatSync', v === '1'); });"""

new_wire = """    /* ---- Facial / Lip-sync wiring ---- */
    var EXPR = { on: 'neutral', intensity: 1 };
    wireGrid('ppu-expr', function (v) {
      EXPR.on = v;
      if (v !== 'neutral') { run('expressionPreset', v); run('morph', v, EXPR.intensity); }
      else { run('resetMorphs'); run('expressionPreset', 'neutral'); }
    });
    slide('ppu-expr-int', 'ppu-expr-int-v', 2, function (n) {
      EXPR.intensity = n;
      g('ppu-expr-int-v').textContent = n.toFixed(2);
      if (EXPR.on !== 'neutral') { run('morph', EXPR.on, n); }
    });
    var BLINK = { on: false, rate: 12, next: 0, morphs: [] };
    wireGrid('ppu-blink', function (v) { BLINK.on = v === '1'; });
    slide('ppu-blink-rate', 'ppu-blink-rate-v', 0, function (n) {
      BLINK.rate = Math.max(0, n);
      g('ppu-blink-rate-v').textContent = n + '/min';
    });
    function blinkTick() {
      if (!BLINK.on || BLINK.rate <= 0) return;
      var now = Date.now();
      if (now < BLINK.next) return;
      BLINK.next = now + Math.max(150, Math.round(60000 / Math.max(1, BLINK.rate)) * (0.7 + Math.random() * 0.9));
      if (!BLINK.morphs.length) {
        try { BLINK.morphs = JSON.parse(run('morphNames')); } catch (e) {}
      }
      var eyes = BLINK.morphs.filter(function (m) { return /閉|瞑|close|blink|eyes/i.test(m); });
      if (!eyes.length) eyes = BLINK.morphs.filter(function (m) { return /eye/i.test(m); });
      if (eyes.length) {
        run('morph', eyes[0], 0.95);
        setTimeout(function () { run('morph', eyes[0], 0); }, 80);
      }
    }
    // Build dynamic morph weight sliders
    var MORPH_CACHE = [];
    function buildMorphList() {
      run('morphNames'); // deferred via callback below handled in shaderfx/refresh
      if (MORPH_CACHE.length) return renderMorphList();
      // try immediately
      var names = run('morphNames');
      if (names && typeof names === 'string') {
        try { MORPH_CACHE = JSON.parse(names); renderMorphList(); } catch(e) {}
      }
    }
    function renderMorphList() {
      var container = g('ppu-morph-list');
      if (!container) return;
      var html = '';
      if (!MORPH_CACHE.length) { html = '<div class="ppu-hint">No morphs found (load a model)</div>'; }
      else {
        MORPH_CACHE.forEach(function(name, i) {
          html += '<div class="ppu-row"><div class="ppu-lbl" style="width:auto;max-width:120px">' +
            escapeHtml(name) + '</div>' +
            '<div class="ppu-g"><input id="ppu-morph-' + i + '" class="ppu-slider" type="range" min="0" max="1" step="0.01" value="0">' +
            '<span class="ppu-val" id="ppu-morph-v-' + i + '">0.00</span></div></div>';
        });
      }
      container.innerHTML = html;
      MORPH_CACHE.forEach(function(name, i) {
        var inp = g('ppu-morph-' + i);
        var lab = g('ppu-morph-v-' + i);
        if (!inp || !lab) return;
        inp.addEventListener('input', function () {
          var v = Number(inp.value);
          lab.textContent = v.toFixed(2);
          run('morph', name, v);
        });
      });
    }
    function escapeHtml(s) { return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
    wireGrid('ppu-audiorx', function (v) {
      run('setBeatSync', v === '1');
    });
    slide('ppu-beat-str', 'ppu-beat-str-v', 1, function (n) {
      run('setBeatStrength', n);
      g('ppu-beat-str-v').textContent = n.toFixed(1);
    });
    // Emotion presets
    wireGrid('ppu-emotion', function (v) {
      switch (v) {
        case 'emo-cheerful': run('expressionPreset','smile'); run('morph','smile',1); run('setToneMappingStyle','neutral'); run('applyFilterPreset','vivid'); break;
        case 'emo-shy': run('expressionPreset','eyesClosed'); run('morph','eyesClosed',0.8); run('applyFilterPreset','soft'); break;
        case 'emo-angry': run('expressionPreset','angry'); run('morph','angry',1); run('applyFilterPreset','cinema'); break;
        case 'emo-love': run('expressionPreset','smile'); run('morph','smile',0.7); run('applyFilterPreset','pastel'); break;
        case 'emo-calm': run('expressionPreset','neutral'); run('resetMorphs'); run('applyFilterPreset','neutral'); break;
        case 'emo-energy': run('expressionPreset','surprised'); run('morph','surprised',1); run('applyFilterPreset','cinema'); break;
      }
    });

    // Global ShaderFX strength
    slide('ppu-sfx-str', 'ppu-sfx-str-v', 1, function (n) {
      safe(function () {
        if (!window.ShaderFX) return;
        window.ShaderFX.list().forEach(function (x) {
          if (x.enabled) { window.ShaderFX.setParam(x.id, 'strength', n); }
        });
      });
    });

    // Rebuild morph list when sheet opens (so morphNames is available)
    g('ppu-pill').addEventListener('click', function () {
      setTimeout(buildMorphList, 300);
    });"""

assert pui.count(old_wire) == 1, 'facial wiring not found'
pui = pui.replace(old_wire, new_wire)
print('Facial wiring expanded')

write('plus_ui.js', pui)
print('plus_ui.js patched')

# ============================================================
# 4. Patch index-plus.js bundle
# ============================================================
bundle = read('index-plus.js')

# Add setBeatStrength alias to MMDAPI if not present (it already exists)
# Inject SetBeatStrength call chain registration

# Find the replay array marker
replay_marker = '''`msaa.fxaa.dpr.bloom.exposure.concentration.toneMapping.fog.wireframe.ground.sky.light.groundShadow.setGroundSize.setHandRibbon.setHandSparks.setFireworks.setCandleFlames.setStageLights.setHandThreads.setHandBlossoms.setLaserEyes.setAuraRing.setSummoningCircle.setHolyLight.setStageBrightness.clothEnable.clothAnchor.clothSet.clothBodyEnable.clothBodySet.speed.volume.loop.physics.ik.setIKVisual.setMotionFade.setMotionMirror.setMotionReverse.setBeatStrength.applyFilterPreset.applyLightPreset.setBodyUvDecalAssetOn.setBodyUvDecalAllAlpha.setDecalSlotTexture.setClothesVisible.setMatCategoryHidden.setMaterialVisible.setDecalSlotVisible.setBlushSweatOn.setBlushSweatParam.setBgImage.setBgVideo.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.fov.autoRotate.panLimit.setGroundMirror.setSSR.setGroundReflection.setMotionBlur.setDOF.setLUT.setSaturation.setHueShift.setVignette.setChromaticAberration.setSharpen.setGrain.setSSAO.setShadowQuality.setBloomFine.setToneMappingStyle.setVolumetricLight.setEnvironmentMap.setDepthOfField.setLensFlare.setFXAA.setConvolution.setLookPreset.setWhiteBalance.setColorGrading.setColorLUT.setColorSplit.setAgX.setCDL.setCascadedShadows.setDissolve.setSpotGobo.setHeadFollow.setStylizedPreset.setSceneBackground.setSpotlightFollow.setAmbientParticles.setParticleDensity.setMonoFilter.setInvertFilter.setRetroFilter.setLetterbox.setFpsCap.setWatermark`.split(`.`),'''

new_replay = '''`msaa.fxaa.dpr.bloom.exposure.concentration.toneMapping.fog.wireframe.ground.sky.light.groundShadow.setGroundSize.setHandRibbon.setHandSparks.setFireworks.setCandleFlames.setStageLights.setHandThreads.setHandBlossoms.setLaserEyes.setAuraRing.setSummoningCircle.setHolyLight.setStageBrightness.clothEnable.clothAnchor.clothSet.clothBodyEnable.clothBodySet.speed.volume.loop.physics.ik.setIKVisual.setMotionFade.setMotionMirror.setMotionReverse.setBeatStrength.applyFilterPreset.applyLightPreset.setBodyUvDecalAssetOn.setBodyUvDecalAllAlpha.setDecalSlotTexture.setClothesVisible.setMatCategoryHidden.setMaterialVisible.setDecalSlotVisible.setBlushSweatOn.setBlushSweatParam.setBgImage.setBgVideo.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.setMorphWeight.morphNames.setExpressionIntensity.fov.autoRotate.panLimit.setGroundMirror.setSSR.setGroundReflection.setMotionBlur.setDOF.setLUT.setSaturation.setHueShift.setVignette.setChromaticAberration.setSharpen.setGrain.setSSAO.setShadowQuality.setBloomFine.setToneMappingStyle.setVolumetricLight.setEnvironmentMap.setDepthOfField.setLensFlare.setFXAA.setConvolution.setLookPreset.setWhiteBalance.setColorGrading.setColorLUT.setColorSplit.setAgX.setCDL.setCascadedShadows.setDissolve.setSpotGobo.setHeadFollow.setStylizedPreset.setSceneBackground.setSpotlightFollow.setAmbientParticles.setParticleDensity.setMonoFilter.setInvertFilter.setRetroFilter.setLetterbox.setFpsCap.setWatermark`.split(`.`),'''

if bundle.count(replay_marker) == 1:
    bundle = bundle.replace(replay_marker, new_replay)
    print('Replay array updated')
else:
    print('Replay array marker not found (may already be patched)')

# Append runtime for morph intensity / expression intensity helpers
runtime_code = '''
/* ---- MMD Studio+ Expression & Morph Intensity Runtime ---- */
(function () {
  'use strict';
  // Helper: apply expression preset with intensity
  window.__MMDplusExpr = {
    setExpressionIntensity: function(name, intensity) {
      try { window.MMDAPI.morph(name, Math.max(0, Math.min(1.5, intensity))); } catch(e) {}
    },
    setMorphWeightDirect: function(name, weight) {
      try { window.MMDAPI.morph(name, Math.max(0, Math.min(1, weight))); } catch(e) {}
    },
    getMorphNames: function() {
      try { return JSON.parse(window.MMDAPI.morphNames()); } catch(e) { return []; }
    },
    setBeatStrengthDirect: function(v) {
      try { window.MMDAPI.setBeatStrength(v); } catch(e) {}
    }
  };
})();
'''

bundle = bundle + runtime_code
write('index-plus.js', bundle)
print('index-plus.js patched with intensity runtime')
