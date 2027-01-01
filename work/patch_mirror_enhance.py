# Patch index-plus.js to add Mirror/Reflection Enhancements
# Adds: setMirrorQuality, setGroundMirrorLevel, setSSRQuality, crazyMirror look preset

s = open('index-plus.js').read()

# ---- 1. Extend setGroundMirror API to accept quality params ----
# Original: setGroundMirror(t){mn(e,t,pn(e))}
# New: setGroundMirror(t,n){mn(e,t,pn(e),n)} - add quality param

old_mirror = 'setGroundMirror(t){mn(e,t,pn(e))}'
new_mirror = 'setGroundMirror(t,n){mn(e,t,pn(e),n)}'

assert s.count(old_mirror) == 1, f"Mirror API marker count: {s.count(old_mirror)}"
s = s.replace(old_mirror, new_mirror)

# ---- 2. Add new API methods before the replay array ----
new_api = ''',
setMirrorQuality(t){try{window.__MMDplusMirror&&window.__MMDplusMirror.setMirrorQuality(t)}catch(e){L.warn(`setMirrorQuality: `+e)}},
setGroundMirrorLevel(t){try{window.__MMDplusMirror&&window.__MMDplusMirror.setGroundMirrorLevel(t)}catch(e){L.warn(`setGroundMirrorLevel: `+e)}},
setSSRQuality(t){try{window.__MMDplusMirror&&window.__MMDplusMirror.setSSRQuality(t)}catch(e){L.warn(`setSSRQuality: `+e)}},
crazyMirror(){try{window.__MMDplusMirror&&window.__MMDplusMirror.crazyMirror()}catch(e){L.warn(`crazyMirror: `+e)}},
'''

# Insert before the marker we added in step 1 (the new mirror API)
marker = 'setGroundMirror(t,n){mn(e,t,pn(e),n)}'
assert s.count(marker) == 1
s = s.replace(marker, new_api + marker)

# ---- 3. Update replay list to include new methods ----
old_replay = '.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.fov.autoRotate'
new_replay = '.setBgOpacity.clearBg.setLyrics.setLyricsStyle.clearLyrics.setLyricsProgress.setLyricsMode.setMirrorQuality.setGroundMirrorLevel.setSSRQuality.crazyMirror.fov.autoRotate'

assert s.count(old_replay) == 1, f"Replay list count: {s.count(old_replay)}"
s = s.replace(old_replay, new_replay)

# ---- 4. Append mirror runtime ----
mirror_runtime = '''
/* ---- MMD Studio+ Mirror & Reflection Runtime ---- */
(function () {
  'use strict';

  var mirrorTex = null;
  var ssrEnabled = false;
  var currentSSRQuality = 'mid';

  function setMirrorQuality(quality) {
    try {
      var mmd = window.__MMD;
      if (!mmd || !mmd.scene) return;
      
      if (!mmd.mirrorTexture) {
        console.log('[Mirror] Mirror not active, cannot change quality');
        return;
      }
      
      mirrorTex = mmd.mirrorTexture;
      var res = quality === 'low' ? 256 : quality === 'high' ? 1024 : 512;
      var blur = quality === 'low' ? 8 : quality === 'high' ? 32 : 16;
      
      // Recreate mirror texture at new resolution
      if (mirrorTex && mirrorTex.renderList && mirrorTex.renderList.length > 0) {
        var oldRenderList = mirrorTex.renderList.slice();
        mirrorTex.dispose();
        
        var newTex = new BABYLON.MirrorTexture('groundMirror', {width: res, height: res}, mmd.scene, true);
        newTex.mirrorPlane = new BABYLON.Plane(0, -1, 0, 0);
        newTex.adaptiveBlurKernel = blur;
        newTex.level = mirrorTex.level || 0.85;
        newTex.renderList = oldRenderList;
        
        mmd.mirrorTexture = newTex;
        
        // Update material reference
        var ground = mmd.scene.getMeshByName('ground');
        if (ground && ground.material) {
          ground.material.reflectionTexture = newTex;
        }
        
        console.log('[Mirror] Quality set to ' + quality + ' (' + res + 'px, blur=' + blur + ')');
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
      
      // Also update material if it exists
      var ground = mmd.scene.getMeshByName('ground');
      if (ground && ground.material && ground.material.reflectionTexture) {
        ground.material.reflectionTexture.level = clamped;
      }
      
      console.log('[Mirror] Ground mirror level set to ' + clamped.toFixed(2));
    } catch (e) {
      console.warn('[Mirror] setGroundMirrorLevel failed:', e);
    }
  }

  function setSSRQuality(quality) {
    try {
      var api = window.MMDAPI;
      if (!api) return;
      
      // Use existing SSR API with quality parameter
      api.setSSR(true, quality);
      currentSSRQuality = quality;
      
      console.log('[Mirror] SSR quality set to ' + quality);
    } catch (e) {
      console.warn('[Mirror] setSSRQuality failed:', e);
    }
  }

  function crazyMirror() {
    try {
      var api = window.MMDAPI;
      if (!api) return;
      
      console.log('[Mirror] Activating CRAZY MIRROR look...');
      
      // Enable SSR with high quality
      api.setSSR(true, 'high');
      ssrEnabled = true;
      currentSSRQuality = 'high';
      
      // Enable ground mirror at high quality
      api.setGroundMirror(true);
      
      // Wait a bit then set high resolution mirror
      setTimeout(function() {
        setMirrorQuality('high');
        api.setGroundMirrorLevel(0.95);
      }, 100);
      
      // Boost bloom for dramatic reflections
      api.bloom(true, 0.5);
      
      // Add rim light for edge highlights
      api.setRimLight(true, 1.8, '#4488ff');
      
      // Set cinematic tone mapping
      api.setToneMappingStyle('film');
      
      // Add some color grading for drama
      api.setColorGrading('shadows', -20, 15, 0);
      api.setColorGrading('highlights', 15, -5, 0);
      
      // Add vignette
      api.setVignette(true, 0.5);
      
      // Add chromatic aberration for that extra flair
      api.setChromaticAberration(true, 12);
      
      console.log('[Mirror] CRAZY MIRROR look activated! SSR + Mirror + Bloom + Rim Light + Film Tone + Color Grading');
    } catch (e) {
      console.warn('[Mirror] crazyMirror failed:', e);
    }
  }

  window.__MMDplusMirror = {
    setMirrorQuality: setMirrorQuality,
    setGroundMirrorLevel: setGroundMirrorLevel,
    setSSRQuality: setSSRQuality,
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
'''

s = s + mirror_runtime

open('index-plus.js', 'w').write(s)
print(f'index-plus.js mirror-enhanced: {len(s)} chars')