// 撒母耳記下第八章：大衛無論往哪裡去，耶和華都使他得勝
import { Actor, P2, S, bg, enter, fly, glint, look, people, play, setMood, title, until, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, tell } from './narrate.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { reachEach } from './deeds.js';
import { mapOfCanaan } from './landmap.js';
import { arkTent, cedarPorch, davidsGate } from './citadel.js';

const PLACES = { 耶路撒冷: [35.23, 31.78], 迦特: [34.85, 31.7], 摩押: [35.75, 31.35], 瑣巴: [36.1, 33.75], 大馬士革: [36.3, 33.51], 哈馬: [36.75, 35.13], 以東: [35.45, 30.4] };
async function onEverySide() {
  const map = await changeScene(() => mapOfCanaan([[35.23, 31.78]], { names: PLACES, reach: P2() ? 13 : 20, sky: { ...SKY.gold }, mood: 'hold', lift: 1 }), { dark: 0.1 }); bg(title(S.part)); const dust = (label, colour = '#ffd070') => { map.shine([[35.23, 31.78], PLACES[label]], colour); play('horn'); };
  await tell(1, 4, { '攻打非利士人': () => dust('迦特'), '又攻打摩押人': () => dust('摩押'), '摩押人就歸服': 'low', '瑣巴王利合的兒子': () => { bg(map.lookAt(35.9, 33, 2.4)); dust('瑣巴'); }, '砍斷蹄筋': () => { play('rumble'); } }, { endHold: 0.4 });
  await tell(5, 6, { '大馬士革的亞蘭人來幫助': () => dust('大馬士革', '#c8a0ff'), '設立防營': () => { map.shine([PLACES.大馬士革], '#ffd070'); play('drum'); }, '都使他得勝': () => { play('light'); bg(map.lookAt(35.5, 32.4, 2)); bg(map.zoom(P2() ? 18 : 26, 2)); map.shine(Object.values(PLACES), '#fff0b8'); } }, { endHold: 2.2 }); await close();
}

async function vesselsForTheLord() {
  davidsGate({ ...SKY.gold }, { centre: 15 }); setMood('city'); const king = cast('大衛王', 13, { z: -1.2, flip: true }), guards = people([['soldier', 14.4, -1.7, 'ash'], ['soldier', 15.6, -1.4, 'ash']]), prince = cast('約蘭', 1, { z: -0.9, speed: 2 }), train = people([['stranger', -0.4, -1.4, 'plum'], ['man', -1.6, -1, 'teal'], ['servant', -2.8, -1.5, 'clay']], { sp: 2 }), gifts = [holding(train[0], 'silverbowl', { dx: 0.5, dy: 0.3, scale: 0.5 }), holding(train[1], 'goldvessel', { dx: 0.5, dy: 0.3, scale: 0.5 }), holding(train[2], 'bronzeurn', { dx: 0.5, dy: 0.2, scale: 0.5 })]; void gifts; [[10.4, -3], [11.8, -3.1]].forEach(([x, z]) => new Actor('goldshield', x, z, { scale: 0.7 })); guards.forEach(person => person.face('side', true)); await arrive(10.4, '走到大衛的城'); [prince, ...train].forEach((person, index) => bg(walkTo(person, 9.8 - index * 1.2, person.p.z)));
  await tell(7, 10, { '金盾牌': () => { play('clang'); glint(10.4, 1.6, -2.8, '#ffe890', 20); glint(11.8, 1.6, -2.8, '#ffe890', 20); }, '取了許多的銅': 'clang', '哈馬王陀以': 'breath', '打發他兒子約蘭': () => { prince.named(2.4); play('step'); }, '為他祝福': () => { prince.face('bow'); play('chime'); }, '金銀銅的器皿': () => { train.forEach(person => sparkle(person, '#ffe890', 14, 1)); play('chime'); } }, { endHold: 0.8 }); await close(0.9);
  // 都分別為聖獻給耶和華：把器皿搬到約櫃的帳幕前
  const holy = await changeScene(() => { arkTent({ ark: 15, mood: 'light', light: 1 }); const king = cast('大衛王', 12.4, { z: -1.6, face: 'down' }); const vessels = [['goldshield', 5.4, -0.2], ['silverbowl', 7.2, 0.4], ['bronzeurn', 9, -0.2], ['goldvessel', 10.6, 0.5]].map(([name, x, z]) => new Actor(name, x, z, { scale: 0.7, edge: '#ffe2a0' })); return { king, vessels }; }, { dark: 0.1 }); let told = false; enter(3, 1.9, -5.6, 24, 3.7, 1.4); bg(tell(11, 14, { '都分別為聖': () => { holy.king.named(2.2); holy.king.face('pray'); play('harp'); }, '鹽谷': 'drum', '以東全地設立防營': 'horn', '都使他得勝': 'light' }, { endHold: 0.8 }).then(() => { told = true; }));
  const shelf = [13.4, 14.4, 16, 17]; await reachEach(holy.vessels, '把器皿獻給耶和華', (vessel, index) => { play('chime'); glint(vessel.p.x, 1.4, vessel.p.z, '#ffe890', 12); bg(fly(vessel, () => [shelf[index], 0.8, -1.9 - index % 2 * 0.2], 0.9, 2).then(() => { play('light'); glint(shelf[index], 1.4, -1.8, '#ffffff', 14); })); }, 1.3); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); await wait(1); await close();
}

async function justiceForAll() {
  cedarPorch(SKY.morning, { mood: 'land', throne: 12.4 }); const king = cast('大衛王', 12.4, { z: -1.3, face: 'sit' }), court = [['約押', 14.2, -1.7], ['書記', 15.2, -1.3], ['比拿雅', 16.4, -1.7]].map(([name, x, z]) => cast(name, x, { z, flip: true })), priests = [cast('撒督', 7, { z: -1.9 }), cast('祭司', 5.8, { z: -1.6 })], folk = people([['widow', 9, -0.7, 'ash'], ['elder', 8, -0.4, 'clay']]), rich = people([['stranger', 10.6, -0.7, 'plum']])[0]; rich.face('side', true); await arrive(10.4, '走進大衛審案的地方');
  await tell(15, 15, { '作以色列眾人的王': () => { king.named(2.2); play('horn'); }, '秉公行義': () => { king.face('down'); folk.forEach(person => person.face('up')); const light = heaven(9, { rest: 0.4 }); light.pulse(1.9); rich.face('glum'); play('harp'); } });
  await tell(16, 18, { '約押作元帥': () => { court[0].named(2.4); play('chime'); }, '約沙法作史官': 'chime', '亞希突的兒子撒督': () => { priests[0].named(2.4); play('chime'); }, '西萊雅作書記': () => { court[1].named(2.4); play('chime'); }, '比拿雅統轄': () => { court[2].named(2.4); play('drum'); } }, { endHold: 2.6 }); await close(1.6);
}

export const SCENES = [onEverySide, vesselsForTheLord, justiceForAll];
