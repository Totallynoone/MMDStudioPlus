function __installFpsUi(){
  if(__fpsUi)return __fpsUi;
  if(typeof document===`undefined`||!document.body||!document.head)return null;
  let doc=document;
  if(!doc.getElementById(`mmd-fps-style`)){
    let st=doc.createElement(`style`);st.id=`mmd-fps-style`;
    st.textContent=`#mmd-fps-ui{position:fixed;top:100px;top:calc(env(safe-area-inset-top,0px) + 100px);right:10px;z-index:2147483000;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#eef0ff;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#mmd-fps-ui *{box-sizing:border-box}
#mmd-fps-pill{pointer-events:auto;height:34px;padding:0 12px;border-radius:17px;border:1px solid rgba(142,146,255,.55);background:rgba(14,17,32,.84);color:#eef0ff;font-family:inherit;font-size:12.5px;font-weight:700;letter-spacing:.2px;display:flex;align-items:center;gap:7px;box-shadow:0 2px 10px rgba(0,0,0,.35);touch-action:manipulation;cursor:pointer}
#mmd-fps-pill .mmd-dot{width:7px;height:7px;border-radius:50%;background:#7c86ff;box-shadow:0 0 6px #7c86ff}
#mmd-fps-pill.mmd-inf .mmd-dot{background:#ffd166;box-shadow:0 0 6px #ffd166}
#mmd-fps-panel{pointer-events:auto;display:none;width:252px;padding:12px;border-radius:16px;border:1px solid rgba(130,135,220,.45);background:rgba(15,18,34,.95);box-shadow:0 10px 28px rgba(0,0,0,.55)}
#mmd-fps-panel.mmd-open{display:block}
.mmd-fps-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:4px}
.mmd-fps-title{font-size:13px;font-weight:700;color:#f2f3ff}
.mmd-fps-live{font-size:11px;color:#8f97c2;font-variant-numeric:tabular-nums}
.mmd-fps-big{display:flex;align-items:baseline;gap:6px;margin:2px 0 6px}
.mmd-fps-num{font-size:24px;font-weight:800;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
.mmd-fps-unit{font-size:11px;color:#98a0cc}
#mmd-fps-range{-webkit-appearance:none;appearance:none;width:100%;height:26px;margin:0;background:transparent;touch-action:none;accent-color:#7c86ff}
#mmd-fps-range::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#5b63e8,#9b7cff)}
#mmd-fps-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;margin-top:-7px;border-radius:50%;background:#fff;border:3px solid #7c86ff;box-shadow:0 1px 5px rgba(0,0,0,.45)}
.mmd-fps-ticks{display:flex;justify-content:space-between;font-size:10px;color:#7e86b0;margin:-2px 2px 8px}
.mmd-fps-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.mmd-fps-chip{height:28px;border-radius:9px;border:1px solid rgba(120,126,200,.35);background:rgba(38,43,74,.75);color:#cfd4ff;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;padding:0}
.mmd-fps-chip.mmd-on{background:#6f78ff;border-color:#8d95ff;color:#fff;box-shadow:0 2px 8px rgba(111,120,255,.35)}
.mmd-fps-hint{margin-top:8px;font-size:10.5px;line-height:1.45;color:#858db8}
.mmd-fps-sub{margin-top:10px;font-size:10.5px;font-weight:700;letter-spacing:.3px;color:#9aa2c8;text-transform:none}
.mmd-q-grid,.mmd-dpr-grid,.mmd-rec-grid{margin-top:6px}
.mmd-q-grid{grid-template-columns:repeat(4,1fr)}
.mmd-dpr-grid{grid-template-columns:repeat(5,1fr)}
.mmd-rec-grid{grid-template-columns:repeat(3,1fr)}`;
    doc.head.appendChild(st);
  }
  let root=doc.createElement(`div`);root.id=`mmd-fps-ui`;
  let pill=doc.createElement(`button`);pill.id=`mmd-fps-pill`;pill.type=`button`;pill.setAttribute(`aria-label`,`FPS limit`);
  pill.innerHTML=`<span class="mmd-dot"></span><span id="mmd-fps-pill-text">FPS 75</span>`;
  let panel=doc.createElement(`div`);panel.id=`mmd-fps-panel`;
  panel.innerHTML=[
    `<div class="mmd-fps-head"><span class="mmd-fps-title">FPS limit</span><span class="mmd-fps-live" id="mmd-fps-live">Live -- FPS</span></div>`,
    `<div class="mmd-fps-big"><span class="mmd-fps-num" id="mmd-fps-num">75</span><span class="mmd-fps-unit" id="mmd-fps-unit">FPS</span></div>`,
    `<input id="mmd-fps-range" type="range" min="15" max="120" step="5" value="75" aria-label="FPS limit">`,
    `<div class="mmd-fps-ticks"><span>15</span><span>120</span></div>`,
    `<div class="mmd-fps-grid">`,
    `<button type="button" class="mmd-fps-chip" data-fps="30">30</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="45">45</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="60">60</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="75">75</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="90">90</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="100">100</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="120">120</button>`,
    `<button type="button" class="mmd-fps-chip" data-fps="0">Unlimited</button>`,
    `</div>`,
    `<div class="mmd-fps-sub">Quality preset</div>`,`<div class="mmd-fps-grid mmd-q-grid">`,...[[`low`,`Low`],[`mid`,`Medium`],[`high`,`High`],[`ultra`,`Ultra`]].map(([k,l])=>`<button type="button" class="mmd-fps-chip mmd-q" data-q="${k}">${l}</button>`),`</div>`,`<div class="mmd-fps-sub">Resolution (DPR)</div>`,`<div class="mmd-fps-grid mmd-dpr-grid">`,...[[`0.75`,`75%`],[`0.85`,`85%`],[`1`,`100%`],[`1.5`,`150%`],[`2`,`200%`]].map(([v,l])=>`<button type="button" class="mmd-fps-chip mmd-dpr" data-dpr="${v}">${l}</button>`),`</div>`,`<div class="mmd-fps-sub">Record quality</div>`,`<div class="mmd-fps-grid mmd-rec-grid">`,...[[`1`,`Standard`],[`1.5`,`High`],[`2.5`,`Max`]].map(([v,l])=>`<button type="button" class="mmd-fps-chip mmd-rec" data-rec="${v}">${l}</button>`),`</div>`,`<div class="mmd-fps-hint">Applies instantly · A low cap saves battery, high or unlimited suits export</div>`
  ].join(``);
  root.appendChild(pill);root.appendChild(panel);
  doc.body.appendChild(root);
  let range=panel.querySelector(`#mmd-fps-range`);
  let live=panel.querySelector(`#mmd-fps-live`);
  let num=panel.querySelector(`#mmd-fps-num`);
  let unit=panel.querySelector(`#mmd-fps-unit`);
  let pillText=pill.querySelector(`#mmd-fps-pill-text`);
  let chips=Array.from(panel.querySelectorAll(`.mmd-fps-chip`));
  __fpsUi={root,pill,panel,range,live,num,unit,pillText,chips};
  pill.addEventListener(`click`,e=>{e.stopPropagation();__fpsUiToggle()});
  range.addEventListener(`input`,()=>{let v=Number(range.value);if(isFinite(v))__fpsUiApply(v)});
  for(let c of chips)c.addEventListener(`click`,e=>{e.stopPropagation();let v=Number(c.getAttribute(`data-fps`));if(isFinite(v))__fpsUiApply(v)});
  let __qMark=(sel,attr,val)=>{for(let c of panel.querySelectorAll(sel))c.classList.toggle(`mmd-on`,String(c.getAttribute(attr))===String(val))};
  __fpsUi.lastQuality=(()=>{try{let v=localStorage.getItem(`mmd_quality_last`);return v||``}catch{return``}})();
  __qMark(`.mmd-q`,`data-q`,__fpsUi.lastQuality);
  __fpsUi.lastDpr=(()=>{try{return Number(localStorage.getItem(`mmd_dpr_last`))||0}catch{return 0}})();
  __qMark(`.mmd-dpr`,`data-dpr`,__fpsUi.lastDpr);
  for(let c of panel.querySelectorAll(`.mmd-q`))c.addEventListener(`click`,e=>{e.stopPropagation();let k=c.getAttribute(`data-q`);try{window.MMDAPI&&window.MMDAPI.qualityPreset(k);localStorage.setItem(`mmd_quality_last`,k)}catch{}__qMark(`.mmd-q`,`data-q`,k)});
  for(let c of panel.querySelectorAll(`.mmd-dpr`))c.addEventListener(`click`,e=>{e.stopPropagation();let v=Number(c.getAttribute(`data-dpr`));if(!isFinite(v))return;try{window.MMDAPI&&window.MMDAPI.dpr(v);localStorage.setItem(`mmd_dpr_last`,String(v))}catch{}__qMark(`.mmd-dpr`,`data-dpr`,v)});
  __fpsUi.lastRec=(()=>{try{return Number(localStorage.getItem(`mmd_rec_quality`))||1}catch{return 1}})();
  __qMark(`.mmd-rec`,`data-rec`,__fpsUi.lastRec);
  for(let c of panel.querySelectorAll(`.mmd-rec`))c.addEventListener(`click`,e=>{e.stopPropagation();let v=Number(c.getAttribute(`data-rec`));if(!isFinite(v)||v<=0)return;try{localStorage.setItem(`mmd_rec_quality`,String(v))}catch{}__qMark(`.mmd-rec`,`data-rec`,v)});
  let stop=e=>{e.stopPropagation()};
  for(let ev of [`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`touchstart`,`touchmove`,`touchend`,`mousedown`,`mousemove`,`mouseup`,`wheel`,`click`])root.addEventListener(ev,stop,{passive:true});
  doc.addEventListener(`pointerdown`,e=>{if(__fpsUi&&__fpsUi.panel.classList.contains(`mmd-open`)&&!__fpsUi.root.contains(e.target))__fpsUiToggle(false)},true);
  __fpsUiSync(__fpsCapNow());
  return __fpsUi;
}