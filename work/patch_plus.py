# Patch p11 index bundle -> "Plus" bundle:
#  1. expose window.__MMD = {state:e, api:i, resolvePath:Qg, kit:e, scene:e.scene, ...}
#  2. replace the FPS/Quality UI installer with the new Unified Control Panel
#  3. add perf additions (frame skip / render-on-demand already in p11)
import re, sys

src = open('index-p11.js').read()
s = src

# ---- 1. __MMD hook ---------------------------------------------------------
old = 'window.MMDAPI=i,window.__mmdReady=!0'
new = ('window.MMDAPI=i,window.__MMD={state:e,api:i,resolvePath:Qg,kit:e,scene:e.scene,pipeline:e.pipeline,shadows:e.shadows,engine:e.engine,camera:e.camera,dirLight:e.dirLight,hemiLight:e.hemiLight,skybox:e.skybox,skyMat:e.skyMat,models:G},window.__mmdReady=!0')
assert s.count(old) == 1, s.count(old)
s = s.replace(old, new)

# ---- 2. call site ----------------------------------------------------------
call = 'function(){try{__installFpsUi()}catch(e){L.warn(`FPS UI init failed: `+e)}}()'
assert s.count(call) == 1, s.count(call)
s = s.replace(call, 'function(){try{__installPlusUi()}catch(e){L.warn(`Plus UI init failed: `+e)}}()')

# ---- 3. append new UI module + helper defs, prepended as new functions ----
ui = open('plus_ui.js').read()

# Insert the new module right before `function __installFpsUi(){`
anchor = 'function __installFpsUi(){'
assert s.count(anchor) == 1, s.count(anchor)
s = s.replace(anchor, ui + '\n' + anchor)

open('index-plus.js','w').write(s)
print('index-plus.js', len(s), 'chars')
