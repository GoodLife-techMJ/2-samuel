// 撒母耳記下第十七章：兩個計謀，井裡的報信人，過約旦河
import { Actor, P, P2, R, S, bg, dustUp, enter, fly, glow, later, lerp, look, people, play, setMood, splash, tally, title, tween, tweenEnv, until, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { village } from './town.js';
import { reachEach } from './deeds.js';
import { mapOfCanaan } from './landmap.js';
import { dot, lights } from './handy.js';
import { crowdOf, openGround } from './kingdom.js';
import { cedarHall, riverside } from './citadel.js';
import { torchFor } from './battle.js';

async function twoCounsels() {
  cedarHall({ mood: 'hold' }); const son = cast('押沙龍', 12.4, { z: -2.2, face: 'sit' }), adviser = cast('亞希多弗', 9.4, { z: -1 }), elders = people([['elder', 14.6, -1.8, 'wool'], ['judge', 15.6, -1.4, 'ash'], ['elder', 16.6, -1.8, 'clay']]), friend = cast('戶篩', -4, { z: -0.8, speed: 2.4 }), show = (names, seconds = 4, options = {}) => { const row = pictureRow(names, 10.4, pictureHeight() + 0.1, { size: P2() ? 2.2 : 3, ...options }); row.show(); later(seconds, () => row.hide()); }; elders.forEach(person => person.face('side', true)); await arrive(10.4, '走進押沙龍的會議');
  await tell(1, 4, { '一萬二千人': () => { adviser.named(2.4); bg(tally('挑選', 0, 12000, '人', 1.4)); play('drum'); }, '我就單殺王一人': 'low', '平安無事': 'breath', '以這話為美': () => { elders.forEach(person => person.face('down')); play('chime'); } });
  await tell(5, 7, { '亞基人戶篩來': () => { bg(walkTo(friend, 8.4, -0.8)); friend.named(2.8); play('step'); }, '你就說吧': () => { son.face('side', true); }, '這次所定的謀不善': () => { friend.face('side'); play('drum'); adviser.face('side', true); } });
  await tell(8, 10, { '丟崽子的母熊': () => { show(['beast:bear'], 5, { size: 3.2 }); play('roar'); }, '藏在坑中': 'low', '膽大如獅子': () => { show(['beast:lion'], 5, { size: 3.2 }); play('roar'); } });
  await tell(11, 13, { '海邊的沙那樣多': () => { const sand = lights(160); for (let i = 0; i < 120; i++) dot(sand, 10.4 + (R() - 0.5) * (P2() ? 8 : 15), pictureHeight() - 0.6 + R() * 1.6, -3, { colour: '#f0d898', size: 0.1, delay: R() * 1.6 }); play('wind'); }, '如同露水下在地上': () => { for (let i = 0; i < 50; i++) later(i * 0.05, () => P().emit({ x: 10.4 + (R() - 0.5) * (P2() ? 8 : 15), y: 6 + R() * 2, z: -1 + R() * 2, vx: 0, vy: -1.6, life: 3.2, size: 0.07, color: '#a8e0ff', bright: 1.6 })); play('chime'); }, '將那城拉到河裡': () => { show(['keep', 'longrope'], 4); play('creak'); }, '一塊小石頭都不剩下': 'crash' });
  await tell(14, 14, { '計謀更好': () => { son.face('down'); elders.forEach(person => person.face('down')); play('horn'); adviser.face('glum'); }, '定意破壞': () => { const light = heaven(10.4, { rest: 0.5 }); light.pulse(2.2); play('light'); } }, { endHold: 2.4 }); await close();
}

async function downInTheWell() {
  openGround({ ...SKY.night, place: 'salem', hemiI: 1 }, { mood: 'hold', town: 19, trees: [[-7, -5.6, 'olive'], [22, -5.8, 'olive']] }); const friend = cast('戶篩', 8.4, { z: -1 }), priests = [cast('撒督', 10.6, { z: -1, flip: true }), cast('亞比亞他', 11.8, { z: -1.3, flip: true })], maid = people([['maid', 13.4, -0.9, 'rose']], { sp: 3 })[0]; void friend; torchFor(priests[0]); await arrive(10.4, '走到戶篩和祭司那裡');
  await tell(15, 17, { '如此如此': 'low', '急速打發人去': () => { play('drum'); }, '務要過河': 'splash', '有一個使女出來': () => { bg(walkTo(maid, 28, -0.9)); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  // 院子裡的井：兩個人下去，旅人幫婦人把井口蓋好
  const yard = await changeScene(() => { village({ ...SKY.dawn, place: 'judea' }, { start: 6, houses: 3, well: null }); setMood('hold'); const well = new Actor('wellmouth:open', 11.4, -0.9, { scale: 0.9 }), woman = cast('井邊的婦人', 13.2, { z: -1.4, flip: true }), pair = [cast('亞希瑪斯', -2, { z: -0.7, speed: 4 }), cast('祭司約拿單', -3.2, { z: -1, speed: 4 })], items = [new Actor('lidstone', 6.2, 0.2, { scale: 0.6, edge: '#ffe2a0' }), new Actor('grainheap:1', 8.2, 0.6, { scale: 0.42, edge: '#ffe2a0' })]; return { well, woman, pair, items }; }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 18, { '有一個童子看見': () => { yard.pair.forEach((person, index) => bg(walkTo(person, 10.4 - index, person.p.z))); play('step'); }, '有一口井': () => { yard.pair.forEach(person => person.named(2)); play('breath'); }, '下到井裡': () => { yard.pair.forEach((person, index) => later(index * 0.7, () => { bg(tween(0.6, t => { person.p.x = lerp(person.p.x, 11.4, t); }).then(() => { person.a.mesh.visible = false; play('splash'); })); })); } }, { endHold: 1 }); let told = false; bg(tell(19, 19, { '蓋蓋上井口': () => { yard.woman.named(2); }, '沒有洩漏': 'chime' }, { endHold: 0.8 }).then(() => { told = true; }));
  await reachEach(yard.items, '幫忙蓋住井口', (item, index) => { play('pop'); bg(fly(item, () => [11.4, 1.6, -0.8], 0.8, 1.6).then(() => { item.remove(); play(index ? 'dig' : 'thud'); yard.well.setArt('wellmouth:hidden'); dustUp(11.4, 1.4, 12); })); }, 1.3); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  const hunters = people([['soldier', -4, -0.8, 'crimson'], ['soldier', -5.2, -1.2, 'crimson']], { sp: 3 }); hunters.forEach((person, index) => bg(walkTo(person, 9.6 - index * 1.2, person.p.z))); await tell(20, 20, { '在哪裡': 'drum', '他們過了河了': () => { yard.woman.face('side', true); play('breath'); }, '找不著': () => { hunters.forEach(person => bg(walkTo(person, -14, person.p.z, true))); play('step'); } }, { endHold: 2 }); await close();
}

async function acrossTheJordan() {
  riverside({ ...SKY.night, hemiI: 1.1 }, { mood: 'hold', wide: 9, near: 1.7, reeds: 14 }); const king = cast('大衛王', 11, { z: -0.9, garb: 'sack', speed: 1.4 }), pair = [cast('亞希瑪斯', 0, { z: -0.6, speed: 4 }), cast('祭司約拿單', -1.2, { z: -0.9, speed: 4 })], folk = crowdOf(P2() ? 5 : 9, P2() ? 6.4 : 3.6, { spacing: 1.05, z: -1.1, speed: 1.5 }), torches = [torchFor(king), torchFor(folk[1]), torchFor(folk[3])]; void torches; await arrive(10.4, '走到約旦河邊', { pitch: 16, up: [4.2, 3.4], lane: 1.2 }); pair.forEach((person, index) => bg(walkTo(person, 9.6 - index * 1.1, person.p.z)));
  await tell(21, 22, { '從井裡上來': 'splash', '快快過河': () => { king.named(2.2); play('drum'); }, '都起來，過約旦河': () => { [king, ...pair, ...folk].forEach((person, index) => later(index * 0.35, () => { bg(walkTo(person, person.p.x + 1.6, -12.4)); later(1, () => { for (let k = 0; k < 6; k++) later(k * 0.6, () => splash(person.p.x, person.p.z, 7, 0.8)); }); })); play('bigsplash'); }, '到了天亮': () => { bg(tweenEnv({ ...SKY.dawn }, 4)); play('light'); }, '無一人不過約旦河': 'harp' }, { endHold: 2.4 }); await close(1.2);
  // 只看見遠處一間屋子，窗裡的燈熄了
  const house = await changeScene(() => { openGround({ ...SKY.dusk, place: 'hebron' }, { mood: 'still', trees: [[5, -5.4, 'olive'], [18, -5.6, 'olive']] }); new Actor('house:4', 11.6, -5.4, { scale: 0.9 }); const window2 = { k: 1 }; glow(11.6, 2.8, -4, () => window2.k, { c: '#ffc070', dist: 8, k: 14 }); return { window2 }; }, { dark: 0.1 }); standBy(10.4);
  await tell(23, 23, { '歸回本城': 'low', '留下遺言': () => { bg(tween(2.4, t => { house.window2.k = 1 - t; })); bg(tweenEnv({ ...SKY.night, hemiI: 0.5, keyI: 0.4 }, 4)); } }, { endHold: 2 }); await close(1.2);
  const map = await changeScene(() => mapOfCanaan([[35.55, 32.05]], { names: { 耶路撒冷: [35.23, 31.78], 瑪哈念: [35.68, 32.2], 約旦河: [35.55, 31.95] }, reach: P2() ? 5.4 : 9, sky: { ...SKY.morning }, mood: 'hold', lift: 0.8 }), { dark: 0.1 });
  await tell(24, 24, { '到了瑪哈念': () => { map.shine([[35.55, 31.9], [35.68, 32.2]], '#a8d8ff'); play('chime'); }, '也都過了約旦河': () => { map.shine([[35.35, 31.85], [35.52, 31.98]], '#ff9a70'); play('drum'); } }, { endHold: 1.4 }); await close();
}

async function breadInTheWilderness() {
  openGround({ ...SKY.gold, place: 'gilead' }, { mood: 'rest', town: 20, trees: [[-7, -5.6, 'oak'], [24, -5.8, 'oak']] }); const king = cast('大衛王', 12.6, { z: -1.4, garb: 'dim', face: 'sit' }), tired = [['father', 9.4, -1.7, 'sack'], ['mother', 10.6, -1.8, 'dim'], ['boy', 11.5, -1.3, 'dim', 0.7], ['soldier', 14.2, -1.7, 'dim'], ['elder', 15.2, -1.4, 'sack']].map(row => people([row])[0]), hosts = [cast('朔比', 5.4, { z: -1.8 }), cast('瑪吉', 6.5, { z: -2.1 }), cast('巴西萊', 7.6, { z: -1.8 })], food = [['barleycake', 3.2, 0.2], ['figs', 5, 0.7], ['cheeses', 6.8, 0.2], ['honeycomb', 8.4, 0.7]].map(([name, x, z]) => new Actor(name, x, z, { scale: 0.62, edge: '#ffe2a0' })); tired.forEach(person => person.face('sit')); let told = false; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4); await title(S.part);
  bg(tell(25, 29, { '立亞瑪撒作元帥': 'drum', '安營在基列地': 'horn', '拿轄的兒子朔比': () => { hosts[0].named(2.4); play('chime'); }, '亞‧米利的兒子瑪吉': () => hosts[1].named(2.4), '羅基琳人巴西萊': () => { hosts[2].named(2.6); play('chime'); }, '綿羊、奶餅': 'sheep', '必飢渴困乏了': () => { king.named(2); play('heart'); const light = heaven(12, { rest: 0.4 }); light.pulse(1.7); } }, { endHold: 1.6 }).then(() => { told = true; }));
  await reachEach(food, '把食物拿給疲乏的人', (item, index) => { const person = tired[[0, 1, 3, 4][index]]; play('pop'); bg(fly(item, () => [person.p.x + 0.3, 1.6, person.p.z + 0.4], 0.9, 2).then(() => { play('chime'); person.face('up'); sparkle(person, '#ffe2a0', 18, 1.2); later(1.4, () => person.face('sit')); })); }, 1.3); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); await wait(1.4); await close(1.6);
}

export const SCENES = [twoCounsels, downInTheWell, acrossTheJordan, breadInTheWilderness];
