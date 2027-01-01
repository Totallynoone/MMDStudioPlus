import re

WORK='/data/user/0/ai.antigem/files/home/projects/MMDStudio-Plus/work'

def read(name): return open(f'{WORK}/{name}').read()
def write(name, content): open(f'{WORK}/{name}','w').write(content)

sfx = read('shaderfx-plus.js')
insert = read('newfx3.js.txt')

# ---- splice new effects before the trailing '];' that ends BUILTINS ----
marker = """  ];

  /* ------------------------------------------------------------------ *
   * State"""
assert sfx.count(marker)==1, ('marker count', sfx.count(marker))
sfx = sfx.replace(marker, insert.rstrip('\n') + '\n' + marker)

# ---- add switch cases for the 6 new effects ----
old_tail = """          case 'dreamy':
            eff.setFloat('u_soft', p.soft); eff.setFloat('u_lift', p.lift);
            eff.setFloat('u_warm', p.warm); break;
        }"""
new_tail = """          case 'dreamy':
            eff.setFloat('u_soft', p.soft); eff.setFloat('u_lift', p.lift);
            eff.setFloat('u_warm', p.warm); break;
          case 'anamorphic':
            eff.setFloat('u_strength', p.strength); eff.setFloat('u_thresh', p.thresh);
            eff.setFloat('u_spread', p.spread); eff.setFloat('u_tint', p.tint); break;
          case 'filmburn':
            eff.setFloat('u_amount', p.amount); eff.setFloat('u_warm', p.warm);
            eff.setFloat('u_grain', p.grain); eff.setFloat('u_time', timeSec); break;
          case 'vhs':
            eff.setFloat('u_tracking', p.tracking); eff.setFloat('u_bleed', p.bleed);
            eff.setFloat('u_noise', p.noise); eff.setFloat('u_sat', p.sat);
            eff.setFloat('u_time', timeSec); break;
          case 'glitch':
            eff.setFloat('u_amount', p.amount); eff.setFloat('u_slices', p.slices);
            eff.setFloat('u_speed', p.speed); eff.setFloat('u_rgb', p.rgb);
            eff.setFloat('u_time', timeSec); break;
          case 'lensdirt':
            eff.setFloat('u_strength', p.strength); eff.setFloat('u_thresh', p.thresh);
            eff.setFloat('u_scale', p.scale); break;
          case 'bokeh':
            eff.setFloat('u_radius', p.radius); eff.setFloat('u_mix', p.mix);
            eff.setFloat('u_thresh', p.thresh); break;
        }"""
assert sfx.count(old_tail)==1, ('cases tail', sfx.count(old_tail))
sfx = sfx.replace(old_tail, new_tail)

# ---- add the new ids to the SHADERFX chips list in plus_ui.js ----
pui = read('plus_ui.js')
old_chips = """          ['analogtv','Analogue TV'],['oldfilm','Old Film'],['tiltshift','Tilt Shift'],
          ['hologram','Hologram'],['dreamy','Dreamy Glow']
        ], 'ppu-sfx', null).innerHTML +"""
new_chips = """          ['analogtv','Analogue TV'],['oldfilm','Old Film'],['tiltshift','Tilt Shift'],
          ['hologram','Hologram'],['dreamy','Dreamy Glow'],['anamorphic','Anamorphic'],
          ['filmburn','Film Burn'],['vhs','VHS'],['glitch','Glitch'],
          ['lensdirt','Lens Dirt'],['bokeh','Bokeh Blur']
        ], 'ppu-sfx', null).innerHTML +"""
assert pui.count(old_chips)==1, ('chips', pui.count(old_chips))
pui = pui.replace(old_chips, new_chips)

# ---- add FACIAL / LIP-SYNC section in plus_ui.js before Stage FX anchor ----
anchor = """    /* --- Stage FX --- */"""
facial_section = """    /* --- Facial / Lip-sync --- */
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
    ));\n\n"""
pui = pui.replace(anchor, facial_section + anchor, 1)

# ---- wire facial controls before the Stage FX wiring anchor ----
anchor2 = """    /* ---- Stage FX wiring (chips toggle individual effects) ---- */"""
facial_wire = """    /* ---- Facial / Lip-sync wiring ---- */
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
    g('ppu-audiorx').addEventListener('click', function () { run('setBeatSync', document.querySelector('#ppu-audiorx .ppu-btn.ppu-on') !== null); });
    wireGrid('ppu-audiorx', function (v) { run('setBeatSync', v === '1'); });
    var _origRefreshStats = refreshStats;
    refreshStats = function(force) {
      _origRefreshStats(force);
      blinkTick();
    };\n\n"""
pui = pui.replace(anchor2, facial_wire + anchor2, 1)

write('plus_ui.js', pui)
write('shaderfx-plus.js', sfx)
print('patched: plus_ui.js', len(pui), 'shaderfx-plus.js', len(sfx))
