// 撒母耳記下第六章：把上帝的約櫃迎進大衛城
import { Actor, G, P2, bg, dustUp, enter, fire, flash, later, look, onUpdate, people, petals, play, setMood, tally, tween, tweenEnv, until, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { callOut, cast, heaven, holding, sparkle } from './actors.js';
import { village } from './town.js';
import { reachEach } from './deeds.js';
import { arkBearers } from './shiloh.js';
import { arkCart } from './philistia.js';
import { crowdOf, openGround } from './kingdom.js';
import { cedarHall, davidsGate } from './citadel.js';
import { quake, smokeColumn } from './battle.js';

// 一路奏樂的人：會跟著隊伍往前走
const musicians = (count, start, options = {}) => crowdOf(count, start, { kinds: [['singer', 'sky'], ['youth', 'moss'], ['maid', 'rose'], ['father', 'ochre'], ['boy', 'sun'], ['singer', 'teal']], spacing: 1.05, z: -1.6, ...options });
const dance = (persons, height = 0.2) => persons.forEach((person, index) => { const base = person.p.y; onUpdate(() => { person.p.y = base + Math.abs(Math.sin(G.time * 5 + index * 0.9)) * height * (person.joy ?? 1); }); });

async function theNewCart() {
  openGround({ ...SKY.morning, place: 'shephelah' }, { mood: 'light', width: 150, path: 0.7, town: -12, trees: [[-8, -5.6, 'olive'], [7, -5.8, 'olive'], [22, -5.6, 'olive'], [37, -5.8, 'olive'], [52, -5.6, 'olive']] }); const cart = arkCart(10, -1.6), driver = people([['levite', 14.6, -1, 'wool']], { sp: 1.4 })[0], guard = cast('烏撒', 7.2, { z: -0.9, speed: 1.4 }), king = cast('大衛王', 4.6, { z: -0.9, garb: 'purple', speed: 1.4 }), band = musicians(P2() ? 4 : 8, P2() ? 1.2 : -2.4, { speed: 1.4 }); dance(band, 0.16); const all = [driver, guard, king, ...band]; await setOut(-4.6);
  const onward = distance => { bg(cart.go(cart.p.x + distance)); all.forEach(person => bg(walkTo(person, person.p.x + distance, person.p.z))); };
  await walkAndListen([[2.6, '跟著隊伍往前走', 1, 3, { '挑選的人三萬': () => { bg(tally('挑選', 0, 30000, '人', 1.8)); play('horn'); }, '約櫃運來': 'chime', '從岡上亞比拿達的家裡': () => { onward(9); play('rumble'); }, '趕這新車': 'step' }], [11.4, '再往前走', 4, 5, { '亞希約在櫃前行走': () => { onward(8); play('step'); }, '作樂跳舞': () => { king.named(2.2); band.forEach(person => { person.joy = 1.8; }); play('harp'); later(0.8, () => play('cymbal')); later(1.6, () => play('flute')); petals(king.p.x, 50); } }]]); await close();
}

async function atTheThreshingFloor() {
  openGround({ ...SKY.gold, place: 'shephelah' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']] }); [[5, -3], [16.4, -3.2], [18, -2.6]].forEach(([x, z], index) => new Actor('sheaf:' + (1 + index % 3), x, z, { scale: 0.9 })); const cart = arkCart(11.6, -1.8), king = cast('大衛王', 7, { z: -0.8, garb: 'purple' }), guard = cast('烏撒', 9.4, { z: -0.9, flip: false }), folk = musicians(P2() ? 3 : 6, P2() ? 5.8 : 1.6, { z: -2 }); await arrive(10.4, '走到拿艮的禾場');
  await tell(6, 8, { '因為牛失前蹄': () => { quake(0.12, 0.8); play('thud'); dustUp(14, 2, 18); }, '烏撒就伸手扶住': () => { guard.face('up'); play('breath'); }, '發怒': () => { play('thunder'); bg(tween(1, t => { flash.white = 0.5 * (1 - t); })); }, '他就死在': () => { guard.a.mesh.visible = false; folk.forEach(person => person.face('bow')); setMood('still'); play('low'); bg(tweenEnv({ ...SKY.storm }, 3)); }, '心裡愁煩': () => { king.face('glum'); play('wind'); } }, { endHold: 1.4 }); void cart; await close(1.4);
  const home2 = await changeScene(() => { village({ ...SKY.dusk, place: 'salem' }, { start: 3, houses: 5, well: 17 }); setMood('hold'); const ark = arkBearers(4), owner = cast('俄別以東', 13.4, { z: -1, flip: true }), king = cast('大衛王', 1.4, { z: -0.8, garb: 'purple', face: 'glum' }); return { ark, owner, king }; }, { dark: 0.1 }); standBy(10.4);
  await tell(9, 11, { '懼怕耶和華': () => { home2.king.named(2.2); play('low'); }, '運到迦特人': () => { home2.owner.named(2.4); home2.owner.face('bow'); bg(home2.ark.go(10)); play('step'); }, '三個月': () => { bg(tweenEnv({ ...SKY.dawn }, 5)); bg(tally('住了', 0, 3, '個月', 1.4)); }, '賜福給俄別': () => { const light = heaven(11.4, { rest: 0.6 }); light.pulse(2.2); home2.owner.face('up'); play('harp'); petals(12, 40); } }, { endHold: 2.4 }); await close();
}

async function sixSteps() {
  openGround({ ...SKY.noon, place: 'salem' }, { mood: 'light', width: 150, path: 0.7, town: 46, trees: [[-8, -5.6, 'olive'], [8, -5.8, 'olive'], [24, -5.6, 'olive'], [58, -5.8, 'olive']] }); const ark = arkBearers(8), king = cast('大衛王', 12.4, { z: -0.9, garb: 'linen', speed: 1.5 }), band = musicians(P2() ? 4 : 8, P2() ? 3.4 : -0.6, { speed: 1.5, z: -1.9 }); dance([king], 0.4); dance(band, 0.18); king.joy = 0; const altar = new Actor('altar:earth', 16.4, -2.8, { scale: 0.8, birth: 0.001 }); await setOut(-4.6);
  // 走六步，停下來獻祭；再走，跳舞
  await walkAndListen([[2.8, '跟著抬約櫃的人', 12, 13, { '歡歡喜喜地': () => { play('horn'); petals(9, 40); }, '抬耶和華約櫃的人走了六步': () => { for (let i = 0; i < 6; i++) later(i * 0.7, () => { play('step'); bg(ark.go(ark.p.x + 0.62)); }); }, '獻牛與肥羊': () => { bg(altar.birth(1)); play('thud'); later(0.8, () => { fire(16.4, -2.7, 1.9, 0.8, 1); smokeColumn(16.4, -2.9, { strength: 1, colour: '#c8c0c0' }); play('crackle'); }); } }], [12, '再往前走', 14, 15, { '極力跳舞': () => { king.joy = 1; king.named(2.4); bg(ark.go(ark.p.x + 9)); [king, ...band].forEach(person => bg(walkTo(person, person.p.x + 9, person.p.z))); play('harp'); later(0.6, () => play('cymbal')); for (let i = 0; i < 5; i++) later(i * 1.1, () => petals(king.p.x, 30)); }, '歡呼吹角': () => { play('horn'); later(0.7, () => play('horn')); band.forEach(person => person.face('up')); } }]]); await close();
}

async function atTheWindow() {
  davidsGate({ ...SKY.gold }, { centre: 15 }); setMood('light'); const house = new Actor('windowhouse', 7.4, -3.8, { scale: 1 }), lady = new Actor('human:michal:side:sun', 7.6, -3.5, { scale: 0.66, y: 4.72, sink: 0, shadow: false }), king = cast('大衛王', 2, { z: -0.7, garb: 'linen', speed: 1.6 }), ark = arkBearers(6), band = musicians(P2() ? 3 : 5, P2() ? 0 : -2, { speed: 1.6 }); void house; dance([king], 0.34); dance(band, 0.16); await arrive(10.4, '走進大衛城'); bg(ark.go(14)); [king, ...band].forEach((person, index) => bg(walkTo(person, 10.6 - index * 1.1, person.p.z)));
  await tell(16, 16, { '從窗戶裡觀看': () => { callOut(lady, '米甲', 2.6); play('breath'); }, '踴躍跳舞': () => { petals(king.p.x, 40); play('harp'); }, '心裡就輕視他': () => { play('low'); } }, { endHold: 0.8 }); await close(0.9);
  const tent = await changeScene(() => { openGround({ ...SKY.gold, place: 'salem' }, { mood: 'light', town: -12 }); new Actor('tent:1', 14.6, -4, { scale: 1.5 }); const king = cast('大衛王', 11, { z: -1, garb: 'linen', face: 'down' }), altar = new Actor('altar:earth', 17.4, -2.6, { scale: 0.76 }); fire(17.4, -2.5, 1.9, 0.7, 1); const folk = [['mother', 5.4, 0.1, 'rose'], ['father', 7.4, 0.6, 'ochre'], ['maid', 9.4, -0.1, 'teal'], ['youth', 11.6, 0.7, 'moss']].map(row => people([row])[0]); folk.forEach(person => { person.p.edge = null; }); new Actor('barleycake', 9.8, -1.7, { scale: 0.6 }); return { king, altar, folk }; }, { dark: 0.1 }); let told = false; enter(3, 1.9, -5.6, 24, 3.7, 1.4); bg(tell(17, 19, { '所搭的帳幕裡': 'chime', '獻燔祭和平安祭': 'crackle', '給民祝福': () => { tent.king.named(2.2); const light = heaven(11, { rest: 0.4 }); light.pulse(1.8); }, '一個餅': 'chime', '各回各家': 'step' }, { endHold: 0.8 }).then(() => { told = true; }));
  await reachEach(tent.folk.map(person => person.a), '把餅分給百姓', (actor, index) => { const person = tent.folk[index]; person.face('up'); holding(person, index % 2 ? 'raisincakes' : 'bread', { dx: 0.4, dy: 0.2, scale: 0.6 }); play('chime'); sparkle(person, '#ffe2a0', 16); later(1, () => person.face('down')); }, 1.4); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); await wait(0.8); await close();
}

async function beforeTheLord() {
  cedarHall({ mood: 'hold' }); const king = cast('大衛王', 1, { z: -1, garb: 'linen', speed: 2 }), lady = cast('米甲', 13.6, { z: -1.2, flip: true }), maids = people([['maid', 15, -1.7, 'rose'], ['maid', 16.2, -1.5, 'teal']]); await arrive(10.4, '走進大衛的家'); bg(walkTo(king, 9.8, -1));
  await tell(20, 23, { '給眷屬祝福': () => { king.named(2.2); play('harp'); }, '有好大的榮耀': () => { lady.named(2.4); lady.face('side', true); play('drum'); }, '是在耶和華面前': () => { king.light = heaven(9.8, { rest: 0.5 }); king.light.pulse(1.9); play('chime'); }, '更加卑微': () => { king.face('pray'); play('harp'); }, '沒有生養兒女': () => { lady.face('glum'); maids.forEach(person => person.face('glum')); setMood('still'); play('flute'); } }, { endHold: 3.4 }); await close(1.6);
}

export const SCENES = [theNewCart, atTheThreshingFloor, sixSteps, atTheWindow, beforeTheLord];
