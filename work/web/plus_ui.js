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
    var d = { cap: 90, dpr: 1, open: false, guard: false, guardTarget: 90 };
    try { var raw = localStorage.getItem(LS); if (raw) { var o = JSON.parse(raw); if (o) d = o; } } catch (e) {}
    ui.cfg = d;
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

  /* ------------------------------------------------------------------ */
  function install() {
    if (typeof document === 'undefined' || !document.body) return false;
    loadCfg();
    css();
    build();
    wire();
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
      '#ppu-wrap{position:fixed;z-index:' + Z + ';left:10px;right:10px;bottom:10px;margin:0 auto;max-width:560px;pointer-events:none}',
      '#ppu-pill{pointer-events:auto;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;margin-left:auto;width:auto;border-radius:22px;',
      'border:1px solid rgba(130,145,255,.6);background:rgba(12,15,28,.9);color:#eef;font:700 12.5px/1 system-ui,sans-serif;',
      'box-shadow:0 4px 18px rgba(0,0,0,.5);touch-action:manipulation}',
      '#ppu-pill .ppu-dot{width:8px;height:8px;border-radius:50%;background:#7c86ff;box-shadow:0 0 8px #7c86ff}',
      '#ppu-pill.ppu-hot .ppu-dot{background:#ffd166;box-shadow:0 0 8px #ffd166}',
      '#ppu-sheet{pointer-events:auto;display:none;flex-direction:column;max-height:76vh;margin-top:8px;border-radius:20px 20px 18px 18px;',
      'border:1px solid rgba(130,145,255,.45);background:rgba(13,16,30,.97);color:#e6e9ff;font:13px/1.4 system-ui,sans-serif;',
      'box-shadow:0 -8px 40px rgba(0,0,0,.7);backdrop-filter:blur(10px);overflow:hidden}',
      '#ppu-sheet.ppu-open{display:flex}',
      '#ppu-grab{height:22px;flex:none;cursor:pointer;display:flex;align-items:center;justify-content:center}',
      '#ppu-grab::before{content:"";width:44px;height:5px;border-radius:3px;background:rgba(160,170,230,.5)}',
      '#ppu-body{overflow-y:auto;padding:2px 14px 16px;-webkit-overflow-scrolling:touch}',
      '.ppu-sec{margin-top:12px}',
      '.ppu-sec>h4{margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:#8f97c2}',
      '.ppu-row{display:flex;align-items:center;gap:10px;margin:6px 0;flex-wrap:wrap}',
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
      row([
        '<input id="ppu-fps" class="ppu-slider" type="range" min="15" max="240" step="5">',
        '<span class="ppu-val" id="ppu-fps-v"></span>'
      ].join('')) +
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
        btns([['aces','ACES'],['neutral','Neutral'],['off','Off']], 'ppu-tone', null).innerHTML +
      '</div></div>'
    ));

    /* --- ShaderFX (MME-style post chain) --- */
    body.appendChild(sec('MME POST (SHADERFX)',
      '<div class="ppu-hint">MME-style GLSL post chain. Tap a chip to toggle; the FX panel has detailed sliders.</div>' +
      '<div class="ppu-row"><div class="ppu-g" id="ppu-sfx">' +
        btns([
          ['bloomSoft','Soft Bloom'],['crossFilter','Star Cross'],['filmGrade','Film Grade'],
          ['tonemap','ACES'],['chroma','Chroma'],['grain','Grain'],['crt','CRT'],
          ['outline','Outline'],['hsv','HSV']
        ], 'ppu-sfx', null).innerHTML +
      '</div></div>' +
      '<div class="ppu-row"><div class="ppu-g">' +
        '<button type="button" class="ppu-btn" id="ppu-sfx-open">Open FX panel</button>' +
        '<button type="button" class="ppu-btn" id="ppu-sfx-alloff">All off</button>' +
      '</div></div>'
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
      run('setOutline', v === '1' ? '{"r":0.03,"g":0.03,"b":0.03}' : 'false', 1.5);
      ui.cfg.ol = v === '1';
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
    wireGrid('ppu-guard-t', function (v) {
      ui.cfg.guardTarget = Number(v);
      save();
    });
    wireGrid('ppu-tone', function (v) { run('setToneMappingStyle', v); });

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
    g('ppu-sfx-open').addEventListener('click', function () { sfxOpen(); });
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

  function wireGrid(sel, fn) {
    document.querySelectorAll('#' + sel + ' .ppu-btn').forEach(function (b) {
      b.addEventListener('click', function () {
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
    document.querySelectorAll('#ppu-guard-t .ppu-btn').forEach(function (b) {
      b.classList.toggle('ppu-on', Number(b.getAttribute('data-v')) === (Number(c.guardTarget) || 90));
    });
    if (c.ol) cfgMark('ppu-ol', 1);
    // reflect native state
    safe(function () {
      var st = run('fxState');
      if (st && typeof st === 'string') {
        try {
          var o = JSON.parse(st);
          if (o && typeof o === 'object') {
            ['ssao','bloom','dof','mblur','vol','flare','chroma','vign','grain','sharpen','ssr','gmirror'].forEach(function (k) {
              if (k in o) { var v = !!o[k]; FXST[k] = v; var b = document.querySelector('#ppu-fx .ppu-btn[data-v="'+k+'"]'); if (b) b.classList.toggle('ppu-on', v); }
            });
          }
        } catch (e2) {}
      }
    });
  }

  /* ------------------------------------------------------------------ * stats */
  var last = { time: 0 };
  function startStats() {
    if (ui.statsTimer) return;
    ui.statsTimer = setInterval(function () {
      try { refreshStats(false); } catch (e) {}
      try { if (ui.cfg.guard) guardTick(); } catch (e2) {}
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
      } catch (e2) {}
    }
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { install(); });
  } else {
    if (document.body) install(); else document.addEventListener('DOMContentLoaded', function () { install(); });
  }
})();
