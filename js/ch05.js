// 撒母耳記下第五章：大衛作以色列眾人的王，攻取錫安的保障
import { Actor, P, P2, R, bg, dustUp, enter, fly, glint, later, look, people, play, setMood, splash, tally, tween, tweenEnv, until, wait } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { standAt } from './town.js';
import { reachEach } from './deeds.js';
import { anoint, cheer, crowdOf, openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { cedarHall, davidsGate } from './citadel.js';
import { advance, army, farLights, lightAt, quake, retreat, torchFor, troopSize } from './battle.js';

async function boneAndFlesh() {
  openGround({ ...SKY.dawn, place: 'hebron' }, { mood: 'light', town: -10 }); const king = cast('大衛王', 10.4, { z: -1.2, face: 'down' }), tribes = crowdOf(P2() ? 6 : 12, P2() ? 5.8 : 3, { spacing: P2() ? 1.7 : 1.3, z: -2.4, spread: 1 }), elder = people([['elder', 8.8, -1, 'wool']], { sp: 2 })[0]; tribes.forEach(person => person.face('down')); await arrive(10.4, '走進以色列眾支派中間');
  await tell(1, 3, { '你的骨肉': () => { elder.face('side'); play('heart'); }, '率領以色列人出入': 'drum', '你必牧養我的民': () => { const light = king.light = heaven(10.4, { rest: 0.5 }); light.pulse(1.9); glimpse('beast:sheep', 10.4, pictureHeight(), { size: 1.6, seconds: 3 }); play('harp'); }, '與他們立約': () => { sparkle(king, '#ffe2a0', 30); play('light'); }, '就膏大衛': () => { king.face('bow'); anoint(elder, king, { seconds: 3 }); later(3.6, () => { king.face('down'); king.named(2.6); cheer(tribes, 10.4, { flowers: 60 }); }); } }, { endHold: 1.4 });
  await tell(4, 5, { '三十歲': () => { bg(tally('在位', 0, 40, '年', 1.8)); play('horn'); }, '七年零六個月': 'chime', '三十三年': 'harp' }, { endHold: 2.4 }); await close();
}

async function throughTheShaft() {
  davidsGate({ ...SKY.noon }, { centre: 12 }); setMood('hold'); const king = cast('大衛王', 8.6, { z: -0.9 }), joab = cast('約押', 7.2, { z: -1.3 }), men = army('israel', troopSize(3, 6), P2() ? 4.6 : 1.4, { spacing: 1, z: -1.4 }), watchers = people([['stranger', 13, -5.7, 'lilac'], ['enemy', 14.4, -5.7, 'plum'], ['stranger', 10, -5.7, 'teal']]); watchers.forEach(person => { standAt(person, 3.1); person.face('side', true); }); await arrive(10.4, '走到耶路撒冷城下', { up: [4, 3.4] });
  await tell(6, 7, { '要攻打': 'drum', '瞎子、瘸子': () => { play('low'); tremble(watchers, 0.05); }, '決不能進去': 'breath', '攻取錫安的保障': () => { king.named(2.2); play('horn'); men.forEach(person => person.face('side')); } }, { endHold: 0.8 }); await close(0.9);
  // 水溝：從黑暗的水道往上走，走到城裡的光
  const shaft = await changeScene(() => { insideTheCave({ mouth: 22, mood: 'hold', light: 0.9, x1: 36 }); const joab = cast('約押', 7, { z: -1, speed: 1.6 }), men = people([['soldier', 5.6, -1.4, 'ash'], ['youth', 4.4, -0.8, 'moss']], { sp: 1.6 }); torchFor(joab); for (let i = 0; i < 9; i++) later(i * 0.6, () => splash(4 + i * 1.6, -0.2, 8, 1)); joab.lead(18, -1, 7); men.forEach((person, index) => person.lead(16.6 - index * 1.2, person.p.z, 8 + index)); return { joab, men }; }, { dark: 0.1 }); enter(-1.6, 1.9, -5.6, 30, 3.7, 1.4); await walkAndListen([[8, '從水溝往上走', 8, 8, { '當上水溝': () => { shaft.joab.named(2.4); play('splash'); }, '從此有俗語': 'low' }], [16.4, '走到有光的地方', 9, 9, { '住在保障裡': () => { play('light'); }, '大衛城': () => { play('horn'); quake(0.1, 1); }, '周圍築牆': 'clang' }]]); await close(1);
  await changeScene(() => { davidsGate({ ...SKY.gold }, { centre: 11 }); setMood('light'); const king = cast('大衛王', 10.4, { z: -0.9, face: 'down' }), men = army('israel', troopSize(4, 8), P2() ? 5.8 : 3.6, { spacing: P2() ? 2 : 1.7, z: -2 }); men.forEach(person => person.face('down')); const light = heaven(10.4, { rest: 0.6 }); light.pulse(2); later(1, () => cheer(men, 10.4)); void king; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 10, { '日見強盛': 'horn', '與他同在': 'harp' }, { endHold: 2.4 }); await close();
}

async function cedarFromTyre() {
  davidsGate({ ...SKY.gold }, { centre: 13 }); setMood('city'); const king = cast('大衛王', 12, { z: -1.2, flip: true }), masons = people([['father', 14.4, -1.4, 'clay'], ['man', 15.4, -1, 'ash']]), logs = [[6, -0.2], [7.6, 0.4], [9.2, -0.3], [10.6, 0.4]].map(([x, z]) => new Actor('logs', x, z, { scale: 0.7, edge: '#ffe2a0' })); masons.forEach(person => person.face('dig')); const envoys = people([['stranger', 4.6, -1.5, 'teal'], ['man', 5.8, -1.8, 'sky']]); void envoys; await arrive(10.4, '走到大衛的城'); let told = false; bg(tell(11, 12, { '泰爾王希蘭': () => { glimpse('human:hiram:down:teal', 10.4, pictureHeight() + 0.2, { size: 2.2, seconds: 3.4 }); play('chime'); }, '建造宮殿': 'clang', '堅立他作以色列王': () => { king.named(2.2); const light = heaven(12, { rest: 0.4 }); light.pulse(1.7); } }, { endHold: 0.8 }).then(() => { told = true; }));
  const columns = [12.4, 14, 15.6, 17.2]; await reachEach(logs, '把香柏木運到工地', (log, index) => { play('thud'); glint(log.p.x, 1.2, log.p.z, '#ffe2a0', 10); bg(fly(log, () => [columns[index], 1.2, -3.2], 0.9, 2).then(() => { log.remove(); const post = new Actor('cedarpillar', columns[index], -3.4, { scale: 0.42, birth: 0.001 }); bg(post.birth(1)); play('clang'); dustUp(columns[index], 1.4, 12); })); }, 1.3); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); await wait(1); await close(0.9);
  const family = await changeScene(() => { cedarHall({ mood: 'light' }); const king = cast('大衛王', 12.4, { z: -2.3, face: 'down' }), kids = people(Array.from({ length: P2() ? 7 : 11 }, (_, index) => [['prince', 'princeb', 'boy'][index % 3], (P2() ? 6.6 : 5.6) + index * (P2() ? 0.8 : 0.84), -0.8 - (index % 2) * 0.5, ['teal', 'clay', 'moss', 'sun', 'sky'][index % 5], 0.6 + (index % 4) * 0.05])); kids.forEach(person => person.face('down')); return { king, kids }; }, { dark: 0.1 }); standBy(10.4);
  await tell(13, 16, { '又生兒女': () => { family.king.named(2.2); play('flute'); }, '所羅門': () => { sparkle(family.kids[3], '#ffe2a0', 30, 1.2); play('harp'); }, '以利法列': 'chime' }, { endHold: 2 }); await close();
}

async function likeWaterBreakingOut() {
  openGround({ ...SKY.dust, place: 'shephelah' }, { mood: 'hold' }); const foes = army('philistine', troopSize(5, 10), P2() ? 11 : 11.4, { faceLeft: true, spacing: 1, z: -1.6, rows: 3 }), king = cast('大衛王', 6.6, { z: -0.8, garb: 'armour' }), men = army('israel', troopSize(3, 6), P2() ? 4 : 0, { spacing: 1, z: -1.4 }), idols = [['carvedimage:wood', 13], ['carvedimage:wood', 15]].map(([name, x]) => new Actor(name, x, -0.4, { scale: 0.7 })); await arrive(10.4, '走到利乏音谷');
  await tell(17, 19, { '尋索大衛': 'drum', '利乏音谷': () => { play('horn'); }, '大衛求問耶和華': () => { king.named(2.2); king.face('pray'); play('breath'); }, '你可以上去': () => { const light = king.light = heaven(6.6, { rest: 0.5 }); light.pulse(2.1); king.face('side'); } });
  await tell(20, 21, { '在那裡擊殺': () => { bg(walkTo(king, 9)); advance(men, 8, { speed: 4 }); play('horn'); }, '沖破敵人': () => { play('bigsplash'); quake(0.24, 1.8); for (let i = 0; i < 12; i++) later(i * 0.1, () => splash(8 + i * 1.1, -1.2, 26, 2)); retreat(foes, 24); }, '巴力‧毘拉心': 'light', '將偶像撇在': () => { idols.forEach(idol => bg(tween(0.7, t => { idol.mesh.rotation.z = -t * 1.4; }))); play('thud'); } }, { endHold: 2.2 }); await close();
}

async function stepsInTheMulberries() {
  openGround({ ...SKY.night, place: 'shephelah' }, { mood: 'still', trees: [], grass: 420 }); const trees2 = [[4.6, -4.2], [8, -4.8], [11.4, -4.2], [14.8, -4.8], [18.4, -4.2], [0.8, -4.8]].map(([x, z], index) => new Actor('mulberry:' + (1 + index % 3), x, z, { scale: 0.86, sway: 0.03 })), king = cast('大衛王', 9.6, { z: -0.9, garb: 'armour' }), men = army('israel', troopSize(3, 6), P2() ? 6.6 : 3.4, { spacing: 1, z: -1.5 }), lights2 = farLights(80); for (let i = 0; i < 50; i++) lightAt(lights2, 14 + (i * 5.3 % 18), -10 - (i * 3.1 % 6), { size: 0.34, colour: '#ff9058', delay: i * 0.03 }); await arrive(10.4, '走到桑林對面');
  await tell(22, 23, { '又上來': 'low', '不要一直地上去': () => { king.named(2.2); king.light = heaven(9.6, { rest: 0.3 }); king.light.pulse(1.8); }, '從桑林對面': 'breath' }, { endHold: 0.8 });
  // 腳步聲從這一棵樹梢走到那一棵樹梢
  const steps = (gap = 0.55) => trees2.slice().sort((a, b) => a.p.x - b.p.x).forEach((tree, index) => later(index * gap, () => { play('step'); play('wind'); bg(tween(1, t => { tree.mesh.rotation.z = Math.sin(t * 18) * 0.05 * (1 - t); })); for (let i = 0; i < 10; i++) P().emit({ x: tree.p.x + (R() - 0.5) * 3, y: 4.6 + R() * 1.4, z: tree.p.z + 0.4, vx: 0.5, vy: -0.1, life: 2, size: 0.08, color: '#ffe8b0', bright: 1.7 }); }));
  await tell(24, 25, { '有腳步的聲音': () => { steps(); later(3.4, () => steps(0.4)); }, '在你前頭去攻打': () => { king.light.pulse(2.4); play('light'); }, '從迦巴直到基色': () => { king.sp = 4; [king, ...men].forEach(person => { person.sp = 4; bg(walkTo(person, person.p.x + 22, person.p.z)); }); play('horn'); quake(0.16, 1.6); bg(tweenEnv({ ...SKY.dawn }, 3)); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [boneAndFlesh, throughTheShaft, cedarFromTyre, likeWaterBreakingOut, stepsInTheMulberries];
