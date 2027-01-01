/*
 * ShaderFX for MMD Studio (mod) — MME-style custom post-processing
 * ----------------------------------------------------------------
 * Adds a GLSL effect chain (like Windows MikuMikuEffect .fx post effects)
 * to the Babylon.js renderer inside MMD Studio:
 *   - 9 built-in effects (bloom, star cross, film grade, ACES tonemap,
 *     chromatic aberration, film grain, CRT, depth outline, HSV shift)
 *   - user effects written as .glsl files in /storage/emulated/0/MMDStudio/Shaders/
 *   - in-app floating FX panel: toggles, live sliders, add/remove user shaders
 *   - persistence via localStorage, console API via window.ShaderFX
 *
 * Contract for user .glsl files (fragment shader, Babylon post-process):
 *   varying vec2 vUV;  uniform sampler2D textureSampler;  -> write gl_FragColor
 * Header metadata (all optional):
 *   // @name <display name>
 *   // @param <uniform> <Label> <default> <min> <max> [step]
 *   // @param <uniform.x|y|z|w> ...   (per component of vec2/3/4)
 *   // @off                           (loaded disabled)
 * Undeclared float/vec uniforms get auto sliders.
 *
 * Requires the companion index-bundle patch that exposes window.__MMD.
 */
(function () {
  'use strict';

  var LS_KEY = 'mmd_fx_v1';
  var SHADER_DIR = '/storage/emulated/0/MMDStudio/Shaders';
  var Z = 2147483000;

  /* ------------------------------------------------------------------ *
   * Built-in effects (GLSL ES 1.00, Babylon post-process fragment)
   * ------------------------------------------------------------------ */

  var GLSL_HEAD = 'precision highp float;\nvarying vec2 vUV;\nuniform sampler2D textureSampler;\n';
  var PACK = [
    'vec4 fxPack(float d){const vec4 b=vec4(255.0*255.0*255.0,255.0*255.0,255.0,1.0);const vec4 m=vec4(0.0,1.0/255.0,1.0/255.0,1.0/255.0);vec4 r=fract(d*b);r-=r.xxyz*m;return r;}',
    'float fxUnpack(vec4 c){const vec4 b=vec4(255.0*255.0*255.0,255.0*255.0,255.0,1.0)/(255.0*255.0*255.0);return dot(c,b);}'
  ].join('\n');

  var BUILTINS = [
    {
      id: 'bloomSoft', name: 'Soft Bloom',
      desc: 'Dual-ring radial bloom (Diffusion-style)',
      params: [
        { k: 'threshold', label: 'Threshold', min: 0, max: 1.5, step: 0.01, def: 0.62 },
        { k: 'strength', label: 'Strength', min: 0, max: 3, step: 0.01, def: 0.75 },
        { k: 'radius', label: 'Radius', min: 0.5, max: 10, step: 0.1, def: 2.8 }
      ],
      uniforms: ['u_threshold', 'u_strength', 'u_radius', 'u_texel'],
      glsl:
        'uniform float u_threshold;uniform float u_strength;uniform float u_radius;uniform vec2 u_texel;\n' +
        'float lum(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}\n' +
        'vec3 tap(vec2 uv){vec3 s=texture2D(textureSampler,uv).rgb;float w=smoothstep(u_threshold,u_threshold+0.28,lum(s));return s*w;}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec2 r=u_texel*u_radius;\n' +
        '  vec3 acc=vec3(0.0);\n' +
        '  for(int i=0;i<8;i++){\n' +
        '    float a=6.2831853*float(i)/8.0;\n' +
        '    vec2 d=vec2(cos(a),sin(a));\n' +
        '    acc+=tap(vUV+d*r)+tap(vUV+d*r*2.0);\n' +
        '  }\n' +
        '  acc/=16.0;\n' +
        '  gl_FragColor=vec4(c.rgb+acc*u_strength,c.a);\n' +
        '}'
    },
    {
      id: 'crossFilter', name: 'Star Cross',
      desc: 'Cross Filter-style light streaks',
      params: [
        { k: 'threshold', label: 'Threshold', min: 0, max: 1.5, step: 0.01, def: 0.72 },
        { k: 'strength', label: 'Strength', min: 0, max: 2, step: 0.01, def: 0.45 },
        { k: 'spread', label: 'Spread', min: 1, max: 16, step: 0.5, def: 6 }
      ],
      uniforms: ['u_threshold', 'u_strength', 'u_spread', 'u_texel'],
      glsl:
        'uniform float u_threshold;uniform float u_strength;uniform float u_spread;uniform vec2 u_texel;\n' +
        'float lum(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}\n' +
        'vec3 streak(vec2 uv,vec2 dir){\n' +
        '  vec3 acc=vec3(0.0);float w=1.0;vec2 o=vec2(0.0);\n' +
        '  for(int i=0;i<6;i++){\n' +
        '    o+=dir*u_texel*u_spread;\n' +
        '    vec3 s=texture2D(textureSampler,uv+o).rgb;\n' +
        '    acc+=s*max(0.0,lum(s)-u_threshold);w+=1.0;\n' +
        '    s=texture2D(textureSampler,uv-o).rgb;\n' +
        '    acc+=s*max(0.0,lum(s)-u_threshold);w+=1.0;\n' +
        '  }\n' +
        '  return acc/w;\n' +
        '}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 acc=streak(vUV,vec2(1.0,0.0));\n' +
        '  acc+=streak(vUV,vec2(0.0,1.0));\n' +
        '  acc+=streak(vUV,normalize(vec2(1.0,1.0)))*0.6;\n' +
        '  acc+=streak(vUV,normalize(vec2(1.0,-1.0)))*0.6;\n' +
        '  gl_FragColor=vec4(c.rgb+acc*u_strength,c.a);\n' +
        '}'
    },
    {
      id: 'filmGrade', name: 'Film Grade',
      desc: 'Exposure, contrast, saturation, warmth, vignette',
      params: [
        { k: 'exposure', label: 'Exposure', min: 0.2, max: 2.5, step: 0.01, def: 1.0 },
        { k: 'contrast', label: 'Contrast', min: 0.5, max: 1.6, step: 0.01, def: 1.06 },
        { k: 'saturation', label: 'Saturation', min: 0, max: 2, step: 0.01, def: 1.08 },
        { k: 'warmth', label: 'Warmth', min: -1, max: 1, step: 0.01, def: 0.12 },
        { k: 'vignette', label: 'Vignette', min: 0, max: 1, step: 0.01, def: 0.22 }
      ],
      uniforms: ['u_exposure', 'u_contrast', 'u_saturation', 'u_warmth', 'u_vignette'],
      glsl:
        'uniform float u_exposure;uniform float u_contrast;uniform float u_saturation;uniform float u_warmth;uniform float u_vignette;\n' +
        'float lum(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 col=c.rgb*u_exposure;\n' +
        '  col=(col-0.5)*u_contrast+0.5;\n' +
        '  col=mix(vec3(lum(col)),col,u_saturation);\n' +
        '  vec3 tint=u_warmth>=0.0?mix(vec3(1.0),vec3(1.07,1.00,0.92),u_warmth):mix(vec3(1.0),vec3(0.92,1.00,1.07),-u_warmth);\n' +
        '  col*=tint;\n' +
        '  float d=distance(vUV,vec2(0.5));\n' +
        '  col*=1.0-u_vignette*smoothstep(0.32,0.85,d);\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'tonemap', name: 'ACES Tonemap',
      desc: 'Filmic ACES curve with white balance',
      params: [
        { k: 'mix', label: 'Amount', min: 0, max: 1, step: 0.01, def: 0.85 },
        { k: 'exposure', label: 'Exposure', min: 0.2, max: 2.5, step: 0.01, def: 1.05 },
        { k: 'temp', label: 'Temperature', min: -1, max: 1, step: 0.01, def: 0.05 },
        { k: 'tint', label: 'Tint', min: -1, max: 1, step: 0.01, def: 0.0 }
      ],
      uniforms: ['u_mix', 'u_exposure', 'u_temp', 'u_tint'],
      glsl:
        'uniform float u_mix;uniform float u_exposure;uniform float u_temp;uniform float u_tint;\n' +
        'vec3 aces(vec3 x){const float a=2.51,b=0.03,cc=2.43,d=0.59,e=0.14;return clamp((x*(a*x+b))/(x*(cc*x+d)+e),0.0,1.0);}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 col=c.rgb*u_exposure;\n' +
        '  col*=vec3(1.0+0.10*u_temp-0.06*u_tint,1.0+0.10*u_tint,1.0-0.10*u_temp-0.06*u_tint);\n' +
        '  col=mix(c.rgb,aces(col),u_mix);\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'chroma', name: 'Chromatic Aberration',
      desc: 'Radial RGB split',
      params: [
        { k: 'amount', label: 'Amount', min: 0, max: 30, step: 0.5, def: 6 },
        { k: 'falloff', label: 'Edge falloff', min: 0.1, max: 1, step: 0.01, def: 0.7 },
        { k: 'centerSize', label: 'Clean center', min: 0, max: 0.6, step: 0.01, def: 0.15 }
      ],
      uniforms: ['u_amount', 'u_falloff', 'u_center'],
      glsl:
        'uniform float u_amount;uniform float u_falloff;uniform float u_center;\n' +
        'void main(){\n' +
        '  vec2 dir=vUV-vec2(0.5);\n' +
        '  float d=length(dir);\n' +
        '  float sh=u_amount*0.00035*smoothstep(u_center,1.0,d*u_falloff);\n' +
        '  float r=texture2D(textureSampler,vUV+dir*sh).r;\n' +
        '  float g=texture2D(textureSampler,vUV).g;\n' +
        '  float b=texture2D(textureSampler,vUV-dir*sh).b;\n' +
        '  gl_FragColor=vec4(r,g,b,texture2D(textureSampler,vUV).a);\n' +
        '}'
    },
    {
      id: 'grain', name: 'Film Grain',
      desc: 'Animated film grain noise',
      params: [
        { k: 'amount', label: 'Amount', min: 0, max: 0.5, step: 0.005, def: 0.06 },
        { k: 'size', label: 'Grain size', min: 1, max: 4, step: 0.25, def: 1.5 },
        { k: 'animate', label: 'Animate', min: 0, max: 1, step: 1, def: 1 },
        { k: 'mono', label: 'Monochrome', min: 0, max: 1, step: 1, def: 1 }
      ],
      uniforms: ['u_amount', 'u_size', 'u_time', 'u_animate', 'u_mono'],
      glsl:
        'uniform float u_amount;uniform float u_size;uniform float u_time;uniform float u_animate;uniform float u_mono;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec2 cell=floor(gl_FragCoord.xy/max(u_size,0.5));\n' +
        '  float t=u_time*24.0*u_animate;\n' +
        '  float n=hash(cell+vec2(fract(t),fract(t*1.3))*100.0);\n' +
        '  n=(n-0.5)*2.0;\n' +
        '  float l=dot(c.rgb,vec3(0.2126,0.7152,0.0722));\n' +
        '  vec3 g=mix(vec3(n),vec3(n*(1.0-l*0.6),n*(1.0-l*0.3),n),1.0-u_mono);\n' +
        '  gl_FragColor=vec4(c.rgb+g*u_amount*(0.35+0.65*(1.0-l)),c.a);\n' +
        '}'
    },
    {
      id: 'crt', name: 'CRT / Scanlines',
      desc: 'Scanlines, slight barrel, corner shading',
      params: [
        { k: 'scanline', label: 'Scanline', min: 0, max: 1, step: 0.01, def: 0.25 },
        { k: 'lines', label: 'Line count', min: 200, max: 1400, step: 10, def: 760 },
        { k: 'curvature', label: 'Curvature', min: 0, max: 0.5, step: 0.01, def: 0.08 },
        { k: 'vignette', label: 'Vignette', min: 0, max: 1, step: 0.01, def: 0.35 }
      ],
      uniforms: ['u_scan', 'u_lines', 'u_curv', 'u_vignette'],
      glsl:
        'uniform float u_scan;uniform float u_lines;uniform float u_curv;uniform float u_vignette;\n' +
        'void main(){\n' +
        '  vec2 uv=vUV;\n' +
        '  vec2 d=uv-0.5;\n' +
        '  float dd=dot(d,d);\n' +
        '  uv=0.5+d*(1.0-u_curv*dd);\n' +
        '  vec4 c=texture2D(textureSampler,uv);\n' +
        '  float s=0.5+0.5*sin(uv.y*u_lines*6.2831853);\n' +
        '  c.rgb*=mix(1.0,s,u_scan);\n' +
        '  c.rgb*=1.0-u_vignette*smoothstep(0.15,0.75,dd);\n' +
        '  gl_FragColor=c;\n' +
        '}'
    },
    {
      id: 'outline', name: 'Depth Outline',
      desc: 'Sobel edge outline from the depth buffer',
      params: [
        { k: 'thickness', label: 'Thickness', min: 1, max: 4, step: 0.5, def: 1.5 },
        { k: 'threshold', label: 'Sensitivity', min: 0.001, max: 0.2, step: 0.001, def: 0.012 },
        { k: 'strength', label: 'Strength', min: 0, max: 1, step: 0.01, def: 0.8 },
        { k: 'cr', label: 'Color R', min: 0, max: 1, step: 0.01, def: 0.05 },
        { k: 'cg', label: 'Color G', min: 0, max: 1, step: 0.01, def: 0.05 },
        { k: 'cb', label: 'Color B', min: 0, max: 1, step: 0.01, def: 0.08 }
      ],
      uniforms: ['u_thickness', 'u_threshold', 'u_strength', 'u_color', 'u_texel'],
      extraSamplers: ['depthSampler'],
      glsl:
        'uniform float u_thickness;uniform float u_threshold;uniform float u_strength;uniform vec3 u_color;uniform vec2 u_texel;\n' +
        'uniform sampler2D depthSampler;\n' +
        PACK +
        '\nfloat dl(vec2 uv){return fxUnpack(texture2D(depthSampler,uv));}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec2 t=u_texel*u_thickness;\n' +
        '  float l00=dl(vUV+vec2(-t.x,-t.y)),l10=dl(vUV+vec2(0.0,-t.y)),l20=dl(vUV+vec2(t.x,-t.y));\n' +
        '  float l01=dl(vUV+vec2(-t.x,0.0)),l21=dl(vUV+vec2(t.x,0.0));\n' +
        '  float l02=dl(vUV+vec2(-t.x,t.y)),l12=dl(vUV+vec2(0.0,t.y)),l22=dl(vUV+vec2(t.x,t.y));\n' +
        '  float gx=l20+2.0*l21+l22-l00-2.0*l01-l02;\n' +
        '  float gy=l02+2.0*l12+l22-l00-2.0*l10-l20;\n' +
        '  float g=length(vec2(gx,gy));\n' +
        '  float edge=clamp(smoothstep(u_threshold,u_threshold+0.02,g)*u_strength,0.0,1.0);\n' +
        '  gl_FragColor=vec4(mix(c.rgb,u_color,edge),c.a);\n' +
        '}'
    },
    {
      id: 'hsv', name: 'HSV Shift',
      desc: 'Hue rotation, saturation, brightness',
      params: [
        { k: 'hue', label: 'Hue', min: -0.5, max: 0.5, step: 0.005, def: 0 },
        { k: 'sat', label: 'Saturation', min: 0, max: 2, step: 0.01, def: 1 },
        { k: 'val', label: 'Brightness', min: 0.2, max: 2, step: 0.01, def: 1 }
      ],
      uniforms: ['u_hue', 'u_sat', 'u_val'],
      glsl:
        'uniform float u_hue;uniform float u_sat;uniform float u_val;\n' +
        'vec3 rgb2hsv(vec3 c){\n' +
        '  vec4 K=vec4(0.0,-1.0/3.0,2.0/3.0,-1.0);\n' +
        '  vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));\n' +
        '  vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));\n' +
        '  float d=q.x-min(q.w,q.y);\n' +
        '  float e=1.0e-10;\n' +
        '  return vec3(abs(q.z+(q.w-q.y)/(6.0*d+e)),d/(q.x+e),q.x);\n' +
        '}\n' +
        'vec3 hsv2rgb(vec3 c){\n' +
        '  vec4 K=vec4(1.0,2.0/3.0,1.0/3.0,3.0);\n' +
        '  vec3 p=abs(fract(c.xxx+K.xyz)*6.0-K.www);\n' +
        '  return c.z*mix(K.xxx,clamp(p-K.xxx,0.0,1.0),c.y);\n' +
        '}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 h=rgb2hsv(c.rgb);\n' +
        '  h.x=fract(h.x+u_hue);\n' +
        '  h.y=clamp(h.y*u_sat,0.0,1.0);\n' +
        '  h.z=clamp(h.z*u_val,0.0,1.0);\n' +
        '  gl_FragColor=vec4(hsv2rgb(h),c.a);\n' +
        '}'
    },
    {
      id: 'godrays', name: 'God Rays',
      desc: 'Volumetric light shafts (radial from screen centre)',
      params: [
        { k: 'strength', label: 'Strength', min: 0, max: 2, step: 0.01, def: 0.35 },
        { k: 'decay', label: 'Decay', min: 0.5, max: 1, step: 0.01, def: 0.96 },
        { k: 'density', label: 'Density', min: 2, max: 30, step: 1, def: 12 },
        { k: 'weight', label: 'Weight', min: 0, max: 0.1, step: 0.001, def: 0.02 }
      ],
      uniforms: ['u_rays', 'u_decay', 'u_density', 'u_weight', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_rays;uniform float u_decay;uniform float u_density;uniform float u_weight;uniform float u_time;uniform vec2 u_texel;\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec2 uv=vUV;\n' +
        '  if(u_rays<=0.0){gl_FragColor=c;return;}\n' +
        '  vec2 lightPos=vec2(0.5,0.52);\n' +
        '  vec2 delta=uv-lightPos;\n' +
        '  delta*=-u_density;\n' +
        '  float illum=0.0;float decay=1.0;\n' +
        '  for(int i=0;i<40;i++){\n' +
        '    vec2 s=uv+delta;\n' +
        '    vec3 cc=texture2D(textureSampler,s).rgb;\n' +
        '    float l=dot(cc,vec3(0.2126,0.7152,0.0722));\n' +
        '    illum+=l*decay;\n' +
        '    delta*=u_decay;\n' +
        '    decay*=0.985;\n' +
        '    if(decay<0.01) break;\n' +
        '  }\n' +
        '  float rays=illum*u_weight*u_rays;\n' +
        '  gl_FragColor=vec4(c.rgb+vec3(rays),c.a);\n' +
        '}'
    },
    {
      id: 'nightvision', name: 'Night Vision',
      desc: 'Monochrome green intensifier with noise + vignette',
      params: [
        { k: 'gain', label: 'Gain', min: 0, max: 4, step: 0.05, def: 1.6 },
        { k: 'vignette', label: 'Vignette', min: 0, max: 1, step: 0.01, def: 0.55 }
      ],
      uniforms: ['u_gain', 'u_vignette', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_gain;uniform float u_vignette;uniform float u_time;uniform vec2 u_texel;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  float l=dot(c.rgb,vec3(0.2126,0.7152,0.0722))*u_gain;\n' +
        '  float g=pow(l,1.2);\n' +
        '  float d=distance(vUV,vec2(0.5));\n' +
        '  float vig=1.0-u_vignette*smoothstep(0.25,0.8,d);\n' +
        '  vec2 cell=floor(vUV*vec2(320.0,180.0));\n' +
        '  float n=hash(cell+floor(u_time*24.0))*0.12-0.06;\n' +
        '  g=clamp(g+n,0.0,1.0);\n' +
        '  gl_FragColor=vec4(vec3(g)*vec3(0.15,0.95,0.3)*vig,c.a);\n' +
        '}'
    },
    {
      id: 'analogtv', name: 'Analogue TV',
      desc: 'Rolling RGBA split + noise band + NTSC jitter',
      params: [
        { k: 'roll', label: 'Colour roll', min: 0, max: 3, step: 0.01, def: 0.4 },
        { k: 'noise', label: 'Noise', min: 0, max: 0.4, step: 0.005, def: 0.12 },
        { k: 'scan', label: 'Scanline', min: 0, max: 1, step: 0.01, def: 0.2 }
      ],
      uniforms: ['u_roll', 'u_noise', 'u_scan', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_roll;uniform float u_noise;uniform float u_scan;uniform float u_time;uniform vec2 u_texel;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
        'void main(){\n' +
        '  float t=u_time*50.0;\n' +
        '  vec2 uv=vUV;\n' +
        '  float roll=sin((uv.y*20.0)-t)*u_roll*0.02;\n' +
        '  float r=texture2D(textureSampler,uv+vec2(roll,-roll)).r;\n' +
        '  float g=texture2D(textureSampler,uv).g;\n' +
        '  float b=texture2D(textureSampler,uv-vec2(roll)).b;\n' +
        '  float n=hash(vec2(floor(uv.x*120.0),floor(uv.y*64.0)+floor(t*0.5)));\n' +
        '  vec3 col=vec3(r,g,b)+(n-0.5)*u_noise*2.0;\n' +
        '  float s=0.5+0.5*sin(uv.y*420.0*3.14159+t*3.0);\n' +
        '  col*=mix(1.0,s,u_scan);\n' +
        '  gl_FragColor=vec4(col,1.0);\n' +
        '}'
    },
    {
      id: 'oldfilm', name: 'Old Film',
      desc: 'Faded sepia, strong grain, flicker & a scratch line',
      params: [
        { k: 'sepia', label: 'Sepia', min: 0, max: 1, step: 0.01, def: 0.75 },
        { k: 'grain', label: 'Grain', min: 0, max: 0.5, step: 0.005, def: 0.15 },
        { k: 'flicker', label: 'Flicker', min: 0, max: 1, step: 0.01, def: 0.2 }
      ],
      uniforms: ['u_sepia', 'u_grain', 'u_flicker', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_sepia;uniform float u_grain;uniform float u_flicker;uniform float u_time;uniform vec2 u_texel;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 sep=vec3(dot(c.rgb,vec3(0.393,0.769,0.189)),dot(c.rgb,vec3(0.349,0.686,0.168)),dot(c.rgb,vec3(0.272,0.534,0.131)));\n' +
        '  vec3 col=mix(c.rgb,sep,u_sepia);\n' +
        '  float t=u_time*12.0;\n' +
        '  float n=hash(vec2(floor(vUV.x*200.0),floor(vUV.y*200.0))+floor(t)*11.0);\n' +
        '  col+=(n-0.5)*u_grain*2.0;\n' +
        '  float flick=0.9+0.1*sin(t*5.0)+0.05*sin(t*13.0);\n' +
        '  col*=mix(1.0,flick,u_flicker);\n' +
        '  float d=distance(vUV,vec2(0.5));\n' +
        '  col*=1.0-0.35*smoothstep(0.3,0.9,d);\n' +
        '  gl_FragColor=vec4(col,1.0);\n' +
        '}'
    }

    ,
    {
      id: 'tiltshift', name: 'Tilt Shift',
      desc: 'Miniature / diorama blur band with adjustable focus',
      params: [
        { k: 'focus', label: 'Focus Y', min: 0, max: 1, step: 0.01, def: 0.5 },
        { k: 'band', label: 'Sharp band', min: 0.02, max: 0.6, step: 0.01, def: 0.18 },
        { k: 'blur', label: 'Blur', min: 0, max: 8, step: 0.1, def: 3.2 }
      ],
      uniforms: ['u_focus', 'u_band', 'u_blur', 'u_texel'],
      glsl:
        'uniform float u_focus;uniform float u_band;uniform float u_blur;uniform vec2 u_texel;\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  float d=abs(vUV.y-u_focus);\n' +
        '  float k=smoothstep(u_band,u_band+0.26,d);\n' +
        '  if(k<=0.001){gl_FragColor=c;return;}\n' +
        '  vec3 acc=c.rgb;float w=1.0;\n' +
        '  float r=u_blur*k;\n' +
        '  for(int i=0;i<12;i++){\n' +
        '    float a=6.2831853*float(i)/12.0;\n' +
        '    vec2 o=vec2(cos(a),sin(a))*u_texel*r;\n' +
        '    acc+=texture2D(textureSampler,vUV+o).rgb;w+=1.0;\n' +
        '  }\n' +
        '  gl_FragColor=vec4(acc/w,c.a);\n' +
        '}'
    },
    {
      id: 'hologram', name: 'Hologram',
      desc: 'Sci-fi scanline shimmer + edge glow + chromatic fringe',
      params: [
        { k: 'scan', label: 'Scanlines', min: 0, max: 1, step: 0.01, def: 0.35 },
        { k: 'glow', label: 'Edge glow', min: 0, max: 2, step: 0.01, def: 0.7 },
        { k: 'flicker', label: 'Flicker', min: 0, max: 1, step: 0.01, def: 0.25 },
        { k: 'tint', label: 'Cyan tint', min: 0, max: 1, step: 0.01, def: 0.6 }
      ],
      uniforms: ['u_scan', 'u_glow', 'u_flicker', 'u_tint', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_scan;uniform float u_glow;uniform float u_flicker;uniform float u_tint;uniform float u_time;uniform vec2 u_texel;\n' +
        'float lum(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec2 t=u_texel*1.5;\n' +
        '  float e=abs(lum(c.rgb)-lum(texture2D(textureSampler,vUV+vec2(t.x,0.0)).rgb));\n' +
        '  e+=abs(lum(c.rgb)-lum(texture2D(textureSampler,vUV+vec2(0.0,t.y)).rgb));\n' +
        '  float s=0.5+0.5*sin((vUV.y*240.0)-u_time*18.0);\n' +
        '  float gl=0.5+0.5*sin((vUV.y*2.0)-u_time*3.0);\n' +
        '  vec3 col=c.rgb+vec3(0.1,0.9,1.0)*e*u_glow*4.0;\n' +
        '  col*=mix(1.0,s,u_scan)*mix(1.0,0.94+0.06*gl,u_flicker);\n' +
        '  vec3 tint=vec3(0.55,0.95,1.0);\n' +
        '  col=mix(col,col*tint*1.25,u_tint);\n' +
        '  float f=0.95+0.05*sin(u_time*11.0)+0.02*sin(u_time*29.0);\n' +
        '  col*=mix(1.0,f,u_flicker);\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'dreamy', name: 'Dreamy Glow',
      desc: 'Soft-focus mist halo + gentle lift (MME Diffusion-like)',
      params: [
        { k: 'soft', label: 'Soft focus', min: 0, max: 1, step: 0.01, def: 0.55 },
        { k: 'lift', label: 'Lift', min: 0, max: 0.4, step: 0.005, def: 0.06 },
        { k: 'warm', label: 'Warmth', min: 0, max: 1, step: 0.01, def: 0.35 }
      ],
      uniforms: ['u_soft', 'u_lift', 'u_warm', 'u_texel'],
      glsl:
        'uniform float u_soft;uniform float u_lift;uniform float u_warm;uniform vec2 u_texel;\n' +
        'vec3 tap(vec2 uv){return texture2D(textureSampler,uv).rgb;}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec2 r=u_texel*4.0;\n' +
        '  vec3 acc=tap(vUV);\n' +
        '  acc+=tap(vUV+vec2(r.x,0.0));acc+=tap(vUV-vec2(r.x,0.0));\n' +
        '  acc+=tap(vUV+vec2(0.0,r.y));acc+=tap(vUV-vec2(0.0,r.y));\n' +
        '  acc+=tap(vUV+vec2(r.x,r.y)*0.7);acc+=tap(vUV-vec2(r.x,r.y)*0.7);\n' +
        '  acc+=tap(vUV+vec2(r.x,-r.y)*0.7);acc+=tap(vUV+vec2(-r.x,r.y)*0.7);\n' +
        '  acc/=8.0;\n' +
        '  vec3 blur=acc;\n' +
        '  vec3 base=mix(c.rgb,blur,u_soft);\n' +
        '  vec3 bloom=max(blur-0.62,0.0)*1.6;\n' +
        '  vec3 col=base+bloom;\n' +
        '  col=mix(col, col*vec3(1.06,1.0,0.92), u_warm);\n' +
        '  col=col*(1.0-u_lift)+u_lift;\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    }
    ,
    {
      id: 'anamorphic', name: 'Anamorphic Flare',
      desc: 'Cinema anamorphic horizontal streak on bright pixels (MME-style)',
      params: [
        { k: 'strength', label: 'Strength', min: 0, max: 2.5, step: 0.01, def: 1.0 },
        { k: 'thresh', label: 'Threshold', min: 0.3, max: 1.0, step: 0.01, def: 0.72 },
        { k: 'spread', label: 'Spread', min: 2, max: 40, step: 1, def: 16 },
        { k: 'tint', label: 'Warmth', min: 0, max: 1, step: 0.01, def: 0.6 }
      ],
      uniforms: ['u_strength', 'u_thresh', 'u_spread', 'u_tint', 'u_texel'],
      glsl:
        'uniform float u_strength;uniform float u_thresh;uniform float u_spread;uniform float u_tint;uniform vec2 u_texel;\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 acc=vec3(0.0);\n' +
        '  for(int i=-10;i<=10;i++){\n' +
        '    if(i==0) continue;\n' +
        '    vec2 o=vec2(float(i)/10.0*u_texel.x*u_spread,0.0);\n' +
        '    vec3 s=texture2D(textureSampler,vUV+o).rgb;\n' +
        '    acc+=max(s-u_thresh,0.0)*(1.0-abs(float(i))/11.0);\n' +
        '  }\n' +
        '  vec3 streak=acc/10.0*u_strength;\n' +
        '  vec3 tint=mix(vec3(0.72,0.86,1.0),vec3(1.0,0.82,0.6),u_tint);\n' +
        '  gl_FragColor=vec4(c.rgb+streak*tint,c.a);\n' +
        '}'
    },
    {
      id: 'filmburn', name: 'Film Burn',
      desc: 'Warm light-leak glow creeping from the frame edge',
      params: [
        { k: 'amount', label: 'Amount', min: 0, max: 1, step: 0.01, def: 0.5 },
        { k: 'warm', label: 'Warmth', min: 0, max: 1, step: 0.01, def: 0.7 },
        { k: 'grain', label: 'Grain', min: 0, max: 0.3, step: 0.01, def: 0.06 }
      ],
      uniforms: ['u_amount', 'u_warm', 'u_grain', 'u_time'],
      glsl:
        'uniform float u_amount;uniform float u_warm;uniform float u_grain;uniform float u_time;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  float d=length((vUV-vec2(0.0,0.15))*vec2(1.0,1.25));\n' +
        '  float leak=smoothstep(0.95,0.05,d);\n' +
        '  leak*=0.85+0.15*sin(vUV.y*9.0+u_time*0.7);\n' +
        '  vec3 burn=mix(vec3(1.0,0.55,0.15),vec3(1.0,0.85,0.55),u_warm);\n' +
        '  vec3 col=c.rgb+burn*leak*u_amount;\n' +
        '  float n=hash(floor(vUV*vec2(900.0,1600.0))+floor(u_time*24.0));\n' +
        '  col+=(n-0.5)*u_grain;\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'vhs', name: 'VHS Tape',
      desc: 'Retro VHS wobble, chroma bleed, noise and tracking lines',
      params: [
        { k: 'tracking', label: 'Tracking', min: 0, max: 1, step: 0.01, def: 0.3 },
        { k: 'bleed', label: 'Chroma bleed', min: 0, max: 8, step: 0.1, def: 2.2 },
        { k: 'noise', label: 'Noise', min: 0, max: 1, step: 0.01, def: 0.25 },
        { k: 'sat', label: 'Saturation', min: 0, max: 1.6, step: 0.01, def: 1.05 }
      ],
      uniforms: ['u_tracking', 'u_bleed', 'u_noise', 'u_sat', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_tracking;uniform float u_bleed;uniform float u_noise;uniform float u_sat;uniform float u_time;uniform vec2 u_texel;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}\n' +
        'void main(){\n' +
        '  vec2 uv=vUV;\n' +
        '  uv.x+=sin(uv.y*70.0+u_time*9.0)*0.0016*(0.4+u_tracking);\n' +
        '  float line=step(0.97,hash(vec2(floor(u_time*8.0),floor(uv.y*14.0))));\n' +
        '  uv.y+=line*u_tracking*0.02;\n' +
        '  float cf=u_bleed*u_texel.x;\n' +
        '  vec3 col;\n' +
        '  col.r=texture2D(textureSampler,uv+vec2(cf,0.0)).r;\n' +
        '  col.g=texture2D(textureSampler,uv).g;\n' +
        '  col.b=texture2D(textureSampler,uv-vec2(cf,0.0)).b;\n' +
        '  float lum=dot(col,vec3(0.299,0.587,0.114));\n' +
        '  col=mix(vec3(lum),col,u_sat);\n' +
        '  float n=hash(floor(vUV*vec2(700.0,1100.0))+floor(u_time*30.0));\n' +
        '  col+=(n-0.5)*u_noise*0.35;\n' +
        '  col*=1.0-0.08*sin(vUV.y*900.0);\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'glitch', name: 'Digital Glitch',
      desc: 'RGB split + horizontal slice displacement + block noise',
      params: [
        { k: 'amount', label: 'Amount', min: 0, max: 1, step: 0.01, def: 0.45 },
        { k: 'slices', label: 'Slices', min: 2, max: 30, step: 1, def: 8 },
        { k: 'speed', label: 'Speed', min: 0.5, max: 12, step: 0.1, def: 4 },
        { k: 'rgb', label: 'RGB split', min: 0, max: 6, step: 0.1, def: 2 }
      ],
      uniforms: ['u_amount', 'u_slices', 'u_speed', 'u_rgb', 'u_time', 'u_texel'],
      glsl:
        'uniform float u_amount;uniform float u_slices;uniform float u_speed;uniform float u_rgb;uniform float u_time;uniform vec2 u_texel;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n' +
        'void main(){\n' +
        '  vec2 uv=vUV;\n' +
        '  float t=floor(u_time*u_speed);\n' +
        '  float band=floor(uv.y*u_slices);\n' +
        '  float h=hash(vec2(band,t));\n' +
        '  float active=step(1.0-u_amount*0.6,h);\n' +
        '  uv.x+=(hash(vec2(band+7.0,t))-0.5)*0.12*u_amount*active;\n' +
        '  vec3 col;\n' +
        '  col.r=texture2D(textureSampler,uv+vec2(u_rgb*u_texel.x,0.0)).r;\n' +
        '  col.g=texture2D(textureSampler,uv).g;\n' +
        '  col.b=texture2D(textureSampler,uv-vec2(u_rgb*u_texel.x,0.0)).b;\n' +
        '  float blk=hash(floor(uv*vec2(40.0*u_texel.y*0.0+16.0,9.0))+t);\n' +
        '  col+=step(0.985,blk)*u_amount*0.5;\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'lensdirt', name: 'Lens Dirt',
      desc: 'Soft lens dirt + veiling flare on highlights',
      params: [
        { k: 'strength', label: 'Strength', min: 0, max: 1.5, step: 0.01, def: 0.5 },
        { k: 'thresh', label: 'Threshold', min: 0.3, max: 1.0, step: 0.01, def: 0.78 },
        { k: 'scale', label: 'Dirt size', min: 1, max: 6, step: 0.1, def: 2.5 }
      ],
      uniforms: ['u_strength', 'u_thresh', 'u_scale', 'u_texel'],
      glsl:
        'uniform float u_strength;uniform float u_thresh;uniform float u_scale;uniform vec2 u_texel;\n' +
        'float hash(vec2 p){return fract(sin(dot(p,vec2(23.1,71.7)))*3758.5453);}\n' +
        'float dirt(vec2 p){\n' +
        '  vec2 q=p*u_scale;\n' +
        '  float d=hash(floor(q*7.0));\n' +
        '  float s=hash(floor(q*23.0)+3.1);\n' +
        '  return smoothstep(0.86,1.0,d)*0.7+smoothstep(0.93,1.0,s)*0.5;\n' +
        '}\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  vec3 acc=vec3(0.0);\n' +
        '  for(int i=0;i<8;i++){\n' +
        '    float a=6.2831853*float(i)/8.0;\n' +
        '    vec2 o=vec2(cos(a),sin(a))*u_texel*6.0;\n' +
        '    acc+=max(texture2D(textureSampler,vUV+o).rgb-u_thresh,0.0);\n' +
        '  }\n' +
        '  acc/=8.0;\n' +
        '  vec3 col=c.rgb+acc*dirt(vUV)*u_strength*2.2;\n' +
        '  col+=acc*u_strength*0.35;\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    },
    {
      id: 'bokeh', name: 'Bokeh Blur',
      desc: 'Hexagonal bokeh-shaped highlight blur (MME Bokeh-like)',
      params: [
        { k: 'radius', label: 'Radius', min: 0, max: 14, step: 0.1, def: 4 },
        { k: 'mix', label: 'Blend', min: 0, max: 1, step: 0.01, def: 0.45 },
        { k: 'thresh', label: 'Highlight', min: 0, max: 1, step: 0.01, def: 0.6 }
      ],
      uniforms: ['u_radius', 'u_mix', 'u_thresh', 'u_texel'],
      glsl:
        'uniform float u_radius;uniform float u_mix;uniform float u_thresh;uniform vec2 u_texel;\n' +
        'void main(){\n' +
        '  vec4 c=texture2D(textureSampler,vUV);\n' +
        '  if(u_radius<0.01){gl_FragColor=c;return;}\n' +
        '  vec3 acc=vec3(0.0);vec3 hi=vec3(0.0);float w=0.0;\n' +
        '  for(int i=0;i<18;i++){\n' +
        '    float a=6.2831853*float(i)/18.0+0.2617994;\n' +
        '    float r=u_radius*(0.55+0.45*fract(float(i)*0.618));\n' +
        '    vec2 o=vec2(r*cos(a),r*sin(a)*0.52)*u_texel;\n' +
        '    vec3 s=texture2D(textureSampler,vUV+o).rgb;\n' +
        '    acc+=s;hi+=max(s-u_thresh,0.0);w+=1.0;\n' +
        '  }\n' +
        '  acc/=w;hi/=w;\n' +
        '  vec3 col=mix(c.rgb,acc,u_mix);\n' +
        '  col+=hi*u_mix*1.8;\n' +
        '  gl_FragColor=vec4(col,c.a);\n' +
        '}'
    }
  ];

  /* ------------------------------------------------------------------ *
   * State
   * ------------------------------------------------------------------ */

  var mmd = null;          // window.__MMD
  var PPClass = null;      // recovered Babylon PostProcess class
  var chain = [];          // [{id, name, builtin, path?, enabled, params{}, glsl, def}]
  var live = [];           // [{entry, pp, bind}]
  var camObs = null;
  var needsRebuild = false;
  var timeSec = 0;

  function builtinDef(id) {
    for (var i = 0; i < BUILTINS.length; i++) if (BUILTINS[i].id === id) return BUILTINS[i];
    return null;
  }

  function paramDefault(p) { return p.def; }

  function defaultParams(def) {
    var o = {};
    def.params.forEach(function (p) { o[p.k] = p.def; });
    return o;
  }

  /* ------------------------------------------------------------------ *
   * Persistence
   * ------------------------------------------------------------------ */

  function save() {
    try {
      var data = {
        v: 1,
        effects: chain.map(function (e) {
          return { id: e.id, name: e.name, builtin: !!e.builtin, path: e.path || null,
                   enabled: !!e.enabled, params: e.params, glsl: e.builtin ? undefined : e.glsl };
        }),
        chip: ui.chipPos
      };
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    } catch (e) { /* storage may be unavailable */ }
  }

  function restore() {
    var data = null;
    try { data = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { data = null; }
    if (!data || !Array.isArray(data.effects)) return;
    data.effects.forEach(function (s) {
      var existing = null;
      for (var i = 0; i < chain.length; i++) {
        if (chain[i].id === s.id || (!s.builtin && s.path && chain[i].path === s.path)) { existing = chain[i]; break; }
      }
      if (existing && existing.builtin) {
        existing.enabled = !!s.enabled;
        if (s.params) {
          Object.keys(s.params).forEach(function (k) { existing.params[k] = s.params[k]; });
        }
        existing._error = null;
        return;
      }
      if (existing) { // user shader restored from a previous session
        existing.enabled = !!s.enabled;
        existing.name = s.name || existing.name;
        if (s.params) existing.params = s.params;
        return;
      }
      var def = s.builtin ? builtinDef(s.id) : null;
      var entry = {
        id: s.id, name: s.name || (def ? def.name : s.id), builtin: !!s.builtin,
        path: s.path || null, enabled: !!s.enabled,
        params: s.params || (def ? defaultParams(def) : {}),
        glsl: s.builtin ? (def ? def.glsl : null) : (s.glsl || null),
        def: def
      };
      if (def) { // merge missing params from definition
        def.params.forEach(function (p) {
          if (typeof entry.params[p.k] !== 'number') entry.params[p.k] = p.def;
        });
      }
      if (entry.builtin || entry.glsl) chain.push(entry);
    });
    if (data.chip) ui.chipPos = data.chip;
  }

  /* ------------------------------------------------------------------ *
   * Babylon plumbing
   * ------------------------------------------------------------------ */

  function getPPClass() {
    if (PPClass) return PPClass;
    var scene = mmd.state.scene;
    var candidates = [];
    var pipe = mmd.state.pipeline;
    if (pipe) candidates.push(pipe.imageProcessing);
    var cam = scene.activeCamera;
    if (cam && cam._postProcesses) (cam._postProcesses || []).forEach(function (pp) { if (pp) candidates.push(pp); });
    for (var i = 0; i < candidates.length; i++) {
      var o = candidates[i];
      while (o) {
        var cn = null;
        try { cn = o.getClassName(); } catch (e) { cn = null; }
        if (cn === 'PostProcess') { PPClass = o.constructor; return PPClass; }
        o = Object.getPrototypeOf(o);
      }
    }
    return null;
  }

  function markDirty() {
    try { window.__mmdDirty = true; } catch (e) { /* ignore */ }
  }

  function depthMapFor(cam) {
    var scene = mmd.state.scene;
    try {
      var dr = scene.enableDepthRenderer(cam);
      return dr ? dr.getDepthMap() : null;
    } catch (e) { return null; }
  }

  function buildOne(entry, cam) {
    var PP = getPPClass();
    if (!PP) throw new Error('PostProcess class not found');
    var def = entry.def;
    var uniforms = (def && def.uniforms ? def.uniforms.slice() : entry._uniformNames.slice());
    if (uniforms.indexOf('u_texel') === -1 && entry.glsl.indexOf('u_texel') >= 0) uniforms.push('u_texel');
    if (uniforms.indexOf('u_time') === -1 && entry.glsl.indexOf('u_time') >= 0) uniforms.push('u_time');
    var samplers = ['textureSampler'].concat(def && def.extraSamplers ? def.extraSamplers : (entry._extraSamplers || []));
    var pp = new PP('sfx_' + entry.id, 'source:' + GLSL_HEAD + entry.glsl, uniforms, samplers,
      1.0, cam, 2, undefined, false);
    // Post-processes must not write depth: the app's Outline/DOF read the scene depth map.
    try { pp.autoClearDepthStencil = false; } catch (e) {}
    var bind = function (eff) {
      if (def) {
        var p = entry.params;
        if (p.threshold !== undefined) eff.setFloat('u_threshold', p.threshold);
        switch (entry.id) {
          case 'bloomSoft':
            eff.setFloat('u_strength', p.strength); eff.setFloat('u_radius', p.radius); break;
          case 'crossFilter':
            eff.setFloat('u_strength', p.strength); eff.setFloat('u_spread', p.spread); break;
          case 'filmGrade':
            eff.setFloat('u_exposure', p.exposure); eff.setFloat('u_contrast', p.contrast);
            eff.setFloat('u_saturation', p.saturation); eff.setFloat('u_warmth', p.warmth);
            eff.setFloat('u_vignette', p.vignette); break;
          case 'tonemap':
            eff.setFloat('u_mix', p.mix); eff.setFloat('u_exposure', p.exposure);
            eff.setFloat('u_temp', p.temp); eff.setFloat('u_tint', p.tint); break;
          case 'chroma':
            eff.setFloat('u_amount', p.amount); eff.setFloat('u_falloff', p.falloff);
            eff.setFloat('u_center', p.centerSize); break;
          case 'grain':
            eff.setFloat('u_amount', p.amount); eff.setFloat('u_size', p.size);
            eff.setFloat('u_mono', p.mono);
            eff.setFloat('u_animate', p.animate);
            eff.setFloat('u_time', timeSec); break;
          case 'crt':
            eff.setFloat('u_scan', p.scanline); eff.setFloat('u_lines', p.lines);
            eff.setFloat('u_curv', p.curvature); eff.setFloat('u_vignette', p.vignette); break;
          case 'outline':
            eff.setFloat('u_thickness', p.thickness); eff.setFloat('u_threshold', p.threshold);
            eff.setFloat('u_strength', p.strength);
            eff.setFloat3('u_color', p.cr, p.cg, p.cb);
            eff.setTexture('depthSampler', depthMapFor(cam)); break;
          case 'hsv':
            eff.setFloat('u_hue', p.hue); eff.setFloat('u_sat', p.sat); eff.setFloat('u_val', p.val); break;
          case 'godrays':
            eff.setFloat('u_rays', p.strength); eff.setFloat('u_decay', p.decay);
            eff.setFloat('u_density', p.density); eff.setFloat('u_weight', p.weight);
            eff.setFloat('u_time', timeSec); break;
          case 'nightvision':
            eff.setFloat('u_gain', p.gain); eff.setFloat('u_vignette', p.vignette);
            eff.setFloat('u_time', timeSec); break;
          case 'analogtv':
            eff.setFloat('u_roll', p.roll); eff.setFloat('u_noise', p.noise);
            eff.setFloat('u_scan', p.scan); eff.setFloat('u_time', timeSec); break;
          case 'oldfilm':
            eff.setFloat('u_sepia', p.sepia); eff.setFloat('u_grain', p.grain);
            eff.setFloat('u_flicker', p.flicker); eff.setFloat('u_time', timeSec); break;
          case 'tiltshift':
            eff.setFloat('u_focus', p.focus); eff.setFloat('u_band', p.band);
            eff.setFloat('u_blur', p.blur); break;
          case 'hologram':
            eff.setFloat('u_scan', p.scan); eff.setFloat('u_glow', p.glow);
            eff.setFloat('u_flicker', p.flicker); eff.setFloat('u_tint', p.tint);
            eff.setFloat('u_time', timeSec); break;
          case 'dreamy':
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
        }
        if (entry.glsl.indexOf('u_texel') >= 0) eff.setFloat2('u_texel', 1 / Math.max(pp.width, 2), 1 / Math.max(pp.height, 2));
      } else {
        // user shader: bind every declared uniform from params (flat names,
        // vec components stored as "name.x" style keys)
        (entry._uniformNames || []).forEach(function (u) {
          var v = entry.params[u];
          if (v === undefined) return;
          if (typeof v === 'number') eff.setFloat(u, v);
          else if (Array.isArray(v)) {
            if (v.length === 2) eff.setFloat2(u, v[0], v[1]);
            else if (v.length === 3) eff.setFloat3(u, v[0], v[1], v[2]);
            else eff.setFloat4(u, v[0], v[1], v[2], v[3]);
          }
        });
        if (entry._timeUniform) eff.setFloat(entry._timeUniform, timeSec);
        if (entry._texelUniform) eff.setFloat2(entry._texelUniform, 1 / Math.max(pp.width, 2), 1 / Math.max(pp.height, 2));
      }
    };
    pp.onApplyObservable.add(bind);
    return pp;
  }

  function rebuild() {
    if (!mmd) return;
    var scene = mmd.state.scene;
    var cam = scene.activeCamera;
    if (!cam) { needsRebuild = true; return; }
    // dispose existing (no arg: uses the stored camera, clears observables)
    live.forEach(function (l) {
      try { l.pp.dispose(); } catch (e) { /* ignore */ }
    });
    live = [];
    if (!camObs) {
      camObs = scene.onActiveCameraChangedObservable.add(function () { needsRebuild = true; });
    }
    var errors = [];
    chain.forEach(function (entry) {
      if (!entry.enabled) return;
      try {
        var pp = buildOne(entry, cam);
        live.push({ entry: entry, pp: pp });
        entry._error = null;
      } catch (e) {
        entry._error = String(e && e.message || e).slice(0, 160);
        errors.push(entry.name + ': ' + entry._error);
      }
    });
    // depth renderer is only needed by the outline effect
    var needDepth = chain.some(function (e) { return e.enabled && e.id === 'outline'; });
    if (!needDepth) {
      try { scene.disableDepthRenderer(cam); } catch (e) { /* ignore */ }
    }
    // async compile status check for user shaders
    setTimeout(function () {
      live.forEach(function (l) {
        if (l.entry.builtin) return;
        try {
          var eff = l.pp.getEffect ? l.pp.getEffect() : null;
          var err = eff && eff._compilationError;
          if (err) {
            l.entry._error = String(err).split('\n')[0].slice(0, 140);
            renderList();
          }
        } catch (e) { /* ignore */ }
      });
    }, 2500);
    if (errors.length) toast('ShaderFX: ' + errors[0]);
    updateChip();
    renderList();
  }

  function ensureLoop() {
    if (ensureLoop._done) return;
    ensureLoop._done = true;
    var scene = mmd.state.scene;
    scene.onBeforeRenderObservable.add(function () {
      timeSec = (performance.now() / 1000) % 3600;
      if (needsRebuild) { needsRebuild = false; rebuild(); }
    });
  }

  /* ------------------------------------------------------------------ *
   * User shader parsing
   * ------------------------------------------------------------------ */

  function parseUserShader(text, fallbackName) {
    var name = fallbackName || 'User shader';
    var off = false;
    var paramMeta = {};
    var bodyLines = [];
    text.split('\n').forEach(function (line) {
      // strip lines that GLSL_HEAD re-adds (avoids duplicate declarations)
      if (/^\s*precision\s+(high|medium|low)p\s+float\s*;/.test(line)) return;
      if (/^\s*varying\s+vec2\s+vUV\s*;/.test(line)) return;
      if (/^\s*uniform\s+sampler2D\s+textureSampler\s*;/.test(line)) return;
      var m = line.match(/^\s*\/\/\s*@(\w+)\s*(.*)$/);
      if (m) {
        var key = m[1], rest = m[2].trim();
        if (key === 'name') name = rest;
        else if (key === 'off') off = true;
        else if (key === 'param') {
          var parts = rest.split(/\s+/);
          if (parts.length >= 5) {
            paramMeta[parts[0]] = { label: parts[1], def: parseFloat(parts[2]),
              min: parseFloat(parts[3]), max: parseFloat(parts[4]),
              step: parts[5] !== undefined ? parseFloat(parts[5]) : 0.01 };
          }
        }
        bodyLines.push(line.replace(/^\s*\/\/\s*@\w+.*$/, ''));
        return;
      }
      bodyLines.push(line);
    });
    var glsl = bodyLines.join('\n');
    // detect uniforms
    var uniformNames = [];
    var vecUniforms = {};
    var re = /uniform\s+(float|vec2|vec3|vec4|int)\s+([A-Za-z_]\w*)\s*(?:=[^;]+)?\s*;/g;
    var m2;
    while ((m2 = re.exec(glsl))) {
      var type = m2[1], u = m2[2];
      if (u === 'textureSampler') continue;
      uniformNames.push(u);
      if (type === 'vec2' || type === 'vec3' || type === 'vec4') vecUniforms[u] = parseInt(type[3], 10);
    }
    // build params
    var params = {};
    var paramDefs = [];
    var timeU = null, texelU = null;
    uniformNames.forEach(function (u) {
      if (!texelU && /^u?texel|^texelSize$|texelSize|pixelSize|texSize/i.test(u)) { texelU = u; return; }
      if (!timeU && /time/i.test(u)) { timeU = u; return; }
      if (vecUniforms[u]) {
        var n = vecUniforms[u], comps = ['x', 'y', 'z', 'w'].slice(0, n), arr = [];
        comps.forEach(function (c, idx) {
          var key = u + '.' + c;
          var meta = paramMeta[key] || paramMeta[u + '.' + idx] || null;
          var v = meta ? meta.def : 0.5;
          arr.push(v);
          paramDefs.push({ k: key, label: (meta && meta.label) || (u + '.' + c),
            min: meta ? meta.min : 0, max: meta ? meta.max : 1,
            step: meta ? meta.step : 0.01, def: v, vec: u, comp: idx });
          params[key] = v;
        });
        params[u] = arr;
      } else {
        var meta2 = paramMeta[u];
        var d = meta2 ? meta2.def : 0.5;
        paramDefs.push({ k: u, label: (meta2 && meta2.label) || u,
          min: meta2 ? meta2.min : 0, max: meta2 ? meta2.max : 1,
          step: meta2 ? meta2.step : 0.01, def: d });
        params[u] = d;
      }
    });
    return {
      name: name, glsl: glsl, params: params, paramDefs: paramDefs,
      uniformNames: uniformNames, timeUniform: timeU, texelUniform: texelU, off: off
    };
  }

  function addUserShader(path, text) {
    var base = path.split('/').pop().replace(/\.glsl$/i, '');
    var parsed = parseUserShader(text, base);
    var entry = {
      id: 'u_' + Date.now().toString(36),
      name: parsed.name, builtin: false, path: path, enabled: !parsed.off,
      params: parsed.params, glsl: parsed.glsl, def: null,
      _uniformNames: parsed.uniformNames, _paramDefs: parsed.paramDefs,
      _timeUniform: parsed.timeUniform, _texelUniform: parsed.texelUniform,
      _extraSamplers: [], _error: null
    };
    chain.push(entry);
    save(); rebuild();
    return entry.id;
  }

  function fetchShaderText(path) {
    var url;
    try { url = mmd.resolvePath(path); }
    catch (e) { return Promise.reject(e); }
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    });
  }

  function listShadersDir() {
    return new Promise(function (resolve, reject) {
      try {
        var bridge = window.AndroidBridge;
        if (!bridge || !bridge.listDir) return resolve([]);
        var raw = bridge.listDir(SHADER_DIR);
        var arr = JSON.parse(raw || '[]');
        resolve(arr.filter(function (f) { return !f.isDir && /\.glsl$/i.test(f.name); })
                     .map(function (f) { return SHADER_DIR + '/' + f.name; }));
      } catch (e) { resolve([]); }
    });
  }

  /* ------------------------------------------------------------------ *
   * UI
   * ------------------------------------------------------------------ */

  var ui = {
    root: null, sheet: null, listEl: null,
    chipPos: null, expanded: {}
  };

  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html !== undefined) d.innerHTML = html;
    return d;
  }

  function toast(msg) {
    try {
      var b = window.AndroidBridge;
      if (b && b.toast) { b.toast(String(msg).slice(0, 180)); return; }
    } catch (e) { /* ignore */ }
    console.warn('[ShaderFX]', msg);
  }

  function css() {
    var s = document.createElement('style');
    s.textContent = [
      '#sfx-chip{position:fixed;z-index:' + Z + ';width:46px;height:46px;border-radius:50%;',
      'background:rgba(16,20,34,.88);border:1px solid rgba(120,140,255,.5);color:#cdd6ff;',
      'display:flex;align-items:center;justify-content:center;font:700 13px/1 sans-serif;',
      'letter-spacing:.5px;box-shadow:0 2px 10px rgba(0,0,0,.5);touch-action:none;user-select:none;-webkit-user-select:none}',
      '#sfx-chip .sfx-dot{position:absolute;top:3px;right:3px;width:9px;height:9px;border-radius:50%;',
      'background:#4ade80;box-shadow:0 0 6px #4ade80;display:none}',
      '#sfx-chip.sfx-on .sfx-dot{display:block}',
      '#sfx-sheet{position:fixed;z-index:' + Z + ';left:0;right:0;bottom:0;margin:0 auto;',
      'width:min(94vw,400px);max-height:66vh;background:rgba(13,16,28,.96);',
      'border:1px solid rgba(120,140,255,.35);border-radius:18px 18px 0 0;',
      'color:#dfe4ff;font:13px/1.45 sans-serif;display:none;flex-direction:column;',
      'box-shadow:0 -6px 30px rgba(0,0,0,.6);backdrop-filter:blur(6px)}',
      '#sfx-sheet.sfx-open{display:flex}',
      '.sfx-head{display:flex;align-items:center;gap:8px;padding:12px 14px 8px}',
      '.sfx-head b{font-size:14px;flex:1}',
      '.sfx-head small{color:#8b93c9}',
      '.sfx-btn{background:rgba(90,110,220,.18);border:1px solid rgba(120,140,255,.4);color:#cdd6ff;',
      'border-radius:10px;padding:5px 10px;font:600 11.5px sans-serif}',
      '.sfx-btn:active{background:rgba(90,110,220,.4)}',
      '#sfx-list{overflow-y:auto;padding:2px 10px 8px;-webkit-overflow-scrolling:touch}',
      '.sfx-item{border:1px solid rgba(120,140,255,.22);border-radius:12px;margin:6px 2px;',
      'background:rgba(255,255,255,.03)}',
      '.sfx-row{display:flex;align-items:center;gap:8px;padding:9px 10px}',
      '.sfx-row .sfx-name{flex:1;font-weight:600}',
      '.sfx-row .sfx-sub{font-size:10.5px;color:#8b93c9;display:block;font-weight:400}',
      '.sfx-row .sfx-err{font-size:10.5px;color:#ff8484;display:block;font-weight:400}',
      '.sfx-sw{position:relative;width:40px;height:22px;border-radius:11px;background:rgba(255,255,255,.14);',
      'border:none;transition:background .15s;flex:none}',
      '.sfx-sw.sfx-on{background:#5b7cfa}',
      '.sfx-sw::after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;',
      'background:#fff;transition:transform .15s}',
      '.sfx-sw.sfx-on::after{transform:translateX(18px)}',
      '.sfx-params{padding:2px 12px 10px;display:none}',
      '.sfx-item.sfx-exp .sfx-params{display:block}',
      '.sfx-prow{display:flex;align-items:center;gap:8px;margin:7px 0}',
      '.sfx-prow label{width:104px;font-size:11px;color:#aab2e8;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
      '.sfx-prow input[type=range]{flex:1;accent-color:#7c93ff;height:22px}',
      '.sfx-prow .sfx-val{width:44px;text-align:right;font-size:11px;color:#8b93c9;font-variant-numeric:tabular-nums}',
      '.sfx-foot{display:flex;gap:6px;padding:8px 12px 14px;flex-wrap:wrap}',
      '#sfx-help{position:fixed;z-index:' + Z + ';inset:0;background:rgba(0,0,0,.6);display:none;',
      'align-items:center;justify-content:center;padding:20px}',
      '#sfx-help.sfx-open{display:flex}',
      '.sfx-helpbox{background:rgba(13,16,28,.98);border:1px solid rgba(120,140,255,.4);border-radius:14px;',
      'padding:16px;max-width:420px;max-height:70vh;overflow:auto;font-size:12px;color:#c9d1ff}',
      '.sfx-helpbox pre{background:rgba(255,255,255,.06);padding:8px;border-radius:8px;overflow:auto;',
      'font-size:10.5px;line-height:1.5}',
      '.sfx-x{background:none;border:none;color:#8b93c9;font-size:16px;padding:2px 6px}'
    ].join('');
    document.head.appendChild(s);
  }

  function chip() {
    var c = el('div', '', 'FX<span class="sfx-dot"></span>');
    c.id = 'sfx-chip';
    document.body.appendChild(c);
    var pos = ui.chipPos;
    if (pos && typeof pos.x === 'number') {
      c.style.left = pos.x + 'px'; c.style.top = pos.y + 'px';
    } else {
      c.style.right = '14px'; c.style.bottom = '96px';
    }
    var startX, startY, baseX, baseY, moved, dragging;
    c.addEventListener('pointerdown', function (e) {
      dragging = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      var r = c.getBoundingClientRect();
      baseX = r.left; baseY = r.top;
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 8) moved = true;
      if (moved) {
        var x = Math.max(4, Math.min(window.innerWidth - 50, baseX + dx));
        var y = Math.max(4, Math.min(window.innerHeight - 50, baseY + dy));
        c.style.left = x + 'px'; c.style.top = y + 'px';
        c.style.right = 'auto'; c.style.bottom = 'auto';
      }
    });
    c.addEventListener('pointerup', function (e) {
      dragging = false;
      if (moved) {
        var r = c.getBoundingClientRect();
        ui.chipPos = { x: r.left, y: r.top };
        save();
      } else {
        toggleSheet();
      }
    });
    ui.chipEl = c;
    updateChip();
  }

  function updateChip() {
    if (!ui.chipEl) return;
    var on = chain.some(function (e) { return e.enabled; });
    ui.chipEl.classList.toggle('sfx-on', on);
  }

  function toggleSheet(force) {
    if (!ui.sheet) return;
    var open = force !== undefined ? force : !ui.sheet.classList.contains('sfx-open');
    ui.sheet.classList.toggle('sfx-open', open);
    if (open) renderList();
  }

  function renderList() {
    if (!ui.listEl) return;
    ui.listEl.textContent = '';
    chain.forEach(function (entry) {
      var item = el('div', 'sfx-item' + (ui.expanded[entry.id] ? ' sfx-exp' : ''));
      var row = el('div', 'sfx-row');
      var sw = el('button', 'sfx-sw' + (entry.enabled ? ' sfx-on' : ''));
      sw.addEventListener('click', function (ev) {
        ev.stopPropagation();
        entry.enabled = !entry.enabled;
        sw.classList.toggle('sfx-on', entry.enabled);
        save(); rebuild();
      });
      var nameBox = el('div');
      nameBox.appendChild(el('span', 'sfx-name', escapeHtml(entry.name)));
      var sub = entry.builtin ? (entry.def && entry.def.desc ? entry.def.desc : 'built-in') : (entry.path || 'user shader');
      var subEl = el('span', 'sfx-sub', escapeHtml(sub));
      if (entry._error) subEl = el('span', 'sfx-err', '⚠ ' + escapeHtml(entry._error));
      nameBox.appendChild(subEl);
      nameBox.addEventListener('click', function () {
        ui.expanded[entry.id] = !ui.expanded[entry.id];
        item.classList.toggle('sfx-exp', !!ui.expanded[entry.id]);
        if (ui.expanded[entry.id]) renderParams(item, entry);
      });
      row.appendChild(sw);
      row.appendChild(nameBox);
      if (!entry.builtin) {
        var rm = el('button', 'sfx-x', '✕');
        rm.title = 'remove';
        rm.addEventListener('click', function (ev) {
          ev.stopPropagation();
          chain = chain.filter(function (e2) { return e2 !== entry; });
          save(); rebuild();
        });
        row.appendChild(rm);
      }
      item.appendChild(row);
      item.appendChild(el('div', 'sfx-params'));
      if (ui.expanded[entry.id]) renderParams(item, entry);
      ui.listEl.appendChild(item);
    });
    if (!chain.length) {
      ui.listEl.appendChild(el('div', 'sfx-sub', 'No effects yet — add one below or tap a row’s toggle.'));
    }
    updateChip();
  }

  function renderParams(item, entry) {
    var box = item.querySelector('.sfx-params');
    if (!box) return;
    box.textContent = '';
    var defs = entry.builtin ? entry.def.params : (entry._paramDefs || []);
    defs.forEach(function (p) {
      var row = el('div', 'sfx-prow');
      var lab = el('label', '', escapeHtml(p.label));
      var input = document.createElement('input');
      input.type = 'range';
      input.min = p.min; input.max = p.max; input.step = p.step || 0.01;
      var val = entry.params[p.k];
      if (typeof val !== 'number') val = p.def;
      input.value = val;
      var vEl = el('span', 'sfx-val', fmtNum(val));
      input.addEventListener('input', function () {
        var v = parseFloat(input.value);
        vEl.textContent = fmtNum(v);
        if (p.vec !== undefined) {
          var arr = entry.params[p.vec];
          if (Array.isArray(arr)) { arr[p.comp] = v; entry.params[p.vec] = arr.slice(); }
        } else {
          entry.params[p.k] = v;
        }
        save(); markDirty();
      });
      row.appendChild(lab); row.appendChild(input); row.appendChild(vEl);
      box.appendChild(row);
    });
  }

  function fmtNum(v) {
    if (Math.abs(v) >= 100) return String(Math.round(v));
    return (Math.round(v * 1000) / 1000).toString();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function buildSheet() {
    var sheet = el('div', '');
    sheet.id = 'sfx-sheet';
    var head = el('div', 'sfx-head');
    head.appendChild(el('b', '', 'ShaderFX'));
    head.appendChild(el('small', '', chain.filter(function (e) { return e.enabled; }).length + ' active'));
    var closeBtn = el('button', 'sfx-btn', 'Close');
    closeBtn.addEventListener('click', function () { toggleSheet(false); });
    head.appendChild(closeBtn);
    sheet.appendChild(head);

    ui.listEl = el('div');
    ui.listEl.id = 'sfx-list';
    sheet.appendChild(ui.listEl);

    var foot = el('div', 'sfx-foot');
    var addBtn = el('button', 'sfx-btn', '+ Shaders folder');
    addBtn.addEventListener('click', pickUserShader);
    var offBtn = el('button', 'sfx-btn', 'All off');
    offBtn.addEventListener('click', function () {
      chain.forEach(function (e) { e.enabled = false; });
      save(); rebuild(); renderList();
    });
    var helpBtn = el('button', 'sfx-btn', '?');
    helpBtn.addEventListener('click', function () { renderHelpContent(); ui.help.classList.add('sfx-open'); });
    foot.appendChild(addBtn); foot.appendChild(offBtn); foot.appendChild(helpBtn);
    sheet.appendChild(foot);

    document.body.appendChild(sheet);
    ui.sheet = sheet;

    var help = el('div', '');
    help.id = 'sfx-help';
    document.body.appendChild(help);
    help.addEventListener('click', function (e) {
      if (e.target === help) help.classList.remove('sfx-open');
    });
    ui.help = help;
    renderHelpContent();
  }

  function renderHelpContent() {
    var help = ui.help;
    help.textContent = '';
    var box = el('div', 'sfx-helpbox');
    box.innerHTML =
      '<b>ShaderFX — MME-style effects</b><br><br>' +
      'Effects run as GLSL post-processes on the rendered frame (like .fx post effects in MikuMikuEffect on Windows). Order = the list above (top first).<br><br>' +
      '<b>Your own shaders:</b> put <code>.glsl</code> files in ' +
      '<code>/storage/emulated/0/MMDStudio/Shaders/</code> and tap “+ Shaders folder”.' +
      'A shader is a Babylon post-process fragment shader:' +
      '<pre>precision highp float;\nvarying vec2 vUV;\nuniform sampler2D textureSampler;\nuniform float strength; // slider\nvoid main(){\n  vec4 c = texture2D(textureSampler, vUV);\n  gl_FragColor = vec4(c.rgb * strength, c.a);\n}</pre>' +
      'Optional header lines:<br>' +
      '<pre>// @name My Effect\n// @param strength Strength 0.5 0 2 0.01\n// @off</pre>' +
      'Undeclared float/vec2/3/4 uniforms get sliders automatically. A uniform named like <code>time</code> gets the frame clock; <code>texelSize</code>-style vec2 gets 1/frame size.<br><br>' +
      '<b>Console API:</b> <code>window.ShaderFX.list() / enable(id,on) / setParam(id,key,v) / addShader(path) / clear()</code>';
    var foot = el('div');
    foot.style.textAlign = 'right';
    foot.style.marginTop = '10px';
    var ok = el('button', 'sfx-btn', 'OK');
    ok.addEventListener('click', function () { help.classList.remove('sfx-open'); });
    foot.appendChild(ok);
    box.appendChild(foot);
    help.appendChild(box);
  }

  function pickUserShader() {
    listShadersDir().then(function (paths) {
      if (!paths.length) {
        toast('No .glsl files in ' + SHADER_DIR + ' — see ? for the format');
        return;
      }
      var help = ui.help;
      help.textContent = '';
      var box = el('div', 'sfx-helpbox');
      box.innerHTML = '<b>Pick a shader</b>';
      var listWrap = el('div');
      listWrap.style.marginTop = '8px';
      paths.forEach(function (p) {
        var b = el('button', 'sfx-btn', escapeHtml(p.split('/').pop()));
        b.style.display = 'block';
        b.style.margin = '6px 0';
        b.style.width = '100%';
        b.style.textAlign = 'left';
        b.addEventListener('click', function () {
          help.classList.remove('sfx-open');
          fetchShaderText(p).then(function (text) {
            addUserShader(p, text);
            toast('ShaderFX: added ' + p.split('/').pop());
          }).catch(function (e) { toast('ShaderFX load failed: ' + e); });
        });
        listWrap.appendChild(b);
      });
      box.appendChild(listWrap);
      var cancel = el('div', '', '<div style="text-align:right;margin-top:10px"><button class="sfx-btn" id="sfx-pick-cancel">Cancel</button></div>');
      box.appendChild(cancel);
      help.appendChild(box);
      help.classList.add('sfx-open');
      help.querySelector('#sfx-pick-cancel').addEventListener('click', function () {
        help.classList.remove('sfx-open');
        renderHelpContent();
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Console API
   * ------------------------------------------------------------------ */

  function exposeApi() {
    window.ShaderFX = {
      list: function () {
        return chain.map(function (e) {
          return { id: e.id, name: e.name, builtin: e.builtin, path: e.path || null,
                   enabled: e.enabled, params: JSON.parse(JSON.stringify(e.params)), error: e._error || null };
        });
      },
      enable: function (id, on) {
        var e = chain.find(function (x) { return x.id === id || x.name === id; });
        if (!e) return 'no such effect';
        e.enabled = !!on; save(); rebuild(); return 'ok';
      },
      setParam: function (id, key, value) {
        var e = chain.find(function (x) { return x.id === id || x.name === id; });
        if (!e) return 'no such effect';
        e.params[key] = value; save(); markDirty(); return 'ok';
      },
      addShader: function (path, glslText) {
        if (glslText) return addUserShader(path || 'inline', glslText);
        return fetchShaderText(path).then(function (t) { return addUserShader(path, t); });
      },
      remove: function (id) {
        chain = chain.filter(function (x) { return !(x.id === id || x.name === id); });
        save(); rebuild(); return 'ok';
      },
      clear: function () {
        chain = chain.filter(function (x) { return x.builtin; });
        chain.forEach(function (x) { x.enabled = false; });
        save(); rebuild(); return 'ok';
      },
      open: function () { toggleSheet(true); },
      close: function () { toggleSheet(false); },
      rebuild: function () { rebuild(); return 'ok'; }
    };
  }

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */

  function boot(m) {
    mmd = m;
    // seed every builtin (disabled) so the panel lists them and ids are addressable
    BUILTINS.forEach(function (def) {
      chain.push({
        id: def.id, name: def.name, builtin: true, path: null,
        enabled: false, params: defaultParams(def), glsl: def.glsl, def: def, _error: null
      });
    });
    // Expose the console API FIRST so a UI/render glitch can never hide ShaderFX.*
    exposeApi();
    try { restore(); } catch (e) { console.warn('[ShaderFX] restore', e); }
    try { css(); } catch (e) { console.warn('[ShaderFX] css', e); }
    try { chip(); } catch (e) { console.warn('[ShaderFX] chip', e); }
    try { buildSheet(); } catch (e) { console.warn('[ShaderFX] sheet', e); }
    try { renderList(); } catch (e) { console.warn('[ShaderFX] list', e); }
    try { ensureLoop(); } catch (e) { console.warn('[ShaderFX] loop', e); }
    try { rebuild(); } catch (e) { console.warn('[ShaderFX] rebuild', e); }
    console.log('[ShaderFX] ready — ' + chain.length + ' effects, ' +
      chain.filter(function (e) { return e.enabled; }).length + ' active');
  }

  function waitForApp(attempt) {
    attempt = attempt || 0;
    var m = window.__MMD;
    if (m && m.state && m.state.scene && m.resolvePath) {
      try { boot(m); return; } catch (e) {
        console.error('[ShaderFX] boot failed', e);
      }
    }
    if (attempt > 240) { console.warn('[ShaderFX] giving up: __MMD never appeared'); return; }
    setTimeout(function () { waitForApp(attempt + 1); }, 250);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { waitForApp(); });
  } else {
    waitForApp();
  }
})();
