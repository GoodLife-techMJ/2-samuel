// 撒母耳記下第四章：伊施波設被殺，大衛不肯收這樣的報信
import { Actor, P2, bg, dustUp, fade, later, onUpdate, people, play, setMood, tween, tweenEnv } from './kit.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function fiveYearsOld() {
  stoneHall({ hemiI: 0.72, keyI: 0.7 }, { x1: 28, pillars: [5.2, P2() ? 16 : 18.6], lamp: 12, mood: 'grief' }); new Actor('throne', 12.4, -3, { scale: 0.94 }); const young = cast('伊施波設', 12.4, { z: -2.3, face: 'glum' }), captains = [cast('巴拿', 8, { z: -1.2 }), cast('利甲', 9.2, { z: -1.5 })], folk = people([['elder', 14.8, -1.6, 'wool'], ['judge', 15.8, -1.2, 'ash']]); await arrive(10.4, '走進瑪哈念的廳');
  await tell(1, 3, { '手就發軟': () => { young.named(2.4); tremble([young], 0.1); play('low'); }, '也都驚惶': () => { tremble(folk, 0.08); play('heart'); }, '一名巴拿': () => captains[0].named(2.4), '一名利甲': () => captains[1].named(2.4), '在那裡寄居': 'breath' }, { endHold: 0.6 }); await close(1);
  // 五歲的米非波設：乳母抱著他跑
  const run = await changeScene(() => { village({ ...SKY.ember, place: 'jezreel' }, { start: 3, houses: 6, well: null }); setMood('grief'); const nurse = cast('乳母', 1, { z: -0.8, speed: 4 }), child = new Actor('human:mephiboy:side:sky', 1, -0.7, { scale: 0.56, sink: 0, shadow: false }); const held = { on: true }; onUpdate(() => { if (held.on) child.p.set(nurse.p.x + 0.4, nurse.p.y + 0.7, nurse.p.z + 0.1); }); const others = people([['mother', -2, -1.6, 'rose'], ['father', -3.2, -1.2, 'clay'], ['elder', -4.4, -1.7, 'wool']], { sp: 3.6 }); return { nurse, child, held, others }; }, { dark: 0.1 }); standBy(10.4); [run.nurse, ...run.others].forEach((person, index) => bg(walkTo(person, 11 - index * 1.4, person.p.z)));
  await tell(4, 4, { '他才五歲': () => { run.nurse.named(2.4); play('heart'); play('step'); }, '抱著他逃跑': () => { play('wind'); }, '掉在地上': () => { run.held.on = false; bg(tween(0.4, t => { run.child.p.y = 1.5 - 0.7 * t; run.child.p.x = run.nurse.p.x + 0.4 + 0.5 * t; })); later(0.4, () => { play('thud'); dustUp(run.child.p.x, 1.4, 14); quake(0.1, 0.4); run.child.setArt('human:mephiboy:sit:sky'); run.nurse.face('bow'); }); }, '腿就瘸了': () => { weep(run.nurse, 7); play('flute'); sparkle(run.child, '#a8d4ff', 16, 0.8); } }, { endHold: 3 }); await close();
}

async function heatOfTheDay() {
  // 中午，安靜的屋子；門關上以後，只聽見風
  village({ ...SKY.noon, place: 'gilead' }, { start: 3, houses: 6, well: 17 }); setMood('still'); const pair = [cast('利甲', 2, { z: -0.9, speed: 1.8 }), cast('巴拿', 0.8, { z: -1.2, speed: 1.8 })], sack2 = new Actor('sack:1', 9.4, -1.6, { scale: 0.7 }); void sack2; await arrive(10.4, '走到伊施波設的家門口'); pair.forEach((person, index) => bg(walkTo(person, 9 - index * 1.1, person.p.z)));
  await tell(5, 6, { '午熱的時候': () => { play('wind'); }, '正睡午覺': 'breath', '假作要取麥子': () => { pair.forEach(person => person.named(2)); bg(walkTo(pair[0], 10.6, -2.4)); bg(walkTo(pair[1], 10, -2.2)); play('step'); }, '逃跑了': () => { bg(fade(0.96, 1)); play('low'); } }, { endHold: 1 });
  await changeScene(() => { openGround({ ...SKY.night, place: 'jordan' }, { mood: 'still', path: 0.6, trees: [[-7, -5.6, 'palm'], [22, -5.8, 'palm']] }); }, { dark: 0.4 }); standBy(10.4); const runners = [cast('利甲', -2, { z: -0.9, speed: 1 }), cast('巴拿', -3.2, { z: -1.3, speed: 1 })]; runners.forEach((person, index) => bg(walkTo(person, 12 - index * 1.2, person.p.z)));
  await tell(7, 8, { '臥房裡': 'low', '走了一夜': () => { play('wind'); play('step'); }, '見大衛王，說': () => { bg(tweenEnv({ ...SKY.dawn }, 5)); }, '報了仇': 'drum' }, { endHold: 2 }); await close();
}

async function innocentBlood() {
  stoneHall({}, { x1: 28, pillars: [5.2, P2() ? 16 : 18.6], lamp: 12, mood: 'grief' }); new Actor('throne', 12.4, -3, { scale: 1 }); const king = cast('大衛王', 12.4, { z: -2.3, face: 'side', flip: true }), pair = [cast('利甲', 9.2, { z: -1 }), cast('巴拿', 8, { z: -1.3 })], guards = people([['soldier', 14.6, -1.6, 'ash'], ['soldier', 6.4, -1.8, 'ash']]); guards.forEach(person => holding(person, 'spear', { dx: 0.4, dy: 0.1, scale: 0.8 })); await arrive(10.4, '走進大衛的廳');
  await tell(9, 11, { '脫離一切苦難': () => { king.named(2.4); const light = heaven(12.4, { rest: 0.4 }); light.pulse(1.6); play('harp'); }, '自以為報好消息': 'low', '惡人將義人殺在': () => { king.face('down'); pair.forEach(person => person.face('glum')); tremble(pair, 0.1); play('drum'); }, '流他血的罪': 'low' }, { endHold: 0.8 }); await close(1.4);
  await changeScene(() => { openGround({ ...SKY.dusk, place: 'hebron' }, { mood: 'still', trees: [[-8, -5.6, 'olive'], [24, -5.6, 'olive']] }); new Actor('cave', 11, -3.8, { scale: 0.62 }); const mourners = people([['soldier', 8.6, -1.2, 'sack'], ['elder', 13.2, -1.3, 'sack'], ['soldier', 14.4, -1.6, 'sack']]); mourners.forEach(person => person.face('glum')); }, { dark: 0.4 }); standBy(10.4);
  await tell(12, 12, { '吩咐少年人': 'low', '希伯崙押尼珥的墳墓': () => { bg(tweenEnv({ ...SKY.night }, 5)); play('flute'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [fiveYearsOld, heatOfTheDay, innocentBlood];
