// 撒母耳記下第十一章：王宮平頂上的那一晚。畫面只有燈、門和一封信
import { Actor, P2, bg, enter, fade, fly, glow, later, people, play, setMood, tween, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { bonfire, home } from './town.js';
import { dot, lieDown, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { dozing } from './wild.js';
import { cedarHall, cedarPorch, davidsGate, lampFor, palaceRoof } from './citadel.js';
import { farLights, lightAt } from './battle.js';

async function onTheRoof() {
  palaceRoof({ ...SKY.dusk }, { mood: 'hold', lamps: 16 }); const king = cast('大衛王', 10.4, { z: -1.4, face: 'up' }), lamp = lampFor(king, { strength: 0 }), afar = farLights(20); await arrive(10.4, '走上王宮的平頂');
  await tell(1, 2, { '出戰的時候': () => { for (let i = 0; i < 14; i++) lightAt(afar, 1 + i * 0.6, -26, { size: 0.3, lift: 5.4, colour: '#ff9858', delay: i * 0.1 }); play('horn'); }, '仍住在耶路撒冷': () => { king.named(2.4); play('breath'); }, '太陽平西': () => { bg(tweenEnv({ ...SKY.night, hemiI: 0.72, keyI: 0.6 }, 5)); bg(lamp.to(1, 2)); }, '平頂上遊行': () => { bg(walkTo(king, 12.8, -1.4)); play('step'); }, '看見一個婦人': () => { king.face('up'); play('low'); setMood('still'); } }, { endHold: 0.8 }); const envoy = people([['servant', 1, -0.8, 'ash']], { sp: 2.6 })[0]; bg(walkTo(envoy, 10.6, -0.8));
  await tell(3, 5, { '打聽那婦人': () => { king.face('side', true); }, '烏利亞的妻': () => { play('drum'); envoy.face('bow'); }, '將婦人接來': () => { bg(walkTo(envoy, -8, -0.8, true)); bg(lamp.to(0, 2.4)); king.face('up'); play('low'); }, '她就回家去了': () => { bg(tweenEnv({ hemiI: 0.4, keyI: 0.36 }, 3)); play('wind'); }, '我懷了孕': () => { king.face('glum'); play('heart'); } }, { endHold: 2.6 }); await close(1.4);
}

async function outsideThePalaceDoor() {
  cedarHall({ mood: 'hold' }); const king = cast('大衛王', 12.4, { z: -2.2, face: 'sit' }), man = cast('烏利亞', 1, { z: -0.9, speed: 2.4 }); await arrive(10.4, '走進大衛的宮'); bg(walkTo(man, 9.4, -0.9));
  await tell(6, 8, { '打發赫人烏利亞': 'step', '問約押好': () => { man.named(2.4); king.face('side', true); play('breath'); }, '洗洗腳吧': 'low', '送他一分食物': () => { bg(walkTo(man, -5, -0.9, true)); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const gate = await changeScene(() => { davidsGate({ ...SKY.night }, { centre: 13 }); setMood('still'); bonfire(8.4, -2.4, 0.6); const guards = people([['soldier', 6, -1.6, 'ash'], ['servant', 10.4, -1.4, 'clay'], ['soldier', 14.8, -1.7, 'moss']]); guards.forEach((person, index) => { lieDown(person, { headLeft: index % 2 === 0 }); dozing(person); }); const man = cast('烏利亞', 12.4, { z: -0.8 }); new Actor('sleepmat', 12.4, -0.95, { shadow: false }); lieDown(man); return { man, sleeper: dozing(man) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(9, 9, { '睡在宮門外': () => { play('star'); gate.man.named(2.4); } }, { endHold: 1.4 }); await close(0.9);
  const hall = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'hold', lamps: 12, hang: [14.6] }); return { king: cast('大衛王', 12.4, { z: -1.2, face: 'side', flip: true }), man: cast('烏利亞', 9.4, { z: -0.9 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 11, { '為甚麼不回家去呢': () => { play('breath'); }, '都住在棚裡': () => { const row = pictureRow(['covenantark', 'tent:1'], 10.4, pictureHeight() + 0.1, { size: 2 }); row.show(); later(5, () => row.hide()); hall.man.named(2.4); play('chime'); }, '我決不行這事': () => { const light = heaven(9.4, { rest: 0.4 }); light.pulse(1.7); hall.king.face('glum'); play('harp'); } });
  await tell(12, 13, { '明日我打發你去': 'low', '使他喝醉': () => { glimpse('silvercup', 10.4, pictureHeight(), { size: 1.4, seconds: 3 }); play('low'); }, '還沒有回到家裡去': () => { bg(fade(0.7, 2)); play('star'); } }, { endHold: 1.4 }); await close(0.9);
}

async function aSealedLetter() {
  cedarHall({ dim: true, mood: 'still' }); const king = cast('大衛王', 12.6, { z: -1.4, face: 'glum' }), table = new Actor('longtable', 13.8, -1.9, { scale: 0.42 }), letter = new Actor('sealedletter', 13.6, -1.2, { y: 1.9, scale: 0.4, sink: 0, shadow: false }); void table; lampFor(king, { strength: 0.8 }); const man = cast('烏利亞', 2, { z: -0.9, speed: 2 }); await arrive(10.4, '走進亮著一盞燈的房間'); bg(walkTo(man, 9.6, -0.9));
  await tell(14, 15, { '大衛寫信': () => { play('scribble'); play('low'); king.face('down'); }, '隨手帶去': () => { king.face('side', true); bg(fly(letter, () => [man.p.x + 0.44, man.p.y + 0.5, man.p.z + 0.1], 1, 0.8)); play('breath'); man.named(2.4); }, '便退後': () => { play('drum'); king.face('glum'); } }, { endHold: 1.2 }); await close(1);
  // 走在帶信的人旁邊
  const road = await changeScene(() => { openGround({ ...SKY.dawn, place: 'gilead' }, { mood: 'grief', width: 120, path: 0.7, trees: [[-6, -5.6, 'oak'], [9, -5.8, 'oak'], [24, -5.6, 'oak']], town: 30 }); const man = cast('烏利亞', 4, { z: -0.9, speed: 2.4 }); holding(man, 'sealedletter', { dx: 0.5, dy: 0.24, scale: 0.36 }); man.lead(21, -0.9, 4); return { man }; }, { dark: 0.1 }); enter(-1.6, 1.9, -5.6, 40, 3.7, 1.4);
  await walkAndListen([[15, '跟在烏利亞後面', 16, 16, { '有勇士': () => { road.man.named(2.4); play('low'); } }]]); await close(1);
  // 只看見遠處的城牆和燈火，其中一點熄了
  const wall = await changeScene(() => { davidsGate({ ...SKY.dusk, place: 'gilead' }, { centre: 16 }); setMood('still'); const camp = lights(60), points = Array.from({ length: P2() ? 9 : 15 }, (_, index) => ({ x: (P2() ? 6.4 : 3.6) + index * (P2() ? 0.94 : 1), y: 1.6 + (index % 3) * 0.24 })); points.forEach((point, index) => { if (index !== (P2() ? 5 : 8)) dot(camp, point.x, point.y, -3, { colour: '#ffd890', size: 0.34, delay: index * 0.06 }); }); const one = points[P2() ? 5 : 8], flame = { k: 1 }; const lamp = new Actor('oillamp:lit', one.x, -2, { scale: 0.7 }); glow(one.x, 1.9, -1.2, () => flame.k, { c: '#ffc070', dist: 9, k: 16 }); return { lamp, flame }; }, { dark: 0.1 }); standBy(10.4);
  await tell(17, 21, { '烏利亞也死了': () => { wall.lamp.setArt('oillamp:out'); bg(tween(1.4, t => { wall.flame.k = 1 - t; })); play('low'); setMood('grief'); bg(tweenEnv({ ...SKY.night }, 7)); }, '約押差人去': 'step', '王若發怒': 'drum', '一塊上磨石': 'thud', '赫人烏利亞也死了': 'low' }, { endHold: 2.4 }); await close(1.4);
}

async function herMourning() {
  cedarPorch(SKY.ember, { mood: 'grief', throne: 12.6 }); const king = cast('大衛王', 12.6, { z: -1.3, face: 'side', flip: true }), envoy = cast('報信的人', 1, { z: -0.9, speed: 2.8 }); await arrive(10.4, '走進大衛的宮'); bg(walkTo(envoy, 9.4, -0.9));
  await tell(22, 25, { '奏告大衛': () => { envoy.face('bow'); play('step'); }, '敵人強過我們': 'drum', '赫人烏利亞也死了': () => { king.face('down'); play('low'); }, '不要因這事愁悶': () => { play('breath'); }, '沒有一定的': 'low' }, { endHold: 0.8 }); await close(1);
  const house = await changeScene(() => { home({}, { centre: 10.6, family: false, table: false, lamps: [15.4] }); bg(tweenEnv({ hemiI: 0.6, keyI: 0.5 }, 0.1)); setMood('grief'); const widow = cast('拔示巴', 10.4, { z: -1.2, garb: 'sack', face: 'glum' }), maid2 = people([['maid', 8.2, -1.7, 'ash']])[0]; maid2.face('glum'); return { widow }; }, { dark: 0.1 }); standBy(10.4);
  await tell(26, 26, { '就為他哀哭': () => { house.widow.face('bow'); weep(house.widow, 12); play('flute'); } }, { endHold: 2.6 }); await close(1.2);
  const night = await changeScene(() => { palaceRoof({ ...SKY.night }, { mood: 'still', lamps: 40 }); const king = cast('大衛王', 10.4, { z: -1.2, face: 'up' }), lamp = lampFor(king, { strength: 0.9 }); return { king, lamp }; }, { dark: 0.1 }); standBy(10.4);
  await tell(27, 27, { '哀哭的日子過了': 'wind', '生了一個兒子': 'breath', '甚不喜悅': () => { night.king.face('glum'); bg(night.lamp.to(0, 2.4)); bg(tweenEnv({ ...SKY.storm }, 3)); play('drum'); later(1.4, () => play('thunder')); } }, { endHold: 3.6 }); await close(1.8);
}

export const SCENES = [onTheRoof, outsideThePalaceDoor, aSealedLetter, herMourning];
