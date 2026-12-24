// 以拉谷：歌利亞、五塊光滑的石子、甩石的機弦，還有大衛的琴和約拿單的箭
import { C, E, P, PLUG, X, paint, rng } from './art.js';
import { Actor as Figure, P as sparks, R, above, bg, dustUp, glint, later, onUpdate, play, talk, tween } from './kit.js';
import { showName } from './troupe.js';

const flat = { noInk: 1 }, WOOD = ['#3c2418', '#64402a', '#906440', '#bc9060'], BRONZE = ['#4c2814', '#80481c', '#b8742c', '#eab45c', '#fff0b8'], IRON = ['#23262e', '#3e434e', '#646b78', '#98a2ae', '#dfe6ec'], SKIN = ['#5c3020', '#8c5034', '#b8744c', '#dc9c70'], HAIR = ['#18100e', '#2c1e1a', '#44302a'], CRIMSON = ['#4c1820', '#7c2832', '#ac4844', '#d8806c'], LEATHER = ['#2c1a12', '#4c3020', '#704a30', '#98704c'], LINEN = ['#8c8474', '#c0b8a0', '#e8e2cc', '#fffdf2'], STONE = ['#4c5460', '#74808c', '#a4b0b8', '#dce4e8'];

// 身高六肘零一虎口：比常人高出一大截，銅盔、鎧甲、護膝、背上的銅戟、手裡的大槍
function giant(pose) {
  const W = 84, H = 104, step = pose === 'walkA' ? 4 : pose === 'walkB' ? -4 : 0, shout = pose === 'shout', cx = 42, parts = [];
  // 背上的銅戟
  parts.push(C(cx - 20, 70, cx + 2, 22, 1.5, 1.4, WOOD), P([[cx + 1, 24], [cx + 6, 10], [cx + 8, 22]], BRONZE));
  // 腿、銅護膝、鞋
  [[-8, step], [9, -step]].forEach(([dx, move]) => { parts.push(C(cx + dx, 66, cx + dx + move, 82, 5.6, 5, SKIN), P([[cx + dx + move - 5, 78], [cx + dx + move + 5, 78], [cx + dx + move + 4.4, 97], [cx + dx + move - 4.4, 97]], BRONZE), C(cx + dx + move, 80, cx + dx + move, 95, 0.8, 0.8, [BRONZE[3], BRONZE[4]], flat), P([[cx + dx + move - 5, 97], [cx + dx + move + 6, 97], [cx + dx + move + 8, 103], [cx + dx + move - 5, 103]], LEATHER)); });
  // 戰裙
  parts.push(P([[cx - 17, 54], [cx + 17, 54], [cx + 20, 72], [cx - 20, 72]], CRIMSON)); for (let i = 0; i < 6; i++) parts.push(P([[cx - 17 + i * 6, 55], [cx - 12.4 + i * 6, 55], [cx - 12.6 + i * 6.3, 70], [cx - 18 + i * 6.3, 70]], LEATHER, { bias: 0.05 }), E(cx - 15 + i * 6.2, 66, 1.2, 1.2, BRONZE, flat));
  // 左手
  parts.push(C(cx - 17, 34, cx - 23, 47, 5, 4.4, SKIN), C(cx - 23, 47, cx - 20, 57, 4.4, 3.8, SKIN), P([[cx - 27, 44], [cx - 19, 46], [cx - 17, 54], [cx - 24, 54]], LEATHER), E(cx - 19, 59, 4, 3.8, SKIN));
  // 鎧甲：一排一排的甲片
  parts.push(P([[cx - 17, 28], [cx + 17, 28], [cx + 19, 40], [cx + 16, 57], [cx - 16, 57], [cx - 19, 40]], BRONZE)); for (let row = 0; row < 6; row++) for (let i = 0; i < 9; i++) { const x = cx - 15 + i * 3.8 + (row % 2) * 1.9, y = 33 + row * 4.4; if (x < cx + 16) parts.push(E(x, y, 1.9, 2.2, [BRONZE[1], BRONZE[2], BRONZE[3]], flat)); }
  parts.push(P([[cx - 17, 53], [cx + 17, 53], [cx + 17, 58], [cx - 17, 58]], LEATHER), E(cx, 55.4, 3, 2.6, BRONZE)); parts.push(E(cx - 17, 30, 6.6, 5.6, BRONZE), E(cx + 17, 30, 6.6, 5.6, BRONZE));
  // 腰上的刀
  parts.push(C(cx - 12, 56, cx - 22, 78, 2.2, 1.6, LEATHER), C(cx - 9, 51, cx - 13, 58, 1.6, 1.4, BRONZE));
  // 頭：鬍子、銅盔、盔上的紅纓
  parts.push(E(cx + 1, 18, 9.4, 9.4, SKIN), P([[cx - 8, 19], [cx + 10, 19], [cx + 9, 28], [cx + 1, 34], [cx - 7, 28]], HAIR), C(cx + 2, 23, cx + 6, 23, 0.8, 0.8, shout ? ['#5c1c20', '#8c3034'] : SKIN, flat), E(cx + 1, 17, 1.4, 1.4, ['#f4ead8', '#fffaf0'], flat), E(cx + 7, 17, 1.4, 1.4, ['#f4ead8', '#fffaf0'], flat), X([[cx + 1, 17], [cx + 7, 17]], '#20140f'), C(cx - 1, 14, cx + 3, 15, 0.7, 0.7, HAIR, flat), C(cx + 6, 15, cx + 9, 14, 0.7, 0.7, HAIR, flat));
  parts.push(P([[cx - 9, 24], [cx - 10, 11], [cx - 6, 4], [cx + 3, 1], [cx + 10, 6], [cx + 12, 13], [cx - 4, 13], [cx - 5, 24]], BRONZE), C(cx - 9, 13, cx + 12, 13, 1.3, 1.3, [BRONZE[2], BRONZE[3], BRONZE[4]], flat), C(cx - 12, 13, cx - 3, 1.6, 2.2, 2.6, CRIMSON), C(cx - 3, 1.6, cx + 6, 1.8, 2.4, 1.4, CRIMSON));
  // 槍和右手：槍桿粗如織布的機軸
  const sx = shout ? cx + 32 : cx + 28, top = shout ? 14 : 10; parts.push(C(sx, 102, sx, top + 12, 2.1, 2.1, WOOD), P([[sx - 5, top + 14], [sx, top - 9], [sx + 5, top + 14], [sx, top + 18]], IRON), C(sx, top + 2, sx, top + 14, 0.7, 0.7, [IRON[3], IRON[4]], flat));
  parts.push(C(cx + 18, 33, cx + 25, shout ? 34 : 45, 5, 4.4, SKIN), C(cx + 25, shout ? 34 : 45, sx - 1, shout ? 28 : 50, 4.2, 3.8, SKIN), E(sx, shout ? 27 : 50, 4, 3.8, SKIN)); return paint(W, H, parts);
}
Object.assign(PLUG, {
  goliath: pose => giant(pose),
  bigshield: () => paint(30, 44, [P([[3, 4], [15, 0], [27, 4], [28, 26], [22, 38], [15, 43], [8, 38], [2, 26]], BRONZE), P([[7, 8], [15, 5], [23, 8], [23, 25], [15, 37], [7, 25]], CRIMSON, flat), E(15, 20, 5, 5, BRONZE), E(14, 18.6, 1.6, 1.6, [BRONZE[3], BRONZE[4]], flat)]),
  smoothstone: kind => { const random = rng((+kind || 1) * 13); return paint(16, 13, [E(8, 7.4, 6.2 + random(), 4.4 + random() * 0.8, STONE), E(6, 5.4, 2.2, 1.2, [STONE[2], STONE[3]], flat)]); },
  cheeses: () => paint(40, 24, [P([[2, 17], [38, 17], [35, 23], [5, 23]], WOOD), ...[[9, 14], [20, 14], [31, 14], [14, 8], [26, 8], [20, 3.4]].map(([x, y]) => E(x, y, 5.4, 3.4, ['#c8a860', '#e4cc88', '#f6e8b8', '#fffbe4']))]),
  arrow: () => paint(40, 9, [C(2, 4.5, 33, 4.5, 0.8, 0.8, WOOD), P([[31, 1], [39, 4.5], [31, 8]], IRON), P([[1, 0], [8, 3], [8, 4.5], [3, 4.5]], LINEN, flat), P([[1, 9], [8, 6], [8, 4.5], [3, 4.5]], LINEN, flat)]),
  lyre: () => paint(34, 38, [C(8, 34, 4, 8, 2, 1.7, WOOD), C(26, 34, 31, 6, 2, 1.7, WOOD), C(3, 8, 32, 6, 1.7, 1.7, WOOD), P([[5, 27], [28, 27], [25, 37], [9, 37]], WOOD, { bias: 0.08 }), ...[9, 13, 17, 21, 25].map(x => C(x, 9, x * 0.8 + 3.4, 30, 0.45, 0.45, ['#f4e2b0', '#fff6d8'], flat))]),
  // 有大窗戶的樓房：窗子是透空的，人可以從裡面探出來
  windowhouse: () => { const wall = ['#6c5040', '#94745a', '#bc9a78', '#dcc09c'], random = rng(9), parts = [P([[4, 126], [6, 8], [102, 8], [104, 126]], wall), P([[1, 2], [107, 2], [106, 11], [2, 11]], wall, { bias: 0.12 })]; for (let i = 0; i < 34; i++) { const x = 9 + random() * 84, y = 16 + random() * 104; parts.push(C(x, y, x + 5 + random() * 7, y, 0.7, 0.7, [wall[0], wall[1]], flat)); } parts.push(P([[32, 24], [76, 24], [76, 64], [32, 64]], WOOD), P([[28, 62], [80, 62], [80, 68], [28, 68]], WOOD, { bias: 0.1 })); const house = paint(108, 127, parts); house.getContext('2d').clearRect(36, 28, 36, 34); return house; },
  longrope: () => { const parts = []; for (let i = 0; i < 20; i++) parts.push(C(3 + Math.sin(i * 0.9), i * 4.4 + 1, 3 + Math.sin(i * 0.9 + 0.9), i * 4.4 + 5, 1.1, 1.1, ['#5c4020', '#94703c', '#ccaa68', '#f0dca0'], i % 2 ? { bias: 0.1 } : {})); return paint(7, 90, parts); },
});

// 歌利亞：x 在哪裡，.walk(x) 一步一步走過去，.shout() 大喊，.fall() 仆倒
export function goliathAt(x, { z = -1.2, scale = 0.62, flip = true } = {}) {
  const body = new Figure('goliath:stand', x, z, { scale, flip }), giantMan = { body, p: body.p, stride: 0, down: false }; giantMan.tag = talk('歌利亞', above(body.p, 104 / 16 * scale + 0.3)); giantMan.named = (seconds = 2.8) => { showName(giantMan.tag, seconds); return giantMan; };
  giantMan.walk = async (to, speed = 1.7) => { const from = body.p.x, seconds = Math.abs(to - from) / speed; let steps = 0; body.flip = to < from; body.u.uFlip.value = body.flip ? 1 : 0; await tween(seconds, t => { body.p.x = from + (to - from) * t; const beat = Math.floor(t * seconds * 2.4); if (beat !== steps) { steps = beat; body.setArt(beat % 2 ? 'goliath:walkA' : 'goliath:walkB'); play('thud'); dustUp(body.p.x, 1.4, 5); } }, t => t); body.setArt('goliath:stand'); };
  giantMan.shout = (seconds = 1.6) => { body.setArt('goliath:shout'); play('drum'); play('low'); later(seconds, () => { if (!giantMan.down) body.setArt('goliath:stand'); }); };
  giantMan.fall = (seconds = 1.1) => { giantMan.down = true; body.setArt('goliath:stand'); const base = body.p.y; return bg(tween(seconds, t => { const lean = t * t; body.mesh.rotation.z = lean * Math.PI / 2 * (body.flip ? 1 : -1); body.p.y = base + lean * 0.9; if (t > 0.98 && !giantMan.landed) { giantMan.landed = true; play('rumble'); play('thud'); dustUp(body.p.x - 1.6, 6, 60); } }, t => t)); }; return giantMan;
}
// 機弦在頭上打轉：.loose(target) 甩出去
export function whirl(person, { height = 2.3, reach = 0.8 } = {}) {
  const pebble = new Figure('smoothstone:1', person.p.x, person.p.z, { scale: 0.42, shadow: false, sink: 0 }), spin = { on: true, turn: 0 }; onUpdate(dt => { if (!spin.on) return; spin.turn += dt * 13; pebble.p.set(person.p.x + Math.cos(spin.turn) * reach, person.p.y + height + Math.sin(spin.turn) * 0.24, person.p.z + 0.15); for (let i = 1; i < 6; i++) sparks().emit({ x: person.p.x + Math.cos(spin.turn) * reach * i / 6, y: person.p.y + height - 0.3 + 0.3 * i / 6 + Math.sin(spin.turn) * 0.24 * i / 6, z: person.p.z + 0.12, life: 0.06, size: 0.06, color: '#fff2d0', bright: 1 }); });
  spin.loose = async (x, y, seconds = 0.5) => { spin.on = false; const fromX = pebble.p.x, fromY = pebble.p.y; play('wind'); await tween(seconds, t => { pebble.p.x = fromX + (x - fromX) * t; pebble.p.y = fromY + (y - fromY) * t + Math.sin(t * Math.PI) * 0.35; sparks().emit({ x: pebble.p.x, y: pebble.p.y, z: pebble.p.z, life: 0.5, size: 0.09, color: '#ffe2a0', bright: 1.8 }); }, t => t); glint(x, y, person.p.z + 0.2, '#ffffff', 20); play('thud'); pebble.remove(); }; return spin;
}
// 射箭：從 (x, y) 射到 (toX, 地上)，斜插在地裡
export async function shoot(x, y, toX, z = -0.6, { seconds = 0.9, high = 2.4, flip = false } = {}) { const arrow = new Figure('arrow', x, z, { scale: 0.62, shadow: false, sink: 0, flip, edge: '#ffe2a0' }); play('wind'); const way = toX < x ? -1 : 1; arrow.flip = way < 0; arrow.u.uFlip.value = way < 0 ? 1 : 0; await tween(seconds, t => { arrow.p.x = x + (toX - x) * t; arrow.p.y = y + (0.95 - y) * t + Math.sin(t * Math.PI) * high; arrow.mesh.rotation.z = -way * (t - 0.42) * 1.5; }, t => t); play('thud'); dustUp(toX, 0.5, 5); return arrow; }
// 投出去的槍：平平地飛過去，釘在牆上
export async function hurlSpear(spear, toX, toY, { seconds = 0.34 } = {}) { const fromX = spear.p.x, fromY = spear.p.y, way = toX > fromX ? 1 : -1; play('wind'); await tween(seconds, t => { spear.p.x = fromX + (toX - fromX) * t; spear.p.y = fromY + (toY - fromY) * t; }, t => t); spear.mesh.rotation.z = -way * Math.PI / 2; play('clang'); play('crack'); const rest = spear.mesh.rotation.z; bg(tween(0.7, t => { spear.mesh.rotation.z = rest + Math.sin(t * 50) * 0.05 * (1 - t); })); }
// 琴聲：一個一個亮點從琴上飄起來
export function harpNotes(person, { side = 1 } = {}) { const song = { k: 1 }; let next = 0; onUpdate(dt => { next -= dt; if (next > 0 || song.k <= 0) return; next = 0.24; sparks().emit({ x: person.p.x + side * 0.4 + R() * 0.3, y: person.p.y + 1.1, z: person.p.z + 0.3, vx: side * (0.5 + R() * 0.7), vy: 0.5 + R() * 0.4, life: 2.6, size: 0.09, color: R() < 0.5 ? '#ffe2a0' : '#a8e4ff', bright: 1.7 * song.k }); }); let beat = 0; onUpdate(dt => { beat -= dt; if (beat > 0 || song.k <= 0) return; beat = 3.1; play('harp'); }); return song; }

