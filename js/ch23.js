// 撒母耳記下第二十三章：大衛末了的話，和他的勇士
import { Actor, Beast, P, P2, R, bg, enter, fade, fire, glint, later, look, onUpdate, people, play, setMood, splash, tally, toMarker, tween, tweenEnv, until } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { bonfire } from './town.js';
import { dot, lights } from './handy.js';
import { crowdOf, openGround, rainfall } from './kingdom.js';
import { insideTheCave, sleepingCamp } from './wild.js';
import { lentilRows } from './citadel.js';
import { army, clash, quake, retreat, troopSize } from './battle.js';

async function withoutClouds() {
  // 雨後的清晨：太陽出來，嫩草從地裡長出來
  openGround({ ...SKY.night, place: 'ephrath' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [23, -5.8, 'olive']], grass: 200, town: 20 }); const singer = cast('年老的大衛', 10.4, { z: -1, face: 'sit' }), rain = rainfall(); rain.fall(0.8, 0.2); holding(singer, 'lyre', { dx: 0.5, dy: 0.1, scale: 0.5 }); await arrive(10.4, '走到年老的大衛身邊');
  await tell(1, 3, { '大衛末了的話': () => { singer.named(2.8); play('harp'); }, '在我口中': () => { const light = heaven(10.4, { rest: 0.4 }); light.pulse(1.9); }, '以色列的磐石': 'chime', '以公義治理人民的': 'breath' });
  await tell(4, 5, { '日出的晨光': () => { rain.fall(0, 2); bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 5)); setMood('light'); play('light'); singer.face('up'); }, '發生嫩草': () => { for (let i = 0; i < (P2() ? 16 : 30); i++) later(i * 0.09, () => { const blade = new Actor('lentils:' + (1 + i % 4), 10.4 + ((i * 7.3) % (P2() ? 10 : 18)) - (P2() ? 5 : 9), -2.4 + (i * 0.37) % 3.4, { scale: 0.3, birth: 0.001 }); bg(blade.birth(0.8)); if (i % 5 === 0) play('chime'); }); play('harp'); }, '永遠的約': () => { sparkle(singer, '#ffe2a0', 40, 1.6); play('star'); } }, { endHold: 1.4 });
  const thorns = [14.6, 16.2, 17.6].map((x, index) => new Actor('thornbush', x, -2.6 - index % 2 * 0.5, { scale: 0.6, birth: 0.001 })); await tell(6, 7, { '像荊棘被丟棄': () => { thorns.forEach(bush => bg(bush.birth(0.8))); play('low'); }, '必被火焚燒': () => { thorns.forEach(bush => fire(bush.p.x, bush.p.z + 0.1, 0.9, 1, 1)); play('fire'); play('crackle'); } }, { endHold: 2.6 }); await close();
}

async function theFieldOfLentils() {
  openGround({ ...SKY.noon, place: 'shephelah' }, { mood: 'hold', width: 130, trees: [[-8, -5.6, 'olive'], [28, -5.8, 'olive']] }); lentilRows(P2() ? 5 : 2, P2() ? 17 : 20, { z: -3, rows: 3 }); const foes = army('philistine', troopSize(5, 9), P2() ? 12 : 13, { faceLeft: true, spacing: 1, z: -0.9, rows: 2 }), fleeing = crowdOf(P2() ? 3 : 5, P2() ? 5.4 : 3.6, { spacing: 1, z: -1.4, speed: 4 }), first = cast('以利亞撒', 7.4, { z: -0.7 }), other = cast('沙瑪', 9, { z: -0.8 }); holding(first, 'spear', { dx: 0.44, dy: 0.1, scale: 0.8 }); holding(other, 'swordblade', { dx: 0.44, dy: 0.2, scale: 0.4 }); await arrive(10.4, '走到長滿紅豆的田');
  await tell(8, 10, { '八百人': () => { bg(tally('一時擊殺', 0, 800, '人', 1.4)); play('drum'); }, '兒子以利亞撒': () => first.named(2.6), '手黏住刀把': () => { first.face('glum'); play('clang'); play('heart'); }, '大獲全勝': 'horn' });
  await tell(11, 12, { '兒子沙瑪': () => other.named(2.6), '面前逃跑': () => { fleeing.forEach(person => bg(walkTo(person, -9, person.p.z, true))); bg(walkTo(first, -8, -0.7, true)); play('rumble'); }, '卻站在那田間': () => { other.face('side'); const light = heaven(9.4, { rest: 0.5 }); light.pulse(2); play('drum'); }, '救護了那田': () => { retreat(foes, 24); play('horn'); quake(0.16, 1.4); } }, { endHold: 2.8 }); await close();
}

async function waterFromBethlehem() {
  insideTheCave({ mouth: 16.4, warm: 12.6, mood: 'hold' }); const chief = cast('大衛', 10.6, { garb: 'ochre', z: -1.2, face: 'sit' }), three = people([['soldier', 7, -1.2, 'ash'], ['benaiah', 6, -0.8, 'clay'], ['abishai', 5, -1.3, 'moss']], { sp: 3 }); await arrive(10.4, '走進亞杜蘭洞');
  await tell(13, 15, { '三個人': () => { three.forEach(person => sparkle(person, '#ffe2a0', 10, 1.4)); play('step'); }, '在伯利恆': 'low', '大衛渴想': () => { chief.named(2.4); play('breath'); }, '打來給我喝': () => { glimpse('wellmouth:open', 10.4, pictureHeight() - 0.6, { size: 2.2, seconds: 3.4 }); play('splash'); three.forEach(person => bg(walkTo(person, 30, person.p.z))); } }, { endHold: 0.8 }); await close(0.8);
  // 跟著三個勇士，穿過營盤，到井邊
  const night = await changeScene(() => { openGround({ ...SKY.night, place: 'ephrath' }, { mood: 'hold', width: 120, path: 0.6, trees: [[-7, -5.6, 'olive'], [11, -5.8, 'olive']], town: 26 }); [6.4, 13].forEach((x, index) => { new Actor('tent:' + (1 + index), x, -4.4, { scale: 0.9 }); bonfire(x + 2.2, -3.4, 0.5); }); sleepingCamp(9.4, P2() ? 3 : 5, { spacing: 2.4, z: -2.6 }); const well = new Actor('wellmouth:open', 22.4, -1.2, { scale: 0.9 }), three = people([['soldier', 3, -0.6, 'ash'], ['benaiah', 2, -0.9, 'clay'], ['abishai', 1, -0.5, 'moss']], { sp: 3.4 }); three.forEach((person, index) => person.lead(21.4 - index * 1.1, person.p.z, 4.4 - index * 0.9)); return { well, three }; }, { dark: 0.1 }); enter(-3, 1.9, -7, 40, 3.7, 1.4);
  await toMarker(18, 1.9, '跟著三個勇士到井邊'); look(20.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); let told = false; bg(tell(16, 16, { '從伯利恆城門旁的井裡打水': () => { play('splash'); for (let i = 0; i < 4; i++) later(i * 0.3, () => splash(22.4, -0.9, 10, 1)); const jar = holding(night.three[0], 'waterjug', { dx: 0.5, dy: 0.1, scale: 0.5 }); void jar; glint(22.4, 1.6, -0.8, '#a8e0ff', 20); }, '他卻不肯喝': 'breath' }, { endHold: 1 }).then(() => { told = true; })); await until(() => told); await close(0.9);
  const cave = await changeScene(() => { insideTheCave({ mouth: 16.4, warm: 13.6, mood: 'still' }); const chief = cast('大衛', 10.8, { garb: 'ochre', z: -1, face: 'down' }), three = people([['soldier', 8.2, -1.2, 'ash'], ['benaiah', 7.2, -0.8, 'clay'], ['abishai', 6.2, -1.3, 'moss']]), jar = new Actor('waterjug', 11.6, -0.6, { scale: 0.6 }); return { chief, three, jar }; }, { dark: 0.1 }); standBy(10.4);
  await tell(17, 17, { '這三個人冒死去打水': () => { cave.three.forEach(person => person.face('bow')); const light = heaven(11.4, { rest: 0.5 }); light.pulse(1.9); play('heart'); }, '好像他們的血一般': () => { bg(tween(0.9, t => { cave.jar.mesh.rotation.z = -1.5 * t; })); play('bigsplash'); for (let i = 0; i < 9; i++) later(0.3 + i * 0.12, () => splash(12 + i * 0.12, -0.4, 9, 0.8)); }, '大衛不肯喝': () => { cave.chief.face('pray'); play('harp'); } }, { endHold: 3 }); await close();
}

async function onASnowyDay() {
  openGround({ ...SKY.mist, place: 'snowfield' }, { mood: 'hold', trees: [], grass: 0, flowers: 0 }); for (let i = 0; i < 9; i++) new Actor('snowbank:' + (1 + i % 4), -4 + i * 3.4, -3 - i % 3 * 0.7, { scale: 0.9 }); new Actor('pit', 13, -1.4, { scale: 0.8, shadow: false }); const hero2 = cast('比拿雅', 7.4, { z: -0.9 }), first = cast('亞比篩', 5.8, { z: -1.3 }), lion = new Beast('lion', 13, -1.6, { flip: true }); lion.a.mesh.visible = false; holding(hero2, 'staff', { dx: 0.46, dy: 0, scale: 0.66 }); onUpdate(dt => { if (R() < dt * 26) P().emit({ x: 10.4 + (R() - 0.5) * 24, y: 7 + R() * 2, z: -5 + R() * 7, vx: -0.3 + R() * 0.3, vy: -0.9 - R() * 0.4, life: 8, size: 0.07, color: '#ffffff', bright: 1.3, sw: 0.6 }); }); await arrive(10.4, '走到下雪的地方');
  await tell(18, 19, { '首領': () => { first.named(2.6); play('chime'); }, '殺了三百人': 'drum', '最尊貴的': 'horn' });
  await tell(20, 21, { '比拿雅行過大能的事': () => { hero2.named(2.8); play('horn'); }, '下坑裡去': () => { bg(walkTo(hero2, 12, -0.9)); play('step'); lion.a.mesh.visible = true; play('roar'); }, '殺了一個獅子': () => { bg(fade(0.85, 0.5).then(() => { lion.a.mesh.visible = false; bg(fade(0, 1)); })); clash(12.6, { width: 3 }); }, '強壯的埃及人': () => { play('drum'); }, '奪過槍來': 'clang' });
  await tell(22, 23, { '得了名': 'chime', '作護衛長': () => { hero2.face('down'); sparkle(hero2, '#ffe2a0', 26, 1.5); play('horn'); } }, { endHold: 2.6 }); await close();
}

async function thirtySevenNames() {
  // 一個名字一顆星，一共三十七顆
  openGround({ ...SKY.night, place: 'ephrath' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [23, -5.8, 'olive']], town: 20 }); const king = cast('年老的大衛', 10.4, { z: -1.2, face: 'up' }), heavens = lights(200), base = pictureHeight() + 0.4, columns = P2() ? 7 : 10, gapX = P2() ? 1.16 : 1.6; let count = 0; await arrive(10.4, '走到大衛身邊，一起看星星');
  const shine = (howMany, colour = '#fff0c0') => { for (let i = 0; i < howMany; i++) { const n = count++; later(i * 0.8, () => { const row = Math.floor(n / columns), x = 10.4 + (n % columns - (columns - 1) / 2) * gapX + Math.sin(n * 2.3) * 0.3, y = base + 2 - row * (P2() ? 0.86 : 0.8) + Math.cos(n * 1.7) * 0.22; dot(heavens, x, y, -5, { colour, size: 0.44 }); for (let k = 0; k < 4; k++) dot(heavens, x + (k % 2 ? 0.34 : -0.34) * (k < 2 ? 1 : 0), y + (k < 2 ? 0 : k === 2 ? 0.34 : -0.34), -5, { colour, size: 0.13, delay: 0.16 }); play('star'); }); } };
  await tell(24, 31, { '約押的兄弟亞撒黑': () => { shine(2); play('harp'); }, '哈律人沙瑪': () => shine(2), '帕勒提人希利斯': () => shine(2), '亞拿突人亞比以謝': () => shine(2), '亞合人撒們': () => shine(2), '尼陀法人巴拿': () => shine(2), '比拉頓人比拿雅': () => shine(2), '伯亞拉巴人': () => shine(2) }, { hold: 0.2 });
  await tell(32, 38, { '沙本人以利雅哈巴': () => shine(2), '哈拉人沙瑪': () => shine(2), '瑪迦人亞哈拜': () => shine(2), '迦密人希斯萊': () => shine(2), '瑣巴人拿單': () => shine(2), '亞捫人洗勒': () => shine(2), '以帖人以拉': () => shine(2) }, { hold: 0.2 });
  await tell(39, 39, { '赫人烏利亞': () => { shine(7); later(1, () => { king.face('glum'); play('flute'); }); }, '共有三十七人': () => { bg(tally('共有', 0, 37, '人', 1.6)); play('harp'); } }, { endHold: 4.6 }); await close(1.8);
}

export const SCENES = [withoutClouds, theFieldOfLentils, waterFromBethlehem, onASnowyDay, thirtySevenNames];
