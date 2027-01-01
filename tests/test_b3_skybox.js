/* Regression tests for B3 skybox background state persistence.
 *
 * Usage:
 *   node --test tests/test_b3_skybox.js
 *
 * Set MMD_RUNTIME_PATH to test another runtime file (for example the old
 * implementation) against the same suite.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const RUNTIME_PATH = process.env.MMD_RUNTIME_PATH
  ? path.resolve(process.env.MMD_RUNTIME_PATH)
  : path.join(__dirname, '..', 'plus_ui_runtime.js');

class Color4 {
  constructor(r, g, b, a) {
    this.r = r; this.g = g; this.b = b; this.a = a;
  }
  clone() {
    return new Color4(this.r, this.g, this.b, this.a);
  }
  copyFrom(other) {
    if (!other) return this;
    this.r = other.r; this.g = other.g; this.b = other.b; this.a = other.a;
    return this;
  }
}

function makeEl(tag) {
  const el = {
    tagName: String(tag).toUpperCase(),
    id: '',
    style: {},
    dataset: {},
    children: [],
    innerHTML: '',
    textContent: '',
    src: '',
    value: '',
    appendChild(child) { this.children.push(child); return child; }
  };
  if (tag === 'video') {
    el.paused = false;
    el.pause = () => { el.paused = true; };
    el.load = () => { el.loaded = true; };
    el.play = () => { el.paused = false; return Promise.resolve(); };
  }
  return el;
}

function loadRuntime() {
  const body = makeEl('body');
  const head = makeEl('head');
  const document = {
    body,
    head,
    createElement(tag) { return makeEl(tag); }
  };
  const window = {};
  const context = vm.createContext({
    window,
    document,
    console,
    F: Color4
  });
  const source = fs.readFileSync(RUNTIME_PATH, 'utf8');
  vm.runInContext(source, context, { filename: RUNTIME_PATH });
  assert.ok(window.__MMDplus, 'runtime exposes window.__MMDplus');
  return { window, document, body, head, api: window.__MMDplus };
}

function makeSkybox(enabled, material) {
  let enabledState = !!enabled;
  return {
    material,
    isEnabled() { return enabledState; },
    setEnabled(value) { enabledState = !!value; },
    _setEnabledDirect(value) { enabledState = !!value; }
  };
}

function setup(options = {}) {
  const material = options.material || { name: 'sky-material-A' };
  const colorValues = options.clearColor || [0.12, 0.34, 0.56, 1];
  const scene = { clearColor: new Color4(...colorValues) };
  const skybox = options.noSkybox ? null : makeSkybox(options.enabled !== false, material);
  const mmd = options.noScene ? { skybox } : { scene, skybox };
  const h = loadRuntime();
  if (!options.noMmd) h.window.__MMD = mmd;
  const bgWrap = h.body.children.find((el) => el.id === 'mmd-bg-wrap');
  assert.ok(bgWrap, 'runtime creates the background wrapper');
  return { ...h, mmd, scene, skybox, material, bgWrap };
}

function assertColor(actual, expected, msg) {
  assert.ok(actual, msg || 'clearColor exists');
  assert.equal(actual.r, expected[0], 'clearColor.r');
  assert.equal(actual.g, expected[1], 'clearColor.g');
  assert.equal(actual.b, expected[2], 'clearColor.b');
  assert.equal(actual.a, expected[3], 'clearColor.a');
}

function assertRestored(h, expected) {
  assertColor(h.scene.clearColor, expected.clearColor);
  assert.equal(h.skybox.isEnabled(), expected.enabled, 'skybox enabled state');
  assert.equal(h.skybox.material, expected.material, 'skybox material identity');
  if (expected.bgWrap) assert.equal(h.bgWrap.style.display, 'none', 'background wrapper hidden');
}

test('1. direct image upload then Clear BG restores original state', () => {
  const h = setup();
  const expected = { clearColor: [0.12, 0.34, 0.56, 1], enabled: true, material: h.material, bgWrap: true };
  h.api.setBgImage('data:image/png;base64,AAAA');
  assert.equal(h.skybox.isEnabled(), false, 'skybox hidden while background is active');
  assertColor(h.scene.clearColor, [0, 0, 0, 0]);
  assert.equal(h.bgWrap.style.display, 'block');
  h.api.clearBg();
  assertRestored(h, expected);
});

test('2. direct video upload then Clear BG restores original state', () => {
  const h = setup();
  const expected = { clearColor: [0.12, 0.34, 0.56, 1], enabled: true, material: h.material, bgWrap: true };
  h.api.setBgVideo('data:video/mp4;base64,AAAA');
  assert.equal(h.skybox.isEnabled(), false, 'skybox hidden while video background is active');
  assertColor(h.scene.clearColor, [0, 0, 0, 0]);
  h.api.clearBg();
  assertRestored(h, expected);
});

test('3. image mode -> image upload -> video mode -> None restores HDR clearColor', () => {
  const hdr = setup({ material: { name: 'HDR-sky' }, clearColor: [0.07, 0.11, 0.19, 1] });
  const expected = { clearColor: [0.07, 0.11, 0.19, 1], enabled: true, material: hdr.material, bgWrap: true };
  hdr.api.setBgMode('image');
  hdr.api.setBgImage('data:image/png;base64,AAAA');
  hdr.api.setBgMode('video');
  assertColor(hdr.scene.clearColor, [0, 0, 0, 0], 'still transparent after mode switch');
  hdr.api.setBgMode('none');
  assertRestored(hdr, expected);
});

test('4. image mode -> image upload -> Clear BG restores original state', () => {
  const h = setup({ clearColor: [0.25, 0.5, 0.75, 1] });
  const expected = { clearColor: [0.25, 0.5, 0.75, 1], enabled: true, material: h.material, bgWrap: true };
  h.api.setBgMode('image');
  h.api.setBgImage('data:image/png;base64,AAAA');
  h.api.clearBg();
  assertRestored(h, expected);
});

test('5. video mode -> video upload -> image mode -> Clear BG restores original state', () => {
  const h = setup({ clearColor: [0.3, 0.2, 0.1, 1] });
  const expected = { clearColor: [0.3, 0.2, 0.1, 1], enabled: true, material: h.material, bgWrap: true };
  h.api.setBgMode('video');
  h.api.setBgVideo('data:video/mp4;base64,AAAA');
  h.api.setBgMode('image');
  h.api.clearBg();
  assertRestored(h, expected);
});

test('6. originally enabled skybox is restored enabled', () => {
  const h = setup({ enabled: true });
  const expected = { clearColor: [0.12, 0.34, 0.56, 1], enabled: true, material: h.material, bgWrap: true };
  h.api.setBgMode('image');
  h.api.setBgMode('none');
  assertRestored(h, expected);
});

test('7. originally disabled skybox stays disabled', () => {
  const h = setup({ enabled: false, clearColor: [0.4, 0.4, 0.4, 1] });
  const expected = { clearColor: [0.4, 0.4, 0.4, 1], enabled: false, material: h.material, bgWrap: true };
  h.api.setBgImage('data:image/png;base64,AAAA');
  assert.equal(h.skybox.isEnabled(), false);
  h.api.clearBg();
  assertRestored(h, expected);
  assert.equal(h.skybox.isEnabled(), false, 'skybox remains disabled after clear');
});

test('8. custom solid-color clearColor is restored exactly', () => {
  const h = setup({ enabled: false, clearColor: [0.91, 0.13, 0.47, 0.63] });
  const expected = { clearColor: [0.91, 0.13, 0.47, 0.63], enabled: false, material: h.material, bgWrap: true };
  h.api.setBgImage('data:image/png;base64,AAAA');
  assert.notEqual(h.scene.clearColor.r, 0.91, 'clearColor changed while background is active');
  h.api.clearBg();
  assertRestored(h, expected);
});

test('9. HDR sky with original material is restored by identity', () => {
  const hdrMat = { name: 'HDR-material-instance' };
  const h = setup({ enabled: true, material: hdrMat, clearColor: [0.02, 0.03, 0.05, 1] });
  const expected = { clearColor: [0.02, 0.03, 0.05, 1], enabled: true, material: hdrMat, bgWrap: true };
  h.api.setBgImage('data:image/png;base64,AAAA');
  // Simulate app code replacing the sky material while the background is active.
  h.skybox.material = { name: 'temporary-material' };
  h.api.clearBg();
  assertRestored(h, expected);
});

test('10. changing sky selection between two background cycles is captured', () => {
  const matA = { name: 'sky-A' };
  const matB = { name: 'sky-B' };
  const h = setup({ enabled: true, material: matA, clearColor: [0.1, 0.1, 0.1, 1] });
  h.api.setBgImage('data:image/png;base64,AAAA');
  h.api.clearBg();
  assert.equal(h.skybox.material, matA, 'cycle 1 restores material A');

  // User selects a new sky material and clear color.
  h.skybox.material = matB;
  h.skybox.setEnabled(true);
  h.scene.clearColor = new Color4(0.6, 0.7, 0.8, 1);

  h.api.setBgVideo('data:video/mp4;base64,AAAA');
  h.api.clearBg();
  assertColor(h.scene.clearColor, [0.6, 0.7, 0.8, 1]);
  assert.equal(h.skybox.isEnabled(), true);
  assert.equal(h.skybox.material, matB, 'cycle 2 restores material B, not material A');
});

test('11. repeated Clear BG calls are safe and idempotent', () => {
  const h = setup({ enabled: true, clearColor: [0.2, 0.4, 0.6, 1] });
  const originalMaterial = h.skybox.material;
  const originalColorRef = h.scene.clearColor;

  // Clear before any background must not touch the scene.
  h.api.clearBg();
  assert.equal(h.scene.clearColor, originalColorRef, 'clear with no background keeps clearColor');
  assert.equal(h.skybox.material, originalMaterial);
  assert.equal(h.skybox.isEnabled(), true);

  h.api.setBgImage('data:image/png;base64,AAAA');
  h.api.clearBg();
  assertColor(h.scene.clearColor, [0.2, 0.4, 0.6, 1]);
  assert.equal(h.skybox.material, originalMaterial);
  assert.equal(h.skybox.isEnabled(), true);
  const afterFirst = {
    color: [h.scene.clearColor.r, h.scene.clearColor.g, h.scene.clearColor.b, h.scene.clearColor.a],
    enabled: h.skybox.isEnabled(),
    material: h.skybox.material
  };
  h.api.clearBg();
  h.api.clearBg();
  assertColor(h.scene.clearColor, afterFirst.color);
  assert.equal(h.skybox.isEnabled(), afterFirst.enabled);
  assert.equal(h.skybox.material, afterFirst.material);
  assert.equal(h.bgWrap.style.display, 'none');
});

test('12a. missing skybox still restores scene clearColor', () => {
  const h = setup({ noSkybox: true, clearColor: [0.15, 0.25, 0.35, 1] });
  h.api.setBgImage('data:image/png;base64,AAAA');
  assertColor(h.scene.clearColor, [0, 0, 0, 0]);
  h.api.clearBg();
  assertColor(h.scene.clearColor, [0.15, 0.25, 0.35, 1]);
  assert.equal(h.bgWrap.style.display, 'none');
});

test('12b. unavailable MMD state does not throw or corrupt the scene', () => {
  const h = setup({ noMmd: true });
  delete h.window.__MMD;
  assert.doesNotThrow(() => h.api.setBgImage('data:image/png;base64,AAAA'));
  assert.equal(h.bgWrap.style.display, 'block');
  assert.doesNotThrow(() => h.api.clearBg());
  assert.doesNotThrow(() => h.api.clearBg());
  assert.equal(h.bgWrap.style.display, 'none');

  const h2 = setup({ noScene: true });
  const skyMat = h2.skybox.material;
  assert.doesNotThrow(() => h2.api.setBgVideo('data:video/mp4;base64,AAAA'));
  assert.equal(h2.skybox.material, skyMat, 'scene-less MMD leaves skybox unchanged');
  assert.doesNotThrow(() => h2.api.clearBg());
  assert.equal(h2.skybox.material, skyMat);
});
