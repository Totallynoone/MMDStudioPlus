import io

p = 'plus_ui.js'
s = open(p).read()
L = s.split('\n')

# ---------------- 1) HTML sections inserted before the RAM block ----------------
anchor = "    /* --- RAM --- */"
assert s.count(anchor) == 1, s.count(anchor)

html = r"""
    /* --- Character / body FX --- */
    body.appendChild(sec('CHARACTER FX',
      '<div class="ppu-row"><div class="ppu-lbl">Skin glow</div><div class="ppu-g" id="ppu-skg">' +
        btns([['1','On'],['0','Off']], 'ppu-skg', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skin wet</div><div class="ppu-g">' +
        '<input id="ppu-skw" class="ppu-slider" type="range" min="0" max="100" step="5" value="0">' +
        '<span class="ppu-val" id="ppu-skw-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skin sweat</div><div class="ppu-g">' +
        '<input id="ppu-sks" class="ppu-slider" type="range" min="0" max="100" step="5" value="0">' +
        '<span class="ppu-val" id="ppu-sks-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skin SSS</div><div class="ppu-g">' +
        '<input id="ppu-sss" class="ppu-slider" type="range" min="0" max="100" step="5" value="0">' +
        '<span class="ppu-val" id="ppu-sss-v">0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Rim light</div><div class="ppu-g" id="ppu-rim">' +
        btns([['1','On'],['0','Off']], 'ppu-rim', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Rim intensity</div><div class="ppu-g">' +
        '<input id="ppu-rimi" class="ppu-slider" type="range" min="0" max="3" step="0.1" value="0.9">' +
        '<span class="ppu-val" id="ppu-rimi-v">0.9</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Eye highlight</div><div class="ppu-g" id="ppu-eye">' +
        btns([['1','On'],['0','Off']], 'ppu-eye', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Hair anisotropy</div><div class="ppu-g" id="ppu-hair">' +
        btns([['1','On'],['0','Off']], 'ppu-hair', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Dissolve</div><div class="ppu-g" id="ppu-dis">' +
        btns([['1','On'],['0','Off']], 'ppu-dis', null).innerHTML +
        '<input id="ppu-dis-a" class="ppu-slider" type="range" min="0" max="1" step="0.05" value="0.5">' +
        '<span class="ppu-val" id="ppu-dis-v">0.50</span>' +
      '</div></div>'
    ));

    /* --- Atmosphere --- */
    body.appendChild(sec('ATMOSPHERE',
      '<div class="ppu-row"><div class="ppu-lbl">Particles</div><div class="ppu-g" id="ppu-part">' +
        btns([['none','Off'],['sakura','Sakura'],['snow','Snow'],['rain','Rain'],['firefly','Firefly'],
              ['ember','Ember'],['star','Star'],['ash','Ash'],['petal','Petal']], 'ppu-part', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Density</div><div class="ppu-g">' +
        '<input id="ppu-pden" class="ppu-slider" type="range" min="0.1" max="3" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-pden-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Head follow</div><div class="ppu-g" id="ppu-headf">' +
        btns([['1','On'],['0','Off']], 'ppu-headf', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Spot follow</div><div class="ppu-g" id="ppu-spotf">' +
        btns([['1','On'],['0','Off']], 'ppu-spotf', null).innerHTML +
      '</div></div>'
    ));

    /* --- Stage FX --- */
    body.appendChild(sec('STAGE FX',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-stage">' +
        btns([['stagelights','Stage Lights'],['ribbon','Hand Ribbon'],['sparks','Hand Sparks'],
              ['fireworks','Fireworks'],['candles','Candles'],['aura','Aura Ring'],
              ['circle','Summoning Circle'],['holy','Holy Light'],['laser','Laser Eyes'],
              ['threads','Hand Threads'],['blossoms','Hand Blossoms']], 'ppu-stage', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-fw-go">Trigger Fireworks</button>' +
        '<button type="button" class="ppu-btn" id="ppu-stage-off">All stage FX off</button>' +
      '</div></div>' +
      '<div class="ppu-hint">Hand effects need a loaded model; some need a model with MMD bones.</div>'
    ));

    /* --- Motion --- */
    body.appendChild(sec('MOTION',
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-play">Play</button>' +
        '<button type="button" class="ppu-btn" id="ppu-pause">Pause</button>' +
        '<button type="button" class="ppu-btn" id="ppu-stop">Stop</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Speed</div><div class="ppu-g">' +
        '<input id="ppu-spd" class="ppu-slider" type="range" min="0.1" max="2.5" step="0.05" value="1">' +
        '<span class="ppu-val" id="ppu-spd-v">1.00</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Loop</div><div class="ppu-g" id="ppu-loop">' +
        btns([['1','On'],['0','Off']], 'ppu-loop', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Reverse</div><div class="ppu-g" id="ppu-rev">' +
        btns([['1','On'],['0','Off']], 'ppu-rev', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-step-b">-1 frame</button>' +
        '<button type="button" class="ppu-btn" id="ppu-step-f">+1 frame</button>' +
      '</div></div>'
    ));

    /* --- Camera presets --- */
    body.appendChild(sec('CAMERA PRESETS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-camp">' +
        btns([['full','Full'],['front','Front'],['side','Side'],['closeup','Close-up'],
              ['top','Top'],['low','Low']], 'ppu-camp', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">FOV</div><div class="ppu-g">' +
        '<input id="ppu-fov" class="ppu-slider" type="range" min="20" max="100" step="1" value="46">' +
        '<span class="ppu-val" id="ppu-fov-v">46</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Turntable</div><div class="ppu-g" id="ppu-turn">' +
        btns([['1','On'],['0','Off']], 'ppu-turn', null).innerHTML +
      '</div></div>'
    ));
"""

s = s.replace(anchor, html + "\n" + anchor)

# ---------------- 2) wiring inserted before "// RAM controls" ----------------
anchor2 = "    // RAM controls"
assert s.count(anchor2) == 1

wire = r"""    /* ---- Character FX wiring ---- */
    wireGrid('ppu-skg', function (v) { run('skinGlow', v === '1'); });
    slide('ppu-skw', 'ppu-skw-v', 0, function (n) { run('skinWet', n); });
    slide('ppu-sks', 'ppu-sks-v', 0, function (n) { run('skinSweat', n, 60); });
    slide('ppu-sss', 'ppu-sss-v', 0, function (n) { run('setSkinSSS', n); });
    var RIM = { on: false, i: 0.9 };
    function rimApply() {
      run('setRimLight', RIM.on, RIM.i, '{"r":0.6,"g":0.75,"b":1}');
    }
    wireGrid('ppu-rim', function (v) { RIM.on = v === '1'; rimApply(); });
    slide('ppu-rimi', 'ppu-rimi-v', 1, function (n) { RIM.i = n; if (RIM.on) rimApply(); });
    wireGrid('ppu-eye', function (v) { run('setEyeHighlight', v === '1', 1); });
    wireGrid('ppu-hair', function (v) { run('setHairAniso', v === '1', 1); });
    var DIS = { on: false, a: 0.5 };
    function disApply() { run('setDissolve', DIS.on, DIS.a, 0.4); }
    wireGrid('ppu-dis', function (v) { DIS.on = v === '1'; disApply(); });
    slide('ppu-dis-a', 'ppu-dis-v', 2, function (n) { DIS.a = n; if (DIS.on) disApply(); });

    /* ---- Atmosphere wiring ---- */
    wireGrid('ppu-part', function (v) { run('setAmbientParticles', v); });
    slide('ppu-pden', 'ppu-pden-v', 1, function (n) { run('setParticleDensity', n); });
    wireGrid('ppu-headf', function (v) { run('setHeadFollow', v === '1'); });
    wireGrid('ppu-spotf', function (v) { run('setSpotlightFollow', v === '1'); });

    /* ---- Stage FX wiring (chips toggle individual effects) ---- */
    var STAGE = { stagelights:false, ribbon:false, sparks:false, fireworks:false, candles:false,
                  aura:false, circle:false, holy:false, laser:false, threads:false, blossoms:false };
    document.querySelectorAll('#ppu-stage .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        STAGE[k] = on;
        stageApply(k, on);
      });
    });
    function stageApply(k, on) {
      try {
        switch (k) {
          case 'stagelights': run('setStageLights', on, '#bfd0ff', 0.6); break;
          case 'ribbon': run('setHandRibbon', on, '#8cc8ff', 0.28); break;
          case 'sparks': run('setHandSparks', on, '#ffd27a', 30); break;
          case 'fireworks': run('setFireworks', on, '#ffb0d0'); break;
          case 'candles': run('setCandleFlames', on, 'head'); break;
          case 'aura': run('setAuraRing', on, '#7ab8ff', 1.4); break;
          case 'circle': run('setSummoningCircle', on, '#a070ff', 2.4); break;
          case 'holy': run('setHolyLight', on, 0.7); break;
          case 'laser': run('setLaserEyes', on, '#ff3b3b'); break;
          case 'threads': run('setHandThreads', on, '#ff8ac0', 0.12); break;
          case 'blossoms': run('setHandBlossoms', on, '#ffb8d8'); break;
        }
      } catch (e) {}
    }
    g('ppu-fw-go').addEventListener('click', function () { run('triggerFireworks', 1); });
    g('ppu-stage-off').addEventListener('click', function () {
      document.querySelectorAll('#ppu-stage .ppu-btn').forEach(function (b) { b.classList.remove('ppu-on'); });
      Object.keys(STAGE).forEach(function (k) { STAGE[k] = false; stageApply(k, false); });
    });

    /* ---- Motion wiring ---- */
    g('ppu-play').addEventListener('click', function () { run('play'); });
    g('ppu-pause').addEventListener('click', function () { run('pause'); });
    g('ppu-stop').addEventListener('click', function () { run('stop'); });
    slide('ppu-spd', 'ppu-spd-v', 2, function (n) { run('speed', n); });
    wireGrid('ppu-loop', function (v) { run('loop', v === '1'); });
    wireGrid('ppu-rev', function (v) { run('setMotionReverse', v === '1'); });
    g('ppu-step-b').addEventListener('click', function () { run('stepFrame', -1); });
    g('ppu-step-f').addEventListener('click', function () { run('stepFrame', 1); });

    /* ---- Camera presets wiring ---- */
    wireGrid('ppu-camp', function (v) { run('camPreset', v); });
    slide('ppu-fov', 'ppu-fov-v', 0, function (n) { run('fov', n * Math.PI / 180); });
    wireGrid('ppu-turn', function (v) { run('setTurntable', v === '1'); });

"""
s = s.replace(anchor2, wire + anchor2)

# ---------------- 3) slide() helper ----------------
anchor3 = "  function wireGrid(sel, fn, multi) {"
assert s.count(anchor3) == 1
helper = r"""  /* Range-slider helper: reads .value, shows a label, calls fn(number, rawString). */
  function slide(id, labelId, decimals, fn) {
    var input = g(id);
    if (!input) return;
    var lab = labelId ? g(labelId) : null;
    function show() {
      if (lab) lab.textContent = decimals ? Number(input.value).toFixed(decimals) : String(input.value);
    }
    input.addEventListener('input', function () { show(); fn(Number(input.value)); });
    show();
  }

"""
s = s.replace(anchor3, helper + anchor3)

# ---------------- 4) update the MME chips to include the 3 new fx ----------------
old_chips = """          ['analogtv','Analogue TV'],['oldfilm','Old Film']
        ], 'ppu-sfx', null).innerHTML +"""
new_chips = """          ['analogtv','Analogue TV'],['oldfilm','Old Film'],['tiltshift','Tilt Shift'],
          ['hologram','Hologram'],['dreamy','Dreamy Glow']
        ], 'ppu-sfx', null).innerHTML +"""
assert s.count(old_chips) == 1
s = s.replace(old_chips, new_chips)

# ---------------- 5) guard: wrap slide() / new sections in try so failures never block install ----------------
# (install calls wire() inside no try; add defensive try in install)
old_inst = """    build();
    wire();
    syncAll();"""
new_inst = """    build();
    try { wire(); } catch (e) { console.log('[Plus] wire error:', e); }
    syncAll();"""
assert s.count(old_inst) == 1
s = s.replace(old_inst, new_inst)

open(p, 'w').write(s)
print('plus_ui.js patched, len', len(s))
