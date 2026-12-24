// 撒母耳記下第二章：大衛在希伯崙作猶大家的王，基遍池旁的比武
import { Actor, Beast, P2, S, bg, dustUp, fade, later, look, onUpdate, people, play, setMood, tally, title, tweenEnv } from './kit.js';
import { sky } from './stagecraft.js';
import { israelites, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { cast, heaven, recast } from './actors.js';
import { standAt, village } from './town.js';
import { mapOfCanaan } from './landmap.js';
import { anoint, cheer, openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { army, blowHorn, clash, mounted, quake, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function toHebron() {
  openGround({ ...SKY.dawn, place: 'negev' }, { mood: 'hold', trees: [[-7, -5.6, 'olive'], [22, -5.8, 'olive']] }); const chief = cast('大衛', 10.4, { garb: 'ochre', z: -1, face: 'pray' }); await arrive(10.4, '走到大衛身邊');
  await tell(1, 1, { '大衛問耶和華說': () => { chief.named(2.2); play('breath'); }, '「可以。」': () => { chief.light = heaven(10.4, { rest: 0.5 }); chief.light.pulse(1.8); }, '上希伯崙去': () => { chief.light.pulse(2.2); chief.face('side'); play('horn'); } }, { endHold: 0.8 }); await close(0.9);
  const road = await changeScene(() => { village({ ...SKY.morning, place: 'hebron' }, { start: 5, houses: 6, well: 18 }); setMood('land'); const chief = cast('大衛', 1, { garb: 'ochre', z: -0.9, speed: 1.8 }), wives = [mounted('ahinoam', 'plum', -0.6, -1.3, { sp: 1.8 }), mounted('abigail', 'lilac', -2.6, -0.9, { sp: 1.8 })], folk = israelites(P2() ? 4 : 8, -11, { spacing: 1, z: -1.3, speed: 1.8 }); return { chief, wives, folk }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(road.chief, 12)); road.wives.forEach((mount, index) => bg(mount.go(10.4 - index * 2))); road.folk.forEach((person, index) => bg(walkTo(person, 6.6 - index * 0.95, person.p.z)));
  await tell(2, 4, { '他的兩個妻': 'step', '各人的眷屬': 'step', '膏大衛作猶大家的王': () => { const elders = people([['elder', 13.4, -1.4, 'wool'], ['judge', 14.4, -1, 'ash'], ['elder', 15.4, -1.5, 'clay']], { sp: 2 }); elders.forEach(person => person.face('side', true)); later(0.4, () => { road.chief.face('bow'); anoint(elders[0], road.chief, { seconds: 3 }); }); later(3.8, () => { recast(road.chief, '大衛王'); road.chief.face('down'); road.chief.named(2.6); play('horn'); }); }, '基列‧雅比人': 'chime' });
  await tell(5, 7, { '就差人去': () => { const envoy = people([['messenger', 11.4, -0.4, 'ash']], { sp: 4 })[0]; bg(walkTo(envoy, 28, -0.4)); play('step'); }, '賜福與你們': () => { const light = heaven(12, { rest: 0.4 }); light.pulse(1.7); play('harp'); }, '剛強奮勇': () => { cheer(road.folk, 10); } }, { endHold: 2.2 }); await close();
}

async function twoKings() {
  const map = await changeScene(() => mapOfCanaan([[35.1, 31.53]], { names: { 希伯崙: [35.1, 31.53], 瑪哈念: [35.68, 32.2], 耶斯列: [35.33, 32.56], 基遍: [35.18, 31.85] }, reach: P2() ? 8 : 13, sky: { ...SKY.dusk }, mood: 'hold', lift: 1.8 }), { dark: 0.1 }); bg(title(S.part));
  await tell(8, 9, { '伊施波設帶過河': () => { map.shine([[35.55, 32.05], [35.68, 32.2]], '#c8a0ff'); play('splash'); }, '立他作王': () => { play('horn'); map.shine([[35.8, 32.4], [35.33, 32.56], [35.2, 32.1], [35.25, 31.88], [35.4, 32.7]], '#c8a0ff'); } }, { endHold: 0.8 }); await close(0.9);
  const halls = await changeScene(() => { stoneHall({ hemiI: 0.8, keyI: 0.8 }, { x1: 28, pillars: [10.4], lamp: 10.4, mood: 'hold' }); new Actor('throne', P2() ? 7.4 : 6.8, -3, { scale: 0.9 }); new Actor('throne', P2() ? 13.4 : 14, -3, { scale: 0.9 }); return { young: cast('伊施波設', P2() ? 7.4 : 6.8, { z: -2.3, face: 'down' }), general: cast('押尼珥', P2() ? 8.6 : 8.4, { z: -1.6, face: 'side', flip: true }), chief: cast('大衛王', P2() ? 13.4 : 14, { z: -2.3, face: 'down' }), men: people([['soldier', P2() ? 12.2 : 12.4, -1.7, 'ash'], ['soldier', P2() ? 14.6 : 15.6, -1.7, 'moss']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 11, { '伊施波設登基': () => { halls.young.named(2.4); halls.general.named(2.4); play('drum'); }, '歸從大衛': () => { halls.chief.named(2.6); halls.men.forEach(person => person.face('bow')); play('harp'); }, '七年零六個月': () => { bg(tally('共', 0, 7, '年零六個月', 1.6)); play('chime'); } }, { endHold: 2.2 }); await close();
}

const poolOf = (sky = {}) => riverside({ ...SKY.noon, place: 'shephelah', ...sky }, { mood: 'hold', wide: 9.5, near: 1.9, reeds: 10 });
async function poolOfGibeon() {
  poolOf(); const north = army('israel', troopSize(4, 7), P2() ? 5.8 : 2.4, { spacing: 1, z: -0.9, weapon: null }), south = army('israel', troopSize(4, 7), P2() ? 11.4 : 12.4, { spacing: 1, z: -0.9, faceLeft: true, weapon: null }), abner = cast('押尼珥', 8.6, { z: -0.7 }), joab = cast('約押', 10.6, { z: -0.7, flip: true }); [...north, ...south].forEach(person => person.face('sit')); await arrive(10.4, '走到基遍池旁', { pitch: 15, up: [4, 3.2], lane: 1.2 });
  await tell(12, 14, { '往基遍去': 'step', '在基遍池旁': () => { play('splash'); abner.named(2.4); joab.named(2.4); }, '戲耍吧': () => { abner.face('side'); play('breath'); }, '「可以。」': () => { joab.face('side', true); play('drum'); } });
  await tell(15, 17, { '十二名': () => { [...north, ...south].forEach((person, index) => { if (index % 2 === 0) person.face('side', person.p.x > 10); }); play('drum'); }, '彼此揪頭': () => { bg(fade(0.85, 1)); clash(10, { width: 8, power: 0.14 }); later(3, () => { [...north, ...south].forEach((person, index) => { if (index % 2 === 0) person.a.mesh.visible = false; }); [[7.6, -0.8], [8.8, -0.4], [11.4, -0.8], [12.6, -0.4]].forEach(([x, z]) => new Actor('swordblade', x, z, { scale: 0.5 })); bg(fade(0, 1.6)); }); }, '希利甲‧哈素林': 'low', '那日的戰事凶猛': () => { quake(0.2, 1.6); play('rumble'); } }, { endHold: 2 }); await close();
}

async function swiftAsAGazelle() {
  openGround({ ...SKY.gold, place: 'shephelah' }, { mood: 'hold', width: 160, path: 0.5, trees: [[-7, -5.6, 'olive'], [9, -5.8, 'olive'], [25, -5.6, 'olive'], [42, -5.8, 'olive'], [58, -5.6, 'olive']] }); const abner = cast('押尼珥', 12, { z: -1, speed: 3 }), swift = cast('亞撒黑', 5, { z: -0.7, speed: 3.6 }); abner.lead(28, -1, 9); swift.lead(23, -0.7, 5); const deer = new Beast('deer', 8, -3.6, { sp: 4 }); bg(deer.go(40, -3.6)); await setOut(-1.6);
  await walkAndListen([[8, '跟著亞撒黑跑', 18, 20, { '洗魯雅的三個兒子': 'drum', '快如野鹿': () => { swift.named(3); play('wind'); dustUp(swift.p.x, 2, 12); }, '你是亞撒黑嗎': () => { abner.named(2.4); abner.face('side', true); play('breath'); } }], [21, '再追上去', 21, 22, { '轉向左轉向右': 'drum', '不肯轉開': () => { swift.lead(29, -0.7, 5); abner.lead(34, -1, 8); }, '我何必殺你': () => { abner.face('side', true); play('low'); } }]]);
  const centre = 29; bg(tweenEnv({ ...SKY.dusk }, 4)); look(centre - 1, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(23, 23, { '槍鐏刺入': () => { bg(fade(0.9, 0.7)); play('thud'); later(1.6, () => { abner.a.mesh.visible = false; swift.a.mesh.visible = false; new Actor('spear', centre + 0.6, -0.8, { scale: 0.9 }); people([['soldier', centre - 2, -1.4, 'ash'], ['soldier', centre + 2.4, -1.5, 'moss'], ['youth', centre + 3.4, -1, 'clay']]).forEach(person => person.face('glum')); bg(fade(0, 1.6)); }); }, '就都站住': () => { play('flute'); setMood('still'); } }, { endHold: 2.8 }); await close();
}

async function theHornStopsTheChase() {
  openGround({ ...SKY.dusk, place: 'ridge' }, { mood: 'grief', trees: [[-8, -5.6, 'olive']], grass: 320 }); const TOP = 3.1; new Actor('hillrock', 14, -2.8, { scale: 1 }); const abner = cast('押尼珥', 13.6, { z: -2.6, flip: true }), band = people([['soldier', 12.2, -2.7, 'plum'], ['soldier', 14.9, -2.7, 'plum']]); [abner, ...band].forEach(person => { standAt(person, 0.75 + TOP - Math.abs(person.p.x - 13.8) * 0.4); }); band.forEach(person => person.face('side', true)); const joab = cast('約押', 7.4, { z: -0.9 }), brother = cast('亞比篩', 6.2, { z: -1.2 }), men = army('israel', troopSize(2, 5), P2() ? 4.6 : 1.4, { spacing: 1, z: -1.4 }); await arrive(10.4, '走到山頂下面');
  await tell(24, 26, { '日落的時候': 'low', '站在一個山頂上': () => abner.named(2.4), '豈可永遠殺人': () => { play('horn'); const light = heaven(13.6, { rest: 0.4 }); light.pulse(1.6); }, '必有苦楚': 'low', '不追趕弟兄呢': () => { men.forEach(person => person.face('glum')); play('heart'); } });
  await tell(27, 28, { '永生的': () => { joab.named(2.2); play('breath'); }, '約押吹角': () => { blowHorn(joab); }, '不再打仗': () => { men.forEach(person => person.weapon?.drop()); play('chime'); bg(tweenEnv({ ...SKY.night }, 4)); } }, { endHold: 1.4 }); void brother; await close(1);
  const dawn2 = await changeScene(() => { openGround({ ...SKY.night, place: 'hebron' }, { mood: 'grief', path: 0.7, town: 18 }); const bearers = people([['soldier', 4, -0.9, 'ash'], ['soldier', 6, -0.9, 'moss'], ['soldier', 4, -1.6, 'clay'], ['soldier', 6, -1.6, 'ash']], { sp: 1.3 }), bier = new Actor('bier', 5, -1.2, { scale: 0.7, sink: 0, shadow: false }); onUpdate(() => bier.p.set((bearers[0].p.x + bearers[1].p.x) / 2, 1.5, -1.2)); const joab = cast('約押', 2, { z: -0.9, speed: 1.3 }), men = army('israel', troopSize(2, 5), P2() ? 0 : -4, { spacing: 1, z: -1.5, speed: 1.3, weapon: null }); return { bearers, joab, men }; }, { dark: 0.1 }); standBy(10.4);
  await tell(29, 32, { '過約旦河': 'splash', '缺少了十九個人': () => { bg(tally('缺少', 0, 19, '個人和亞撒黑', 1.4)); play('low'); }, '三百六十名': 'low', '送到伯利恆': () => { [...dawn2.bearers, dawn2.joab, ...dawn2.men].forEach(person => bg(walkTo(person, person.p.x + 8, person.p.z))); weep(dawn2.joab, 9); play('flute'); }, '走了一夜': () => { bg(tweenEnv({ ...SKY.dawn }, 5)); play('step'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [toHebron, twoKings, poolOfGibeon, swiftAsAGazelle, theHornStopsTheChase];
