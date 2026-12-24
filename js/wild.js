// 曠野：洞穴、剪羊毛、夜裡的營、燒毀的城
import { C, E, P, PLUG, X, paint, rng } from './art.js';
import { Actor, DARK, P as sparks, P2, R, begin, bg, fire, glow, later, makeTerrain, onUpdate, people, play, setMood, tween } from './kit.js';
import { SKY } from './skies.js';
import { farTown } from './town.js';
import { smokeColumn } from './battle.js';
import { openGround } from './kingdom.js';
import { lieDown } from './handy.js';

const flat = { noInk: 1 }, WOOD = ['#3c2418', '#64402a', '#906440', '#bc9060'], ROCK = ['#2a2024', '#443438', '#64504e', '#8c7468'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], LOAF = ['#8c5420', '#bc7c34', '#e0ac5c', '#f8dc9c'], LINEN = ['#8c8474', '#c0b8a0', '#e8e2cc', '#fffdf2'], IRON = ['#3e434e', '#646b78', '#98a2ae', '#dfe6ec'], WOOL = ['#a89c88', '#d0c6b0', '#ece6d4', '#fffdf4'], FIG = ['#3c2034', '#5c3450', '#845474', '#b08098'];
Object.assign(PLUG, {
  // 洞穴裡的石壁：一格一格接起來
  cavewall: kind => { const random = rng((+kind || 1) * 17), W = 192, H = 150, parts = [P([[0, 0], [W, 0], [W, H], [0, H]], ROCK, flat)]; for (let i = 0; i < 64; i++) { const x = random() * W, y = random() * H, w = 10 + random() * 22, h = 6 + random() * 12; parts.push(P([[x - w, y + h * 0.4], [x - w * 0.5, y - h], [x + w * 0.4, y - h * 0.8], [x + w, y + h * 0.2], [x + w * 0.4, y + h], [x - w * 0.6, y + h * 0.8]], ROCK, { ...flat, bias: (random() - 0.6) * 0.3 })); } for (let i = 0; i < 26; i++) { const x = random() * W, y = random() * H; parts.push(C(x, y, x + (random() - 0.5) * 24, y + 8 + random() * 16, 0.9, 0.5, [ROCK[0], ROCK[1]], flat)); } return paint(W, H, parts); },
  stalactites: kind => { const random = rng((+kind || 1) * 41), parts = [P([[0, 0], [120, 0], [120, 7], [0, 7]], ROCK, flat)]; for (let i = 0; i < 9; i++) { const x = 6 + i * 13 + random() * 6, w = 5 + random() * 6, tall = 12 + random() * 34; parts.push(P([[x - w, 3], [x + w, 3], [x + w * 0.4, tall * 0.55], [x, tall], [x - w * 0.4, tall * 0.5]], ROCK)); } return paint(120, 50, parts); },
  bigsword: () => paint(22, 78, [P([[7, 20], [15, 20], [15, 66], [11, 77], [7, 66]], IRON), C(11, 22, 11, 68, 0.7, 0.7, [IRON[2], IRON[3]], flat), C(3, 18, 19, 18, 2.2, 2.2, GOLD), C(11, 16, 11, 6, 1.9, 1.9, WOOD), E(11, 4, 3.4, 3.4, GOLD)]),
  raisincakes: () => paint(40, 22, [P([[2, 16], [38, 16], [35, 21], [5, 21]], WOOD), ...[[10, 13], [22, 13], [31, 13], [16, 7], [27, 7]].map(([x, y]) => E(x, y, 5.6, 3.2, FIG)), ...[[9, 12], [12, 13], [21, 12], [24, 13], [16, 6], [27, 6]].map(([x, y]) => E(x, y, 0.9, 0.9, ['#d8b0c4', '#f0d4e0'], flat))]),
  waterjug: () => paint(20, 30, [E(10, 19, 8, 9, ['#5c2a1c', '#8c4428', '#b8683c', '#dc9860']), P([[7, 3], [13, 3], [13, 12], [7, 12]], ['#5c2a1c', '#8c4428', '#b8683c', '#dc9860']), C(5, 3, 15, 3, 1.4, 1.4, ['#8c4428', '#b8683c', '#dc9860']), C(13, 6, 18, 13, 1, 1, ['#8c4428', '#b8683c'], flat), C(3, 18, 17, 18, 0.9, 0.9, ['#2c5470', '#4884a8'], flat)]),
  fleecepile: () => { const random = rng(5), parts = []; for (let i = 0; i < 15; i++) parts.push(E(8 + random() * 38, 24 - (i / 15) * 16 + random() * 4, 8 - i * 0.24, 5, WOOL)); return paint(54, 32, parts); },
  shears: () => paint(30, 16, [P([[1, 4], [18, 7], [18, 9], [2, 7]], IRON), P([[1, 12], [18, 9], [18, 7], [2, 9]], IRON), C(18, 7, 27, 4, 1.2, 1.2, IRON), C(18, 9, 27, 12, 1.2, 1.2, IRON), C(27, 4, 27, 12, 1.3, 1.3, IRON)]),
});

// 洞穴裡面：石壁、鐘乳石、洞口照進來的光（mouth 是洞口的 x）
export function insideTheCave({ mouth = -3, x1 = 30, warm = null, mood = 'hold', light = 1 } = {}) {
  begin({ ...DARK, top: '#0c0a10', mid: '#16121a', bot: '#1c1618', fog: '#141014', hemi: '#a8a0b0', ground: '#3c3030', key: '#c8d4f0', hemiI: 0.72 * light, keyI: 0.7 * light, stars: 0, refl: 0, spark: 0.1, fogN: 30, fogF: 120, vig: 0.66, dof: 0.2 }, { pitch: 9, up: 2.4, half: 5.2 }, true); setMood(mood);
  makeTerrain({ x0: -20, w: x1 + 30, z0: -8, d: 36, h: () => 0.75, green: 0, sandTo: 2 }); for (let i = 0; i < Math.ceil((x1 + 26) / 12); i++) for (let level = 0; level < 2; level++) new Actor('cavewall:' + (1 + (i + level) % 3), -14 + i * 11.94, -5.4 - level * 0.02, { y: 0.6 + level * 9.3, sink: 0, shadow: false });
  for (let i = 0; i < 7; i++) new Actor('stalactites:' + (1 + i % 3), -10 + i * 7.2, -4.6 + (i % 2) * 0.4, { y: P2() ? 7.4 : 4.9, sink: 0, shadow: false }); [[-1, -3.6, 1.1], [4.4, -4, 0.8], [17.6, -3.8, 1.2], [22, -3.4, 0.9]].forEach(([x, z, scale], index) => new Actor('rock:' + (1 + index % 4), x, z, { scale }));
  const day = { k: 1 }; glow(mouth, 4.6, 0.6, () => day.k, { c: '#cfe0ff', dist: 17, k: 26 }); if (warm !== null) { new Actor('hearth', warm, -2.1, { scale: 0.7, shadow: false }); const flame = fire(warm, -2, 0.8, 0.7, 1); glow(warm, 2.8, -0.6, () => flame.k, { c: '#ffa850', dist: 13, k: 18 }); } return { day };
}
// 睡著的營：人躺在地上，胸口慢慢起伏，頭上飄著小小的光點。.wake() 都醒來
export function sleepingCamp(centre, count, { spacing = 1.7, z = -1.7, skip = () => false } = {}) {
  const sleepers = people(Array.from({ length: count }, (_, index) => [['soldier', 'man', 'youth', 'soldier'][index % 4], centre + (index - (count - 1) / 2) * spacing, z - (index % 3) * 0.75, ['ash', 'ochre', 'moss', 'clay', 'teal'][index % 5]])).filter((person, index) => !skip(index)); sleepers.forEach((person, index) => { lieDown(person, { headLeft: index % 2 === 0 }); dozing(person); }); sleepers.wake = () => sleepers.forEach((person, index) => later(index * 0.1, () => { person.dozing = false; person.wake?.('down'); })); return sleepers;
}
// 睡著的人頭上飄起來的小光點
export function dozing(person, { offset = 0 } = {}) { person.dozing = true; let next = R() * 2; onUpdate(dt => { next -= dt; if (next > 0 || !person.dozing) return; next = 1.1 + R(); sparks().emit({ x: person.p.x + offset + (R() - 0.5) * 0.3, y: person.p.y + 0.6, z: person.p.z + 0.3, vx: 0.16, vy: 0.4, life: 2.2, size: 0.07, color: '#a8c4f0', bright: 1.1 }); }); }
// 燒毀的城：遠遠的斷牆，還在冒煙
export function burntCity(sky = {}, { mood = 'grief', centre = 11, place = 'negev' } = {}) { openGround({ ...SKY.ash, place, ...sky }, { mood, trees: [], grass: 160, sun: null }); [[-7, -5.6], [-1.4, -6.2], [4.4, -5.4], [10.4, -6], [16.4, -5.4], [22, -6.2]].forEach(([dx, z], index) => new Actor('ruin:' + (1 + index % 4), centre - 8 + dx, z, { scale: 0.96 })); return [centre - 5, centre + 1, centre + 7].map((x, index) => smokeColumn(x, -6.4, { y: 2.4, rate: 16, height: 1.5, size: 0.24, strength: 0.7 + index * 0.1 })); }
// 山坡：person 沿著斜坡走，height 跟著變
export const farAcross = (x, scale = 0.5) => farTown(x, -15, { scale });
// 一串禮物飛到驢背上
export const loadUp = (item, target, seconds = 0.7) => { play('pop'); const fromX = item.p.x, fromY = item.p.y, fromZ = item.p.z; return bg(tween(seconds, t => { item.p.x = fromX + (target.p.x - fromX) * t; item.p.y = fromY + (target.p.y + 1.6 - fromY) * t + Math.sin(t * Math.PI) * 1.2; item.p.z = fromZ + (target.p.z + 0.1 - fromZ) * t; }).then(() => item.remove())); };

