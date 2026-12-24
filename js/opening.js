// 開場畫面：夜裡的耶路撒冷，大衛提著一盞油燈站在王宮的平頂上，城裡一片黑暗，書名是一格一格沒有點燈的窗。點一下，燈光從他手裡往外散開，照到哪裡，哪裡的窗就亮起來；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, lerp, flash, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH } from './world.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { glow, later } from './kit.js';
import { cast } from './actors.js';
import { lampFor, palaceRoof } from './citadel.js';
import { SKY } from './skies.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, rows = [TITLE] } = {}) {
  const W = 11, H = 11, out = [], lines = rows.map(row => [...row].map(char => GLYPH[char]));
  lines.forEach((glyphs, line) => glyphs.forEach((glyph, index) => { const ox = (index - (glyphs.length - 1) / 2) * (W + gap), oy = ((lines.length - 1) / 2 - line) * (H + gap), has = (i, j) => glyph[j]?.[i] === '#';
    glyph.forEach((row, j) => [...row].forEach((char, i) => { if (char === '#') out.push({ i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1) }); })); }));
  const span = (size, count) => size * count + gap * (count - 1); out.w = span(W, Math.max(...lines.map(line => line.length))); out.h = span(H, lines.length); return out;
}
// ═════════ 書名是夜裡的窗：一格一個窗，燈光照到就亮 ═════════
const TEXEL = 8; // 書名每一格畫成幾個像素
function titleTexture(rows) { // 紅＝窗裡（1）還是窗框（0），綠＝明暗，藍＝這一格自己的亂數（亮的先後、火光怎麼晃）
  const grid = cells({ gap: 1.6, rows }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d'), noise = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), own = noise(cell.i + cell.x * 3, cell.j + cell.y * 5);
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const inside = i > 0 && i < TEXEL - 1 && j > 0 && j < TEXEL - 1 && !(j === 1 && (i === 1 || i === TEXEL - 2)), frame = 120 + (j === 0 ? 70 : 0) + (i === 0 ? 40 : 0) - (j === TEXEL - 1 ? 60 : 0) - (i === TEXEL - 1 ? 30 : 0) + own * 30, pane = 255 - Math.hypot(i - 3.5, (j - 5) * 0.8) * 34; pen.fillStyle = `rgb(${inside ? 255 : 0},${Math.round(Math.max(20, Math.min(255, inside ? pane : frame)))},${Math.round(own * 255)})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
const DARKNESS = { ...SKY.night, top: '#070b22', mid: '#141a44', bot: '#2c3060', fog: '#1c2048', hemi: '#7c8cc8', key: '#8c9cdc', hemiI: 0.62, keyI: 0.62, stars: 0.9, bloom: 0.46, vig: 0.6, dof: 0.16, spark: 0.1 };
const LAMPLIGHT = { ...SKY.night, top: '#0c1644', mid: '#2c3070', bot: '#7c5c74', fog: '#443c64', hemi: '#c0b4d4', key: '#ffd8a0', hemiI: 0.9, keyI: 0.95, stars: 1.2, bloom: 0.54, vig: 0.46 };
const titleArt = {};
export function openingScene() {
  start(); const tall = view.portrait, lift = tall ? (view.h < 680 ? 0.09 : 0) : view.h < 480 ? 0.13 : 0; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  const art = titleArt[tall] ||= titleTexture(tall ? ['撒母耳', '記下'] : [TITLE]);
  const city = palaceRoof(DARKNESS, { centre: MIDDLE, mood: 'still', moon: [tall ? -0.12 : 0.34, tall ? 0.1 : 0.1] }); setMood('still');
  const king = cast('大衛王', MIDDLE + (tall ? 0 : 0.2), { z: -1, face: 'down', scale: 1.24 }), lamp = lampFor(king, { dx: 0.62, dy: 1, scale: 0.6, strength: 0.7 }), wide = { k: 0 }; glow(MIDDLE, 4, 2, () => wide.k, { c: '#ffc078', dist: 26, k: 34 });
  spawn(MIDDLE - (tall ? 1.7 : 2.2), 0.6, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.8 : 3, ly: -lift });
  // 書名：擺在城的上空，大小跟著畫面算；扁的畫面照高度縮小
  const width = 13, height = width * art.h / art.w, depth = -16, y0 = tall ? 9 : 7, uniforms = { map: { value: art.texture }, uTime, shown: { value: 0 }, lit: { value: 0 }, texels: { value: new T.Vector2(art.w, art.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,shown,lit;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 pane=texture2D(map,cell);vec2 away=(cell-vec2(.5,-.24))*vec2(1.,texels.y/texels.x);float reach=lit*1.24;float dist=length(away);
    if(pane.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*4.6/texels).a);}if(rim<.5||shown<.5)discard;gl_FragColor=vec4(mix(vec3(.02,.025,.09),vec3(.13,.05,.03),smoothstep(0.,.05,reach-dist)),.96*smoothstep(.5,1.,shown));return;}
    float own=pane.b,on=smoothstep(0.,.03,reach-dist-own*.2);float flicker=.9+.1*sin(uTime*(3.+own*5.)+own*40.);
    vec3 dark=pane.r>.5?mix(vec3(.13,.16,.36),vec3(.27,.32,.60),pane.g):mix(vec3(.24,.27,.48),vec3(.62,.68,.94),pane.g);vec3 warm=pane.r>.5?mix(vec3(.98,.55,.12),vec3(1.,.97,.72),smoothstep(.3,1.,pane.g))*flicker*(1.04+own*.12):mix(vec3(.42,.19,.05),vec3(.95,.62,.24),pane.g);
    vec3 c=mix(dark,warm,on);float edge=smoothstep(.07,0.,abs(reach-dist-own*.2-.02))*step(.01,lit)*step(lit,.995);c+=vec3(1.,.74,.32)*edge*.7;gl_FragColor=vec4(c,smoothstep(0.,1.,shown*1.6-own*.6));}` }));
  title.position.set(MIDDLE, y0, depth); title.renderOrder = 6; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = tall ? view.w * 0.8 : Math.min(view.w * 0.62, view.h * 0.3 * width / height), goalY = top + (tall ? view.h * 0.17 : height * want / width / 2 + 4) + lift * view.h, scale = want / (spot(y0, depth).u * width); title.scale.setScalar(scale);
  for (let i = 0; i < 30; i++) { const now = spot(title.position.y, depth); title.position.y += (now.py - goalY) / now.u; }
  onUpdate(dt => { if (R() < dt * (1 + uniforms.lit.value * 6)) P().emit({ x: MIDDLE + (R() - 0.5) * 18, y: 1.2 + R() * 4, z: -2 + R() * 3, vx: 0.2, vy: 0.3, life: 3.6, size: 0.045, color: uniforms.lit.value > 0.3 ? '#ffd890' : '#a8b4e8', bright: 1.2, sw: 0.5 }); });
  dawn(1.6); bg((async () => { await wait(0.6); play('star'); await tween(2, t => { uniforms.shown.value = t; }, t => t); })());
  let risen = false;
  const reveal = () => { if (risen) return; risen = true; play('light'); later(0.5, () => play('harp')); bg(tweenEnv(LAMPLIGHT, 3.6)); bg(lamp.to(1.8, 1.6)); bg(tween(3, t => { wide.k = t * 0.8; })); bg(tween(3.4, t => { uniforms.lit.value = t; }, t => t)); later(1.4, () => play('chime')); later(0.5, () => city.lightUp(110, 2.6)); };
  return { reveal, enter: () => {
    if (uniforms.shown.value < 1) bg(tween(0.6, t => { uniforms.shown.value = Math.max(uniforms.shown.value, t); }));
    reveal(); const from = title.position.y, to = from + lift * view.h / spot(from, depth).u; if (lift) bg(tween(1.8, t => { title.position.y = lerp(from, to, t); })); // 書名升回原來的高度
    return dock({ y: to, z: depth, w: width * scale, h: height * scale * (tall ? 1.3 : 2.6) }, 1.8);
  } };
}
