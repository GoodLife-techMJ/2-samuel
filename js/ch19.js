// 撒母耳記下第十九章：王回來了
import { Actor, G, P2, bg, later, onUpdate, people, play, setMood, tally, tween, tweenEnv } from './kit.js';
import { sky } from './stagecraft.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { standAt } from './town.js';
import { dot, lights } from './handy.js';
import { crowdOf, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { davidsGate, gateTower, riverside } from './citadel.js';
import { army, quake, troopSize } from './battle.js';

async function comeOutToThem() {
  const tower = gateTower({ ...SKY.dusk }, { centre: 11, mood: 'grief' }), king = cast('大衛王', 11.4, { z: -3.2, face: 'glum' }), men = army('israel', troopSize(4, 7), P2() ? 1 : -4, { spacing: 1.1, z: -1.2, speed: 1.2 }), joab = cast('約押', 1, { z: -0.8, speed: 3 }); standAt(king, tower.roof); weep(king, 14); men.forEach(person => { person.weapon?.drop(); }); await arrive(10.4, '走到瑪哈念的城門', { up: [3.9, 3.2] }); men.forEach((person, index) => later(index * 0.3, () => { person.face('glum'); bg(walkTo(person, 10.6, -2.8).then(() => { person.a.mesh.visible = false; })); }));
  await tell(1, 4, { '哭泣悲哀': 'flute', '歡樂卻變成悲哀': 'low', '暗暗地進城': 'step', '我兒押沙龍啊': () => { weep(king, 10); king.named(2.6); play('heart'); } });
  await tell(5, 7, { '約押進去見王': () => { joab.named(2.4); bg(walkTo(joab, 9.6, -1)); play('step'); }, '你卻愛那恨你的人': () => { joab.face('up'); play('drum'); }, '安慰你僕人的心': () => { play('heart'); }, '無一人與你同在一處': 'low' }, { endHold: 0.8 }); await close(0.9);
  const gate = await changeScene(() => { gateTower({ ...SKY.dawn }, { centre: 11, mood: 'hold' }); const king = cast('大衛王', 11, { z: -2, face: 'sit' }), folk = crowdOf(P2() ? 5 : 9, P2() ? 2 : -2, { spacing: 1.05, z: -1, speed: 2 }); return { king, folk }; }, { dark: 0.1 }); standBy(10.4); gate.folk.forEach((person, index) => bg(walkTo(person, (P2() ? 6.6 : 5.4) + index * 1.05 + (index > (P2() ? 2 : 4) ? 1.6 : 0), person.p.z)));
  await tell(8, 8, { '坐在城門口': () => { gate.king.named(2.4); play('chime'); }, '都到王面前': () => { gate.folk.forEach(person => person.face('up')); play('harp'); const light = heaven(11, { rest: 0.4 }); light.pulse(1.7); } }, { endHold: 2.4 }); await close();
}

async function boneAndFleshAgain() {
  openGround({ ...SKY.noon, place: 'goodland' }, { mood: 'city', town: 20 }); const left = crowdOf(P2() ? 3 : 5, P2() ? 6 : 3.6, { spacing: 1.1, z: -1.3 }), right = crowdOf(P2() ? 3 : 5, P2() ? 11.6 : 12, { spacing: 1.1, z: -1.3 }); right.forEach(person => person.face('side', true)); await arrive(10.4, '走進議論紛紛的人中間');
  await tell(9, 10, { '紛紛議論': () => { [...left, ...right].forEach((person, index) => person.face('side', index % 2 === 0)); play('drum'); }, '他已經陣亡': 'low', '請王回來呢': () => { play('breath'); } }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { davidsGate({ ...SKY.gold }, { centre: 15 }); setMood('hold'); const priests = [cast('撒督', 8.4, { z: -1 }), cast('亞比亞他', 9.6, { z: -1.3 })], elders = people([['elder', 12, -1, 'wool'], ['judge', 13, -1.3, 'ash'], ['elder', 14, -0.9, 'clay'], ['judge', 15, -1.3, 'moss']]), general = cast('亞瑪撒', 16.4, { z: -0.9, flip: true }); elders.forEach(person => person.face('side', true)); return { priests, elders, general }; }, { dark: 0.1 }); standBy(10.4);
  await tell(11, 13, { '撒督和亞比亞他': () => { hall.priests.forEach(person => person.named(2.4)); play('chime'); }, '是我的骨肉': 'heart', '常作元帥': () => { hall.general.named(2.6); play('drum'); } });
  await tell(14, 15, { '如同一人的心': () => { const hearts = lights(40), all = [...hall.elders, hall.general]; all.forEach((person, index) => { person.face('up'); for (let k = 0; k < 6; k++) { const t = k / 5; dot(hearts, person.p.x + (12.6 - person.p.x) * t, 2.6 + (4.6 - 2.6) * t, -0.8, { colour: '#ffb0a0', size: 0.24, delay: index * 0.16 + k * 0.12 }); } }); dot(hearts, 12.6, 4.8, -0.8, { colour: '#ffe0c0', size: 0.7, delay: 1.4 }); play('light'); play('heart'); }, '王就回來': 'horn' }, { endHold: 2.2 }); await close();
}

// 約旦河的渡口：渡船在對岸和這一岸之間
const ford = (sky, options = {}) => riverside({ ...sky }, { mood: 'rest', wide: 10, near: 1.7, reeds: 12, ...options });
async function theFerry() {
  ford(SKY.morning); const boat = new Actor('ferry', 14, -9.6, { scale: 0.86, sink: 0, y: 0 }), king = cast('大衛王', 14, { z: -9.6, face: 'down' }), aboard = { on: true, bob: 0 }; onUpdate(() => { boat.p.y = 0.05 + Math.sin(G.time * 1.6) * 0.05; if (aboard.on) { king.p.set(boat.p.x, boat.p.y + 1, boat.p.z - 0.05); } }); const folk = crowdOf(P2() ? 3 : 6, P2() ? 6 : 3.4, { spacing: 1, z: -0.9 }), angry = cast('示每', 9.6, { z: -0.7 }), general = cast('亞比篩', 15.2, { z: -0.8, flip: true }); folk.forEach(person => person.face('up')); await arrive(10.4, '走到約旦河的渡口', { pitch: 16, up: [4.2, 3.4], lane: 1.2 });
  await tell(16, 18, { '示每急忙': () => { angry.named(2.6); play('step'); }, '有擺渡船過去': () => { play('creak'); play('wstep'); bg(tween(7, t => { boat.p.x = 14 - 2 * t; boat.p.z = -9.6 + 7 * t; }).then(() => { aboard.on = false; bg(walkTo(king, 12, -0.9)); play('splash'); })); }, '俯伏在王面前': () => { angry.face('bow'); play('low'); } });
  await tell(19, 20, { '不要記念': () => { king.face('side', true); weep(angry, 6); play('heart'); }, '自己有罪': 'low' });
  await tell(21, 23, { '不應當治死他嗎': () => { general.named(2.4); play('drum'); }, '豈可治死人呢': () => { king.named(2.2); play('breath'); }, '你必不死': () => { angry.face('side'); const light = heaven(10.6, { rest: 0.5 }); light.pulse(2); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function whyDidYouNotGo() {
  ford(SKY.noon, { place: 'jordan' }); const king = cast('大衛王', 12, { z: -0.9, flip: true }), lame = cast('米非波設', 4, { z: -0.8, speed: 0.9, garb: 'dim' }), stick = holding(lame, 'crutch', { dx: 0.36, dy: -0.06, scale: 0.62 }); await arrive(10.4, '走到米非波設身邊', { pitch: 16, up: [4.2, 3.4], lane: 1.2 }); bg(walkTo(lame, 9.8, -0.8));
  await tell(24, 25, { '沒有修腳': () => { lame.named(2.8); play('step'); }, '也沒有洗衣服': 'low', '沒有與我同去呢': () => { king.named(2.2); play('breath'); } });
  await tell(26, 28, { '僕人是瘸腿的': () => { stick.drop?.(); lame.face('bow'); play('low'); }, '欺哄了我': 'drum', '你看怎樣好': 'breath', '在王的席上': () => { glimpse('longtable', 10.6, pictureHeight() + 0.2, { size: 2.6, seconds: 4 }); play('chime'); } });
  await tell(29, 30, { '均分地土': () => { king.face('glum'); play('low'); }, '都取了也可以': () => { lame.face('up'); const light = heaven(10.2, { rest: 0.4 }); light.pulse(1.8); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function eightyYearsOld() {
  ford(SKY.dusk, { mood: 'rest', place: 'gilead' }); const king = cast('大衛王', 12, { z: -0.9, flip: true, speed: 1.4 }), old = cast('巴西萊', 9.6, { z: -0.9, speed: 0.9 }), young = cast('金罕', 8.2, { z: -1.2, speed: 1.6 }); holding(old, 'staff', { dx: 0.44, dy: 0, scale: 0.62 }); await arrive(10.4, '走到巴西萊身邊', { pitch: 16, up: [4.2, 3.4], lane: 1.2 });
  await tell(31, 33, { '巴西萊從羅基琳下來': () => { old.named(2.8); play('chime'); }, '已經八十歲了': 'breath', '養你的老': () => { king.named(2.2); play('heart'); } });
  await tell(34, 37, { '還能有多少': 'low', '男女歌唱的聲音': () => { const song = harpNotes(old); later(5, () => { song.k = 0; }); play('flute'); }, '死在我本城': () => { old.face('glum'); play('harp'); }, '金罕': () => { young.named(2.6); play('chime'); } });
  await tell(38, 39, { '都必為你成就': 'breath', '王與巴西萊親嘴': () => { bg(walkTo(king, 10.6, -0.9, true)); play('heart'); }, '為他祝福': () => { const light = heaven(10, { rest: 0.5 }); light.pulse(2); play('light'); }, '回本地去了': () => { bg(walkTo(old, -6, -0.9, true)); bg(walkTo(young, 11.6, -1.2)); play('flute'); bg(tweenEnv({ ...SKY.ember }, 6)); } }, { endHold: 3.4 }); await close();
}

async function tenShares() {
  openGround({ ...SKY.dust, place: 'jordanbank' }, { mood: 'hold', trees: [[-6, -5.2, 'palm'], [4, -5.6, 'palm'], [22, -5.4, 'palm']] }); const king = cast('大衛王', 10.4, { z: -1.9, face: 'down' }), young = cast('金罕', 11.6, { z: -2.2, face: 'down' }), judah = crowdOf(P2() ? 3 : 6, P2() ? 5.6 : 2.4, { spacing: 1.05, z: -1, kinds: [['man', 'clay'], ['elder', 'ochre'], ['soldier', 'clay'], ['father', 'ochre']] }), israel = crowdOf(P2() ? 3 : 6, P2() ? 12.4 : 12.6, { spacing: 1.05, z: -1, kinds: [['man', 'teal'], ['elder', 'sky'], ['soldier', 'teal'], ['father', 'azure']] }); void young; israel.forEach(person => person.face('side', true)); judah.forEach(person => person.face('side')); await arrive(10.4, '走到吉甲');
  await tell(40, 43, { '到了吉甲': () => { king.named(2.2); play('horn'); }, '暗暗送王': () => { israel.forEach(person => person.face('side', true)); play('drum'); }, '王與我們是親屬': () => { judah.forEach(person => person.face('side')); play('drum'); }, '十分的情分': () => { bg(tally('', 0, 10, '分的情分', 1.2)); play('low'); }, '更硬': () => { tremble([...judah, ...israel], 0.06); quake(0.1, 1.4); play('rumble'); king.face('glum'); bg(tweenEnv({ ...SKY.storm }, 3)); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [comeOutToThem, boneAndFleshAgain, theFerry, whyDidYouNotGo, eightyYearsOld, tenShares];
