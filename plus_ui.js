/* =====================================================================
 * MMD Studio+ Unified Control Panel
 * One floating control: FPS cap, quality, resolution, AA, shadows,
 * post effects, ShaderFX quick toggles, live performance stats.
 * Self-contained; speaks only to window.MMDAPI and window.ShaderFX.
 * ===================================================================== */
(function () {
  'use strict';
  try {
    if (window.__plusUiInstalled) return;
  } catch (e) { /* first run */ }
  window.__plusUiInstalled = true;

  var Z = 2147482990;          // below sfx (2147483000) so FX panel sits on top
  var LS = 'mmd_plus_cfg_v1';
  var ui = { cfg: {}, els: {}, statsTimer: null };
  var api = function () { return window.MMDAPI || null; };

  function cfg() { return ui.cfg; }
  function save() { try { localStorage.setItem(LS, JSON.stringify(ui.cfg)); } catch (e) {} }

  function loadCfg() {
    var d = { cap: null, dpr: 1, open: false, guard: false, guardTarget: 90, phys: true, skirt: 0 };
    try { var raw = localStorage.getItem(LS); if (raw) { var o = JSON.parse(raw); if (o) d = o; } } catch (e) {}
    ui.cfg = d;
    if (d.cap === null || d.cap === undefined) {
      // no saved panel config: adopt the app's current cap instead of forcing 90
      var cur = 90;
      try {
        var r = run('getFpsCap');
        if (r && typeof r === 'string') { var o2 = JSON.parse(r); if (o2 && isFinite(o2.fpsCap)) cur = Number(o2.fpsCap); }
      } catch (e) {}
      d.cap = cur;
    }
  }

  /* ---- AutoGuard: keep FPS >= target by auto-tuning DPR ---- */
  var GUARD = { rung: 1, samples: [], last: 0 };
  var DPR_RUNGS = [0.6, 0.7, 0.8, 0.9, 1.0, 1.15, 1.3];
  function guardRun() { return safe(function () { var p = JSON.parse(api().perf()); return p && isFinite(p.fps) ? p.fps : NaN; }); }
  function guardTick() {
    if (!ui.cfg.guard) return;
    var fps = guardRun();
    if (!isFinite(fps)) return;
    GUARD.samples.push(fps);
    if (GUARD.samples.length < 8) return;
    var avg = GUARD.samples.reduce(function (a, b) { return a + b; }, 0) / GUARD.samples.length;
    GUARD.samples = [];
    var t = Math.max(30, Math.min(120, Number(ui.cfg.guardTarget) || 90));
    var now = performance.now();
    if (now - GUARD.last < 3000) return;   // at most one change per 3s
    if (avg < t * 0.9 && GUARD.rung > 0) {
      GUARD.rung -= 1;
      GUARD.last = now;
      run('dpr', DPR_RUNGS[GUARD.rung]);
      setDprUi(DPR_RUNGS[GUARD.rung]);
    } else if (avg > t * 1.15 && GUARD.rung < DPR_RUNGS.length - 1) {
      GUARD.rung += 1;
      GUARD.last = now;
      run('dpr', DPR_RUNGS[GUARD.rung]);
      setDprUi(DPR_RUNGS[GUARD.rung]);
    }
  }
  function setDprUi(v) {
    // refresh DPR chip highlight + live value
    document.querySelectorAll('#ppu-dpr .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Math.abs(Number(b.getAttribute('data-v')) - v) < 1e-6);
    });
    var e = ui.els;
    if (e.dprv) e.dprv.textContent = Math.round(v * 100) + '%';
  }

  function safe(fn) { try { return fn(); } catch (e) { return undefined; } }

  function toast(msg) {
    try {
      var b = window.AndroidBridge;
      if (b && b.toast) { b.toast(String(msg).slice(0, 160)); return; }
    } catch (e) {}
    try {
      var t = document.createElement('div');
      t.textContent = String(msg);
      t.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:2147483600;' +
        'background:rgba(20,26,48,.96);border:1px solid rgba(120,140,255,.5);color:#dfe4ff;' +
        'padding:8px 14px;border-radius:12px;font:600 12px/1.2 system-ui,sans-serif;pointer-events:none;opacity:.95';
      document.body.appendChild(t);
      setTimeout(function () { try { t.remove(); } catch (e2) {} }, 1400);
    } catch (e3) {}
  }

  /* Pull native effect state into the FXST map + chip highlights. */
  function refreshFxState() {
    // The POST FX chips maintain state via FXST + click handlers; fxState
    // in the app returns stage-FX keys, not native post-effect keys, so we skip
    // the sync here to avoid false highlights. Refresh is only needed if a
    // future API exposes per-effect enabled state natively.
  }

  /* RAM helper: drop dead GPU buffers + unload unused textures, then report. */
  function ramClean() {
    safe(function () {
      var eng = window.__MMD && window.__MMD.engine;
      if (!eng) return;
      var cache = null;
      try { cache = eng.getLoadedTexturesCache && eng.getLoadedTexturesCache(); } catch (e) {}
      var scene = window.__MMD.scene;
      var alive = {};
      try {
        if (scene && scene.textures) scene.textures.forEach(function (t) { if (t) alive[t.uniqueId] = 1; });
      } catch (e) {}
      var before = 0, freed = 0;
      try {
        if (cache && cache.length) {
          before = cache.length;
          for (var i = cache.length - 1; i >= 0; i--) {
            var t = cache[i];
            if (!t) continue;
            if (alive[t.uniqueId]) continue;                 // still used by the scene
            if (t === scene.environmentTexture) continue;    // keep the IBL environment
            if (typeof t.dispose === 'function') {
              try { t.dispose(); freed++; } catch (e) {}
            }
          }
        }
      } catch (e) {}
      try { if (eng.releaseEffects) eng.releaseEffects(); } catch (e) {}
      console.log('[Plus] RAM clean: cache=' + before + ' freed=' + freed);
      toast('RAM cleaned' + (freed ? ' (' + freed + ' buffers)' : ''));
    });
  }

  /* ------------------------------------------------------------------ */
  function install() {
    if (typeof document === 'undefined' || !document.body) return false;
    if (document.getElementById('ppu-wrap')) { syncAll(); return true; }  // idempotent
    loadCfg();
    css();
    build();
    try { wire(); } catch (e) { console.error('[Plus] wire error:', e && e.stack || e); }
    syncAll();
    startStats();
    window.dispatchEvent(new CustomEvent('mmdplus-ready', { detail: {} }));
    return true;
  }

  /* ------------------------------------------------------------------ * CSS */
  function css() {
    var st = document.createElement('style');
    st.id = 'ppu-style';
    st.textContent = [
      '#ppu-wrap{position:fixed;z-index:' + Z + ';top:calc(env(safe-area-inset-top,0px) + 56px);right:10px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;max-width:calc(100vw - 20px)}',
      '#ppu-pill{pointer-events:auto;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;margin-left:auto;width:auto;border-radius:22px;',
      'border:1px solid rgba(130,145,255,.6);background:rgba(12,15,28,.9);color:#eef;font:700 12.5px/1 system-ui,sans-serif;',
      'box-shadow:0 4px 18px rgba(0,0,0,.5);touch-action:manipulation}',
      '#ppu-pill .ppu-dot{width:8px;height:8px;border-radius:50%;background:#7c86ff;box-shadow:0 0 8px #7c86ff}',
      '#ppu-pill.ppu-hot .ppu-dot{background:#ffd166;box-shadow:0 0 8px #ffd166}',
      '#ppu-sheet{pointer-events:auto;display:none;flex-direction:column;width:min(560px,calc(100vw - 20px));max-height:70vh;border-radius:20px;',
      'border:1px solid rgba(130,145,255,.45);background:rgba(13,16,30,.97);color:#e6e9ff;font:13px/1.4 system-ui,sans-serif;',
      'box-shadow:0 -8px 40px rgba(0,0,0,.7);backdrop-filter:blur(10px);overflow:hidden}',
      '#ppu-sheet.ppu-open{display:flex}',
      '#ppu-grab{height:22px;flex:none;cursor:pointer;display:flex;align-items:center;justify-content:center}',
      '#ppu-grab::before{content:"";width:44px;height:5px;border-radius:3px;background:rgba(160,170,230,.5)}',
      '#ppu-body{overflow-y:auto;padding:2px 14px 16px;-webkit-overflow-scrolling:touch}',
      '.ppu-sec{margin-top:12px}',
      '.ppu-sec>h4{margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#8f97c2}',
      '.ppu-row{display:flex;align-items:center;gap:10px;margin:6px 0;flex-wrap:wrap}',

'.ppu-ta{width:100%;padding:8px 10px;font:14px system-ui,sans-serif;background:#1a2333;color:#dfe4ff;border:1px solid #2d3748;border-radius:4px;box-sizing:border-box;resize:vertical;min-height:36px;white-space:pre-wrap;}',
      '.ppu-lbl{width:118px;flex:none;font-size:12px;color:#c3c9f5;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
      '.ppu-val{margin-left:auto;font-size:11px;color:#8f97c2;font-variant-numeric:tabular-nums;min-width:52px;text-align:right}',
      '.ppu-g{display:flex;gap:6px;flex:1;flex-wrap:wrap}',
      '.ppu-btn{pointer-events:auto;height:30px;padding:0 10px;border-radius:9px;border:1px solid rgba(120,130,220,.35);',
      'background:rgba(40,46,84,.7);color:#d6dbff;font:600 11.5px/1 system-ui,sans-serif;cursor:pointer;touch-action:manipulation}',
      '.ppu-btn.ppu-on{background:#6f78ff;border-color:#8d95ff;color:#fff;box-shadow:0 2px 8px rgba(111,120,255,.4)}',
      '.ppu-btn.ppu-tog{min-width:54px}',
      '.ppu-slider{flex:1;min-width:120px;height:22px;accent-color:#7c86ff;-webkit-appearance:none;appearance:none;background:transparent}',
      '.ppu-slider::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#5b63e8,#9b7cff)}',
      '.ppu-slider::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-6px;border-radius:50%;background:#fff;border:3px solid #7c86ff}',
      '#ppu-stats{display:flex;gap:14px;flex-wrap:wrap;margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);',
      'font-size:11.5px;color:#c9d1ff;font-variant-numeric:tabular-nums}',
      '#ppu-stats b{display:block;font-size:15px;color:#fff;font-weight:800}',
      '.ppu-note{margin-top:8px;font-size:10.5px;line-height:1.5;color:#7f88b3}',
      '.ppu-hint{font-size:10.5px;color:#7f88b3;margin:4px 0 2px}' ,
      '#shfx-wrap .ppu-btn{background:rgba(70,90,200,.22);border-color:rgba(120,140,255,.4)}',
      '#shfx-wrap .ppu-btn.ppu-on{background:#5b7cfa;border-color:#8ba8ff}'
    ].join('');
    var h = document.head || document.documentElement;
    if (h) h.appendChild(st);
  }

  /* ------------------------------------------------------------------ * DOM */
  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }

  function build() {
    var wrap = el('div', '', '');
    wrap.id = 'ppu-wrap';

    // pill
    var pill = el('button', '', '');
    pill.id = 'ppu-pill';
    pill.type = 'button';
    pill.innerHTML = '<span class="ppu-dot"></span><span id="ppu-pill-txt">PERF</span>';
    wrap.appendChild(pill);

    // sheet
    var sheet = el('div', '', '');
    sheet.id = 'ppu-sheet';
    var grab = el('div', '', '');
    grab.id = 'ppu-grab';
    sheet.appendChild(grab);

    var body = el('div', '', '');
    body.id = 'ppu-body';
    sheet.appendChild(body);

    /* --- FPS --- */
    body.appendChild(sec('FPS LIMIT',
      '<div class="ppu-row">' +
        '<input id="ppu-fps" class="ppu-slider" type="range" min="15" max="240" step="5">' +
        '<span class="ppu-val" id="ppu-fps-v"></span>' +
      '</div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-fps-s">' +
        btns([['30','30'],['60','60'],['90','90'],['120','120'],['144','144'],['0','Unlimited']], 'ppu-fps-chip', null).innerHTML +
      '</div></div>'
    ));
    /* --- AutoGuard --- */
    body.appendChild(sec('AUTO PERFORMANCE GUARD',
      '<div class="ppu-row"><div class="ppu-lbl">Auto-tune resolution<br><span style="color:#7f88b3;font-size:10px">keeps FPS at target</span></div>' +
      '<div class="ppu-g" id="ppu-guard">' +
        btns([['1','ON'],['0','OFF']], 'ppu-guard', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Target</div><div class="ppu-g" id="ppu-guard-target">' +
        btns([['60','60'],['90','90'],['120','120']], 'ppu-guard-t', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Drops DPR when FPS falls below target, raises it when there is headroom (1 step / 3s).</div>'
    ));
    body.appendChild(sec('QUALITY PRESET',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-q">' +
        btns([['low','Low'],['mid','Medium'],['high','High'],['ultra','Ultra'],['s24','S24'],['s24perf','S24 Perf']], 'ppu-q', null).innerHTML +
      '</div></div>'
    ));
    body.appendChild(sec('RESOLUTION (DPR)',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-dpr">' +
        btns([['0.5','50%'],['0.75','75%'],['1','100%'],['1.15','115%'],['1.33','133%'],['1.5','150%']], 'ppu-dpr', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Lower = faster. On the S24, 75-100% keeps it smooth.</div>'
    ));
    body.appendChild(sec('ANTI-ALIASING',
      '<div class="ppu-row"><div class="ppu-lbl">MSAA (geometry)</div><div class="ppu-g" id="ppu-msaa">' +
        btns([['0','Off'],['2','2x'],['4','4x']], 'ppu-msaa', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">FXAA (screen)</div><div class="ppu-g" id="ppu-fxaa">' +
        btns([['1','On'],['0','Off']], 'ppu-fxaa', null).innerHTML +
      '</div></div>'
    ));
    body.appendChild(sec('SHADOWS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-shadow">' +
        btns([['1024','Low'],['2048','Med'],['4096','High']], 'ppu-shadow', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Model casts shadow</div><div class="ppu-g" id="ppu-mshadow">' +
        btns([['1','On'],['0','Off']], 'ppu-mshadow', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Toon outline (hull)</div><div class="ppu-g" id="ppu-ol">' +
        btns([['1','On'],['0','Off']], 'ppu-ol', null).innerHTML +
      '</div></div>'
    ));

    /* --- Post effects (native) --- */
    body.appendChild(sec('POST EFFECTS',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-fx">' +
        btns([
          ['ssao','SSAO'],['bloom','Bloom'],['dof','DOF'],['mblur','Motion'],['vol','Volumetric'],
          ['flare','Lens Flare'],['chroma','ChromAberr'],['vign','Vignette'],['grain','Grain'],
          ['sharpen','Sharpen'],['ssr','SSR'],['gmirror','GroundMir'],['glow','Glow']
        ], 'ppu-fx', null).innerHTML +
      '</div></div>'
    ));
    body.appendChild(sec('TONEMAP',
      '<div class="ppu-row"><div class="ppu-g" id="ppu-tone">' +
        btns([['film','ACES'],['neutral','Neutral'],['off','Off']], 'ppu-tone', null).innerHTML +
      '</div></div>'
    ));

    /* --- PRESETS / one-touch looks --- */
    body.appendChild(sec('LOOKS (ONE TOUCH)',
      '<div class="ppu-row"><div class="ppu-lbl">Filter</div><div class="ppu-g" id="ppu-flt">' +
        btns([['neutral','Neutral'],['soft','Soft'],['vivid','Vivid'],['cinema','Cinema'],
              ['vintage','Vintage'],['night','Night']], 'ppu-flt', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Light</div><div class="ppu-g" id="ppu-lit">' +
        btns([['studio','Studio'],['stage','Stage'],['default','Default']], 'ppu-lit', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Style</div><div class="ppu-g" id="ppu-sty">' +
        btns([['anime-film','Anime'],['ray-style','Ray'],['cyber-neon','Cyber'],
              ['photoreal','Photo'],['pastel','Pastel']], 'ppu-sty', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Look</div><div class="ppu-g" id="ppu-look">' +
        btns([['neutral','Natural'],['warm','Warm'],['cool','Cool'],['dusk','Dusk'],
              ['vintage','Vintage'],['cinema','Cinema'],['noir','Noir']], 'ppu-look', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Sky / BG</div><div class="ppu-g" id="ppu-sky">' +
        btns([['day','Day'],['noon','Noon'],['sunset','Sunset'],['night','Night'],
              ['hdr_day','HDR Day'],['hdr_sunset','HDR Sunset'],['hdr_studio','HDR Studio']], 'ppu-sky', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Ground</div><div class="ppu-g" id="ppu-grd">' +
        btns([['grid','Grid'],['checker','Check'],['solid','Solid'],['studio','Studio'],
              ['carpet','Carpet'],['grass','Grass'],['reflect','Mirror'],['wood','Wood']], 'ppu-grd', null).innerHTML +
      '</div></div>'
    ));

    /* --- Physics --- */
    body.appendChild(sec('PHYSICS',
      '<div class="ppu-row"><div class="ppu-lbl">Physics simulation</div><div class="ppu-g" id="ppu-phys">' +
        btns([['1','On'],['0','Off']], 'ppu-phys', null).innerHTML +
      '</div>' +
      '<button type="button" class="ppu-btn" id="ppu-phys-reset">Reset</button>' +
      '</div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Skirt stability</div><div class="ppu-g" id="ppu-skirt">' +
        btns([['0','Standard'],['1','High'],['2','Ultra']], 'ppu-skirt', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Sim weight</div><div class="ppu-g" id="ppu-physw">' +
        btns([['all','All'],['hair','Hair'],['skirt','Skirt'],['bust','Bust']], 'ppu-physw', null).innerHTML +
      '</div>' +
      '<button type="button" class="ppu-btn" id="ppu-physw-off">Off</button>' +
      '</div>' +
      '<div class="ppu-hint">Reset re-initializes all rigid bodies &amp; springs (good after teleporting the model).</div>'
    ));

    /* --- Camera / scene quick row --- */
    body.appendChild(sec('CAMERA &SCENE',
      '<div class="ppu-row"><div class="ppu-lbl">Ground shadow</div><div class="ppu-g" id="ppu-gsh">' +
        btns([['1','On'],['0','Off']], 'ppu-gsh', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Fog</div><div class="ppu-g" id="ppu-fog">' +
        btns([['1','On'],['0','Off']], 'ppu-fog', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Exposure</div><div class="ppu-g">' +
        '<input id="ppu-exp" class="ppu-slider" type="range" min="0.4" max="2.4" step="0.05">' +
        '<span class="ppu-val" id="ppu-exp-v"></span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Auto-rotate</div><div class="ppu-g" id="ppu-rot">' +
        btns([['1','On'],['0','Off']], 'ppu-rot', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-cam-reset">Reset camera</button>' +
        '<button type="button" class="ppu-btn" id="ppu-gizmo">Gizmo</button>' +
        '<button type="button" class="ppu-btn" id="ppu-wire">Wireframe</button>' +
      '</div></div>'
    ));

    /* --- ShaderFX (MME-style post chain) --- */
    body.appendChild(sec('MME POST (SHADERFX)',
      '<div class="ppu-row"><div class="ppu-lbl">Global strength</div><div class="ppu-g">' +
        '<input id="ppu-sfx-str" class="ppu-slider" type="range" min="0" max="2" step="0.1" value="1">' +
        '<span class="ppu-val" id="ppu-sfx-str-v">1.0</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-sfx">' +
        btns([
          ['bloomSoft','Soft Bloom'],['crossFilter','Star Cross'],['filmGrade','Film Grade'],
          ['tonemap','ACES'],['chroma','Chroma'],['grain','Grain'],['crt','CRT'],
          ['outline','Outline'],['hsv','HSV'],['godrays','God Rays'],['nightvision','Night Vis'],
          ['analogtv','Analogue TV'],['oldfilm','Old Film'],['tiltshift','Tilt Shift'],
          ['hologram','Hologram'],['dreamy','Dreamy Glow'],['anamorphic','Anamorphic'],
          ['filmburn','Film Burn'],['vhs','VHS'],['glitch','Glitch'],
          ['lensdirt','Lens Dirt'],['bokeh','Bokeh Blur']
        ], 'ppu-sfx', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-sfx-open">Open FX panel</button>' +
        '<button type="button" class="ppu-btn" id="ppu-sfx-alloff">All off</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-pclook">' +
        btns([['1','PC Look (one tap)']], 'ppu-pclook', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">PC Look = Soft Bloom + Film Grade + ACES tonemap (MME-style), the recommended staging look.</div>'
    ));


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

    /* --- Facial / Lip-sync --- */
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
        btns([['emo-cheerful','Cheerful'],['emo-shy','Shy'],['emo-angry','Angry'],
              ['emo-love','Love'],['emo-calm','Calm'],['emo-energy','Energy']], 'ppu-emotion', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Intensity applies to expression presets. Morph weight sliders populate after loading morphNames from the model.</div>'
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

    /* --- Background & Lyrics --- */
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
      '<div class="ppu-row ppu-lyrics-editor" id="ppu-lyrics-editor" style="display:none;">' +
        '<textarea id="ppu-lyrics-ta" class="ppu-ta" rows="4" placeholder="Enter lyrics (one line per line)"></textarea>' +
      '</div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-set">Edit Lyrics</button>' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-ok" style="display:none;">Apply</button>' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-cancel" style="display:none;">Cancel</button>' +
        '<button type="button" class="ppu-btn" id="ppu-lyrics-clear">Clear Lyrics</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Style</div><div class="ppu-g" id="ppu-lyrics-style">' +
        btns([['karaoke','Karaoke'],['scroll','Scroll'],['static','Static']], 'ppu-lyrics-style', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-hint">Pick 4K image or video for background. Lyrics overlay supports karaoke (highlighted lines), scrolling, or static. Use progress slider for karaoke sync.</div>'
    ));

    /* --- Export & Recording --- */
    body.appendChild(sec('EXPORT & RECORDING',
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-screenshot">Screenshot</button>' +
        '<button type="button" class="ppu-btn" id="ppu-delayed-shot">Delayed Shot</button>' +
        '<button type="button" class="ppu-btn" id="ppu-record-start">Record Start</button>' +
        '<button type="button" class="ppu-btn" id="ppu-record-stop">Record Stop</button>' +
        '<button type="button" class="ppu-btn" id="ppu-export-model">Export Model</button>' +
        '<button type="button" class="ppu-btn" id="ppu-export-settings">Export Settings</button>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Volume</div><div class="ppu-g">' +
        '<input id="ppu-vol" class="ppu-slider" type="range" min="0" max="100" step="1" value="50">' +
        '<span class="ppu-val" id="ppu-vol-v">50</span>' +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-lbl">Camera Path</div><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-record-camera">Record Cam Path</button>' +
        '<button type="button" class="ppu-btn" id="ppu-camera-path">Path Presets</button>' +
      '</div></div>' +
      '<div class="ppu-hint">Capture screenshots, record video, export models/presets. Volume control for audio-reactive effects.</div>'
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

    /* --- RAM --- */
    body.appendChild(sec('RAM & MEMORY',
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-ram-clean">Clean RAM now</button>' +
        '<button type="button" class="ppu-btn" id="ppu-ram-auto">Auto-clean: --</button>' +
      '</div></div>' +
      '<div id="ppu-mem" class="ppu-hint">GPU textures: -- &nbsp;|&nbsp; JS heap: -- &nbsp;|&nbsp; VRAM: --</div>'
    ));

    /* --- Stats --- */
    body.appendChild(sec('LIVE',
      '<div id="ppu-stats">' +
        '<div><b id="ppu-fps-live">--</b>FPS</div>' +
        '<div><b id="ppu-draw">--</b>Draw calls</div>' +
        '<div><b id="ppu-tris">--</b>Triangles</div>' +
        '<div><b id="ppu-mesh">--</b>Active meshes</div>' +
      '</div>'
    ));
    wrap.appendChild(sheet);
    document.body.appendChild(wrap);

    ui.els = {
      wrap: wrap, pill: pill, sheet: sheet, body: body,
      fps: g('ppu-fps'), fpsv: g('ppu-fps-v'),
      live: g('ppu-fps-live'), draw: g('ppu-draw'), tris: g('ppu-tris'), mesh: g('ppu-mesh'),
      pix: g('ppu-pill-txt'), dot: pill.querySelector('.ppu-dot')
    };
  }

  function sec(title, html) {
    var s = el('div', 'ppu-sec');
    s.appendChild(el('h4', '', title));
    var w = el('div', '', '');
    w.innerHTML = html;
    s.appendChild(w);
    return s;
  }
  function g(id) { return document.getElementById(id); }
  function btns(pairs, cls, _) {
    var wrap = el('div');
    pairs.forEach(function (p) {
      var b = el('button', 'ppu-btn', p[1]);
      b.type = 'button';
      b.setAttribute('data-v', p[0]);
      b.setAttribute('data-cls', cls);
      wrap.appendChild(b);
    });
    return wrap;
  }
  function row(html) {
    var r = el('div', 'ppu-row');
    r.innerHTML = html;
    return r;
  }

  /* ------------------------------------------------------------------ * wiring */
  function wire() {
    var e = ui.els;
    e.pill.addEventListener('click', toggle);

    var fpsChips = document.querySelectorAll('#ppu-fps-s .ppu-btn');
    fpsChips.forEach(function (b) {
      b.addEventListener('click', function () {
        var v = Number(b.getAttribute('data-v'));
        ui.cfg.cap = v;
        doFps(v);
        save();
      });
    });
    e.fps.addEventListener('input', function () {
      ui.cfg.cap = Number(e.fps.value);
      doFps(ui.cfg.cap);
      save();
    });

    wireGrid('ppu-q', function (k) { run('qualityPreset', k); cfgMark('ppu-q', k); });
    wireGrid('ppu-dpr', function (v) { var n = Number(v); ui.cfg.dpr = n; run('dpr', n); cfgDpr(); save(); });
    wireGrid('ppu-msaa', function (v) { run('msaa', Number(v)); });
    wireGrid('ppu-fxaa', function (v) { run('fxaa', v === '1'); });
    wireGrid('ppu-shadow', function (v) { run('setShadowQuality', Number(v)); });
    wireGrid('ppu-mshadow', function (v) { run('setModelShadow', v === '1'); });
    wireGrid('ppu-ol', function (v) {
      var on = v === '1';
      run('setOutline', on, '{"r":0.03,"g":0.03,"b":0.03}', 1.5);
      document.querySelectorAll('#ppu-ol .ppu-btn').forEach(function (b2) {
        b2.classList.toggle('ppu-on', b2.getAttribute('data-v') === v);
      });
      ui.cfg.ol = on;
      save();
    });
    // AutoGuard wiring
    wireGrid('ppu-guard', function (v) {
      ui.cfg.guard = v === '1';
      GUARD.samples = [];
      if (ui.cfg.guard) { run('dpr', DPR_RUNGS[GUARD.rung]); }
      document.querySelectorAll('#ppu-guard .ppu-btn').forEach(function (b2) {
        b2.classList.toggle('ppu-on', b2.getAttribute('data-v') === v);
      });
      save();
    });
    wireGrid('ppu-guard-target', function (v) {
      ui.cfg.guardTarget = Number(v);
      save();
    });
    wireGrid('ppu-tone', function (v) { run('setToneMappingStyle', v); });

    /* LOOKS */
    wireGrid('ppu-flt', function (k) { run('applyFilterPreset', k); });
    wireGrid('ppu-lit', function (k) { run('applyLightPreset', k); });
    wireGrid('ppu-look', function (k) { run('setLookPreset', k); });
    wireGrid('ppu-sty', function (k) {
      run('setStylizedPreset', k);
      // the stylized presets also flip image-processing knobs; refresh those chips
      try { refreshFxState(); } catch (e) {}
    });
    wireGrid('ppu-sky', function (k) { run('sky', k); });
    wireGrid('ppu-grd', function (k) { run('ground', k); });

    /* PHYSICS */
    ui.phy = { phys: ui.cfg.phys !== false, skirt: Number(ui.cfg.skirt) || 0, weight: 'all' };
    var PHY = ui.phy;
    wireGrid('ppu-phys', function (v) {
      PHY.phys = v === '1';
      ui.cfg.phys = PHY.phys;
      run('physics', PHY.phys);
      run('setPhysicsWeight', 'all', PHY.phys ? 1 : 0);
      syncSkirt();
      save();
    });
    wireGrid('ppu-skirt', function (v) {
      PHY.skirt = Number(v);
      ui.cfg.skirt = PHY.skirt;
      syncSkirt();
      save();
    });
    function syncSkirt() {
      if (PHY.phys) run('setSkirtStability', PHY.skirt);
      else run('setSkirtStability', 0);
    }
    wireGrid('ppu-physw', function (g) {
      PHY.weight = g;
      run('setPhysicsWeight', g, g === 'all' ? 1 : 0.6);
    });
    g('ppu-physw-off').addEventListener('click', function () {
      run('setPhysicsWeight', 'all', 0);
      PHY.weight = 'all';
    });
    g('ppu-phys-reset').addEventListener('click', function () {
      run('physicsReset');
      toast('Physics reset');
    });

    /* CAMERA & SCENE */
    wireGrid('ppu-gsh', function (v) { run('groundShadow', v === '1'); });
    var FOG = { on: false };
    wireGrid('ppu-fog', function (v) {
      FOG.on = v === '1';
      run('fog', FOG.on, 0.2);
    });
    var expEl = g('ppu-exp'), expV = g('ppu-exp-v');
    if (expEl) expEl.addEventListener('input', function () {
      var v = Number(expEl.value);
      run('exposure', v);
      if (expV) expV.textContent = v.toFixed(2);
    });
    wireGrid('ppu-rot', function (v) { run('autoRotate', v === '1'); });
    g('ppu-cam-reset').addEventListener('click', function () { run('resetCamera'); });
    g('ppu-gizmo').addEventListener('click', function () {
      var on = !ui.gizmoOn;
      ui.gizmoOn = on;
      run('gizmo', on ? 'move' : 'off');
    });
    g('ppu-wire').addEventListener('click', function () {
      var on = !ui.wireOn;
      ui.wireOn = on;
      run('wireframe', on);
    });

    var fxmap = { ssao: null, bloom: null, dof: null, mblur: null, vol: null, flare: null,
                  chroma: null, vign: null, grain: null, sharpen: null, ssr: null, gmirror: null, glow: null };
    document.querySelectorAll('#ppu-fx .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        fxApply(k, on);
      });
    });

    document.querySelectorAll('#ppu-sfx .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-v');
        var on = !b.classList.contains('ppu-on');
        b.classList.toggle('ppu-on', on);
        sfxEnable(id, on);
      });
    });
    /* ---- Character FX wiring ---- */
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

    /* ---- Facial / Lip-sync wiring ---- */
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
        case 'emo-love': run('expressionPreset','smile'); run('morph','smile',0.7); run('applyFilterPreset','soft'); break;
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
    });
    var _origRefreshStats = refreshStats;
    refreshStats = function(force) {
      _origRefreshStats(force);
      blinkTick();
    };

    /* ---- Background & Lyrics wiring ---- */
    // Background
    wireGrid('ppu-bg', function (v) { safe(function() { window.__MMDplus.setBgMode(v); }); });
    slide('ppu-bg-op', 'ppu-bg-op-v', 0, function (n) { run('setBgOpacity', n / 100); });
    g('ppu-bg-pick').addEventListener('click', function () { pickFile('image/*', function (data) { run('setBgImage', data); }); });
    g('ppu-bg-vid-pick').addEventListener('click', function () { pickFile('video/*', function (data) { run('setBgVideo', data); }); });
    g('ppu-bg-clear').addEventListener('click', function () { run('clearBg'); });

    // Lyrics
    slide('ppu-lyrics', 'ppu-lyrics-v', 0, function (n) { run('setLyricsProgress', n / 100); });
    g('ppu-lyrics-set').addEventListener('click', function () { setLyricsEditor(true); });
    g('ppu-lyrics-ok').addEventListener('click', function () { setLyricsEditor(false, true); });
    g('ppu-lyrics-cancel').addEventListener('click', function () { setLyricsEditor(false, false); });
    g('ppu-lyrics-clear').addEventListener('click', function () {
      setLyricsEditor(false, false);
      run('clearLyrics');
      var ta = g('ppu-lyrics-ta'); if (ta) ta.value = '';
    });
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
    /* In-panel multiline lyrics editor (replaces window.prompt, broken in Android WebView) */
    function setLyricsEditor(open, apply) {
      var ed = g('ppu-lyrics-editor'), ta = g('ppu-lyrics-ta');
      var bSet = g('ppu-lyrics-set'), bOk = g('ppu-lyrics-ok'), bCancel = g('ppu-lyrics-cancel');
      if (!ed || !ta || !bSet || !bOk || !bCancel) return;
      if (open) {
        ta.value = window.__MMDplusLyricsCache || '';
        ed.style.display = '';
        bSet.style.display = 'none';
        bOk.style.display = '';
        bCancel.style.display = '';
        try { ta.focus(); } catch (e) {}
        return;
      }
      if (apply) {
        var text = ta.value || '';
        window.__MMDplusLyricsCache = text;
        if (text.trim()) run('setLyrics', text);
        else run('clearLyrics');
      }
      ed.style.display = 'none';
      bSet.style.display = '';
      bOk.style.display = 'none';
      bCancel.style.display = 'none';
    }
    /* ---- Camera Path wiring ---- */
    g('ppu-record-camera').addEventListener('click', function () { run('recordCameraPath'); });
    g('ppu-camera-path').addEventListener('click', function () { run('cameraPathKeyframes'); });

    /* ---- Export & Recording wiring ---- */
    g('ppu-screenshot').addEventListener('click', function () { run('screenshot'); });
    g('ppu-delayed-shot').addEventListener('click', function () { run('delayedShot', 3); });
    g('ppu-record-start').addEventListener('click', function () { run('recordStart'); });
    g('ppu-record-stop').addEventListener('click', function () { run('recordStop'); });
    g('ppu-export-model').addEventListener('click', function () { run('exportModel'); });
    g('ppu-export-settings').addEventListener('click', function () { run('exportSettings'); });
    slide('ppu-vol', 'ppu-vol-v', 0, function (n) { run('volume', n / 100); });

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

    // RAM controls
    var ramAuto = false; ui.ramAuto = ramAuto; ui.ramDirty = 0;
    function markRamBtn() {
      var b = g('ppu-ram-auto');
      if (b) { b.textContent = 'Auto-clean: ' + (ui.ramAuto ? 'ON' : 'OFF'); b.classList.toggle('ppu-on', !!ui.ramAuto); }
    }
    markRamBtn();
    g('ppu-ram-clean').addEventListener('click', function () { ramClean(); refreshStats(true); });
    g('ppu-ram-auto').addEventListener('click', function () { ui.ramAuto = !ui.ramAuto; markRamBtn(); });

    g('ppu-sfx-open').addEventListener('click', function () { sfxOpen(); });
    // PC Look: one tap stages the MME-style chain + native film grade
    wireGrid('ppu-pclook', function (v) {
      applyPCLook(v === '1');
      document.querySelectorAll('#ppu-pclook .ppu-btn').forEach(function (b2) {
        b2.classList.toggle('ppu-on', b2.getAttribute('data-v') === v);
      });
    });
    function applyPCLook(on) {
      safe(function () {
        if (!window.ShaderFX) return;
        ['bloomSoft', 'filmGrade'].forEach(function (id) {
          window.ShaderFX.enable(id, on);
          if (on) { window.ShaderFX.setParam(id, 'strength', 0.8); }
        });
        window.ShaderFX.enable('tonemap', on);
      });
      // native film grading to match
      if (on) {
        run('setToneMappingStyle', 'film');
        run('bloom', true, 0.28);
        run('setSharpen', true, 0.25);
      } else {
        run('setToneMappingStyle', 'neutral');
        run('bloom', false, 0.4);
        run('setSharpen', false, 0.3);
      }
      // mirror ShaderFX enabled state onto the MME chips
      safe(function () {
        if (!window.ShaderFX) return;
        var on = {};
        window.ShaderFX.list().forEach(function (x) { on[x.id] = !!x.enabled; });
        document.querySelectorAll('#ppu-sfx .ppu-btn').forEach(function (b) {
          b.classList.toggle('ppu-on', !!on[b.getAttribute('data-v')]);
        });
      });
    }
    g('ppu-sfx-alloff').addEventListener('click', function () {
      document.querySelectorAll('#ppu-sfx .ppu-btn').forEach(function (b) { b.classList.remove('ppu-on'); });
      safe(function () { if (window.ShaderFX) window.ShaderFX.list().forEach(function (x) { window.ShaderFX.enable(x.id, false); }); });
    });

    // drag to dismiss: grabber swipe down
    var startY = 0, moved = false;
    g('ppu-grab').addEventListener('pointerdown', function (ev) { startY = ev.clientY; moved = false; });
    g('ppu-grab').addEventListener('pointermove', function (ev) {
      if (startY && ev.clientY - startY > 60) { moved = true; toggle(); startY = 0; }
    });
    g('ppu-grab').addEventListener('pointerup', function () { startY = 0; });
  }

  /* Range-slider helper: reads .value, shows a label, calls fn(number, rawString). */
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

  function wireGrid(sel, fn, multi) {
    var bs = document.querySelectorAll('#' + sel + ' .ppu-btn');
    bs.forEach(function (b) {
      b.addEventListener('click', function () {
        if (!multi) bs.forEach(function (x) { x.classList.toggle('ppu-on', x === b); });
        fn(b.getAttribute('data-v'), b);
      });
    });
  }

  function toggle() {
    var e = ui.els;
    var open = !e.sheet.classList.contains('ppu-open');
    e.sheet.classList.toggle('ppu-open', open);
    ui.cfg.open = open;
    save();
    if (open) { syncAll(); refreshStats(true); }
  }

  /* ------------------------------------------------------------------ * actions */
  function run(name) {
    var a = Array.prototype.slice.call(arguments, 1);
    return safe(function () { var A = api(); if (!A) return null; var f = A[name]; if (typeof f !== 'function') return null; return f.apply(A, a); });
  }
  function cfgMark(sel, val) {
    document.querySelectorAll('#' + sel + ' .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', b.getAttribute('data-v') === String(val));
    });
  }
  function doFps(v) {
    run('setFpsCap', v);
    var e = ui.els;
    e.fpsv.textContent = v > 0 ? v + ' FPS' : 'Unlimited';
    e.fps.value = Math.max(15, Math.min(240, v));
    document.querySelectorAll('#ppu-fps-s .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === v);
    });
  }
  function cfgDpr() {
    cfgMark('ppu-dpr', ui.cfg.dpr);
  }

  var FXST = { ssao:false, bloom:false, dof:false, mblur:false, vol:false, flare:false,
               chroma:false, vign:false, grain:false, sharpen:false, ssr:false, gmirror:false, glow:false };
  function fxApply(k, on) {
    FXST[k] = on;
    try {
      switch (k) {
        case 'ssao': run('setSSAO', on, on ? 0.75 : 0); break;
        case 'bloom': run('bloom', on, 0.4); break;
        case 'dof': run('setDOF', on, on ? 12 : 10, on ? 1.2 : 0.5); break;
        case 'mblur': run('setMotionBlur', on, 0.3); break;
        case 'vol': run('setVolumetricLight', on, 0.3); break;
        case 'flare': run('setLensFlare', on, 0.3); break;
        case 'chroma': run('setChromaticAberration', on, 0.004); break;
        case 'vign': run('setVignette', on, 0.3); break;
        case 'grain': run('setGrain', on, 0.08); break;
        case 'sharpen': run('setSharpen', on, 0.4); break;
        case 'ssr': run('setSSR', on, 'mid'); break;
        case 'gmirror': run('setGroundMirror', on); break;
        case 'glow': run('setAgX', on, 0.5); break;
      }
    } catch (e) {}
  }

  function sfxEnable(id, on) {
    safe(function () {
      if (!window.ShaderFX) return;
      window.ShaderFX.enable(id, on);
      if (on) {
        // nicer defaults per effect
        try {
          switch (id) {
            case 'bloomSoft': window.ShaderFX.setParam(id, 'threshold', 0.62); window.ShaderFX.setParam(id, 'strength', 0.75); break;
            case 'filmGrade': window.ShaderFX.setParam(id, 'saturation', 1.08); window.ShaderFX.setParam(id, 'vignette', 0.22); break;
            case 'tonemap': window.ShaderFX.setParam(id, 'mix', 0.85); break;
          }
        } catch (e2) {}
      }
    });
  }
  function sfxOpen() { safe(function () { window.ShaderFX && window.ShaderFX.open(); }); }

  /* ------------------------------------------------------------------ * sync */
  function syncAll() {
    var c = ui.cfg;
    doFps(c.cap);
    cfgDpr();
    var e = ui.els;
    e.pill.classList.toggle('ppu-hot', false);
    // AutoGuard chips
    document.querySelectorAll('#ppu-guard .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', b.getAttribute('data-v') === (c.guard ? '1' : '0'));
    });
    document.querySelectorAll('#ppu-guard-target .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === (Number(c.guardTarget) || 90));
    });
    if (c.ol) cfgMark('ppu-ol', 1);
    // physics state (persisted via cfg), chip index 1=ON when phys is true
    var phOn = ui.cfg.phys !== false;
    if (ui.phy) ui.phy.phys = phOn;
    document.querySelectorAll('#ppu-phys .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', b.getAttribute('data-v') === (phOn ? '1' : '0'));
    });
    document.querySelectorAll('#ppu-skirt .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === (Number(ui.cfg.skirt) || 0));
    });
    // reflect native state
    refreshFxState();
  }

  /* ------------------------------------------------------------------ * stats */
  var last = { time: 0 };
  function startStats() {
    if (ui.statsTimer) return;
    ui.statsTimer = setInterval(function () {
      try { refreshStats(false); } catch (e) {}
      try { if (ui.cfg.guard) guardTick(); } catch (e2) {}
      try { ramTick(); } catch (e3) {}
    }, 700);
  }
  function refreshStats(force) {
    var now = performance.now();
    if (!force && now - last.time < 550) return;
    last.time = now;
    var p = run('perf');
    if (p && typeof p === 'string') {
      try {
        var o = JSON.parse(p);
        var e = ui.els;
        e.live.textContent = Math.round(o.fps || 0);
        e.draw.textContent = o.activeMeshes || 0;
        e.tris.textContent = (o.triangles ? (o.triangles / 1000).toFixed(0) + 'k' : '--');
        if (e.mesh && o.activeMeshes != null) e.mesh.textContent = o.activeMeshes;
      } catch (e2) {}
    }
    // memory readout
    safe(function () {
      var m = g('ppu-mem');
      if (!m) return;
      var parts = [];
      try {
        var eng = window.__MMD && window.__MMD.engine;
        if (eng && eng.getLoadedTexturesCache) parts.push('textures ' + eng.getLoadedTexturesCache().length);
      } catch (e) {}
      try {
        if (performance.memory) parts.push('heap ' + Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB');
      } catch (e) {}
      try {
        var gl = window.__MMD && window.__MMD.engine && (window.__MMD.engine._gl || window.__MMD.engine._glctx);
        if (gl && gl.getParameter) {
          var MB = 1048576;
          var rt = gl.getParameter(gl.RENDERER) || '';
          parts.push(String(rt).slice(0, 24));
        }
      } catch (e) {}
      m.textContent = parts.join('  |  ') || 'GPU stats unavailable';
    });
  }

  /* Periodic RAM hygiene: when the JS heap grows past its baseline or the texture
     cache accumulates dead entries, free what is no longer referenced. */
  var RAMB = { baseline: 0, last: 0 };
  function ramTick() {
    if (!ui.ramAuto) return;
    var now = performance.now();
    if (now - RAMB.last < 20000) return;   // at most one sweep every 20s
    RAMB.last = now;
    try {
      var eng = window.__MMD && window.__MMD.engine;
      if (!eng || !eng.getLoadedTexturesCache) return;
      var cache = eng.getLoadedTexturesCache();
      var scene = window.__MMD.scene;
      var alive = {};
      try { if (scene && scene.textures) scene.textures.forEach(function (t) { if (t) alive[t.uniqueId] = 1; }); } catch (e) {}
      var dead = 0;
      for (var i = 0; i < cache.length; i++) { var t = cache[i]; if (t && !alive[t.uniqueId]) dead++; }
      if (dead > 8) ramClean();
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ * boot */
  // Exposed for the bundle's boot path (called right after the engine is ready).
  window.__installPlusUi = function () {
    try {
      if (!window.__plusUiMounted) { install(); window.__plusUiMounted = true; }
      else syncAll();
    } catch (e) { /* ignore */ }
    return true;
  };

  // Auto-install if running outside the bundle boot path (browser preview / standalone).
  function __auto() { try { if (!window.__plusUiMounted) window.__installPlusUi(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __auto);
  else __auto();
})();
