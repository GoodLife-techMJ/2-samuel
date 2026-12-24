// 撒母耳記下第十三章：他瑪。最重的那幾節，畫面只有黑著的走廊和關上的門
import { Actor, Beast, P, P2, R, S, bg, dustUp, enter, fade, glow, later, look, onUpdate, people, play, presence, setMood, tally, title, tween, tweenEnv, until, wait } from './kit.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast, holding } from './actors.js';
import { home, village } from './town.js';
import { approach } from './deeds.js';
import { dot, lieDown, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { cedarHall, cedarPorch, palaceRoof } from './citadel.js';
import { mounted } from './battle.js';
import { stoneHall } from './palace.js';

// 夜裡的走廊：一扇門，一盞燈
function corridor({ door = 'open', lamp = 1 } = {}) {
  stoneHall({ hemiI: 0.42, keyI: 0.36, hemi: '#9c94b8', key: '#b8b0d8' }, { x1: 28, pillars: [4.4, P2() ? 16.4 : 18.6], lamp: -20, mood: 'still' }); const leaf = new Actor('shutdoor:' + door, 12.6, -3.6, { scale: 1.05 }), flame = { k: lamp }, stool = new Actor('lampstool', 9.2, -3, { scale: 0.8 }); glow(9.2, 2.7, -1.8, () => flame.k, { c: '#ffb868', dist: 11, k: 17 }); flame.to = (value, seconds = 2) => { const from = flame.k; return bg(tween(seconds, t => { flame.k = from + (value - from) * t; })); }; return { leaf, flame, stool };
}

async function aCraftyFriend() {
  home({}, { centre: 10.6, family: false, table: false, lamps: [16] }); setMood('hold'); const son = cast('暗嫩', 10.6, { z: -1.2, face: 'glum' }), friend = cast('約拿達', 13, { z: -1, flip: true }), father = cast('大衛王', -4, { z: -0.7, speed: 2 }); await arrive(10.4, '走進暗嫩的屋子');
  await tell(1, 4, { '名叫他瑪': () => { glimpse('human:tamar2:down:coloured', 10.4, pictureHeight(), { size: 2.4, seconds: 4 }); play('harp'); }, '憂急成病': () => { son.named(2.4); play('low'); }, '極其狡猾': () => { friend.named(2.4); play('drum'); }, '一天比一天瘦弱': 'breath' });
  await tell(5, 6, { '躺在床上裝病': () => { friend.face('side', true); play('low'); }, '躺臥裝病': () => { new Actor('bed', 10.6, -1.4, { scale: 0.8 }); lieDown(son); son.p.z = -1.2; bg(walkTo(friend, 26, -1)); bg(walkTo(father, 7.6, -0.8)); play('step'); }, '為我做兩個餅': () => { father.face('side'); play('breath'); } }, { endHold: 2 }); await close();
}

async function theShutDoor() {
  const hall = corridor(), girl = cast('他瑪', -3, { z: -0.9, speed: 1.7 }), others = people([['servant', 14, -2, 'ash'], ['maid', 11.4, -2, 'clay'], ['servant', 15, -1.6, 'moss']], { sp: 2 }); await arrive(10.4, '走進暗嫩屋裡的走廊'); const cakes = holding(girl, 'barleycake', { dx: 0.5, dy: 0.2, scale: 0.5 }); void cakes; bg(walkTo(girl, 10.6, -1));
  await tell(7, 9, { '為他預備食物': () => { girl.named(2.4); play('step'); }, '在他眼前做餅': 'crackle', '眾人離開我出去吧': () => { play('low'); }, '眾人就都離開他': () => { others.forEach((person, index) => later(index * 0.4, () => bg(walkTo(person, -9, person.p.z, true)))); play('step'); } }, { endHold: 0.4 });
  // 從這裡起只看見門
  await tell(10, 14, { '拿進臥房': () => { bg(walkTo(girl, 12.6, -3).then(() => { girl.a.mesh.visible = false; hall.leaf.setArt('shutdoor:shut'); play('thud'); })); }, '不要玷辱我': () => { hall.flame.to(0.6, 2); play('heart'); }, '不要做這醜事': 'low', '掩蓋我的羞恥': () => { hall.flame.to(0.3, 2); }, '但暗嫩不肯聽她的話': () => { hall.flame.to(0, 1.6); bg(tweenEnv({ hemiI: 0.2, keyI: 0.16 }, 1.6)); play('low'); play('wind'); } }, { endHold: 2.4 });
  await tell(15, 17, { '極其恨她': 'drum', '你起來，去吧': 'low', '這罪比你才行的更重': 'heart', '不肯聽她的話': 'low', '關門，上閂': () => { play('thud'); } }, { endHold: 1.2 }); await close(1.4);
  const street = await changeScene(() => { village({ ...SKY.dusk, place: 'salem', hemiI: 0.8 }, { start: 2, houses: 7, well: null }); setMood('grief'); const girl = cast('他瑪', 7, { z: -0.9, face: 'glum', speed: 0.8 }), light = presence(7, -2.4, 0.4, 7); bg(light.to(0.5, 1)); onUpdate(() => { light.x = girl.p.x; }); return { girl, light }; }, { dark: 0.1 }); standBy(10.4);
  await tell(18, 19, { '穿著彩衣': () => { play('flute'); }, '關門上閂': 'thud', '把灰塵撒在頭上': () => { for (let i = 0; i < 24; i++) later(i * 0.05, () => P().emit({ x: street.girl.p.x + (R() - 0.5) * 0.8, y: 2.9, z: -0.7, vx: (R() - 0.5) * 0.3, vy: -0.6, life: 2.4, size: 0.07, color: '#b8b0a8', bright: 0.9 })); play('low'); }, '撕裂所穿的彩衣': () => { play('crack'); glimpse('colourrobe:torn', 10.4, pictureHeight() + 0.2, { size: 2.4, seconds: 4 }); street.girl.wear('ash'); }, '一面哭喊': () => { street.girl.face('glum'); weep(street.girl, 12); bg(walkTo(street.girl, 13, -0.9)); play('flute'); } }, { endHold: 3.4 }); await close(1.4);
}

async function doNotSpeak() {
  home({}, { centre: 10.6, family: false, table: false, lamps: [4] }); bg(tweenEnv({ hemiI: 0.6, keyI: 0.5 }, 0.1)); setMood('grief'); const girl = cast('他瑪', 11.4, { z: -1.5, garb: 'ash', face: 'glum' }), brother = cast('押沙龍', 8.8, { z: -1 }), light = presence(11.4, -2, 0.4, 8); bg(light.to(0.4, 1)); let told = false; enter(-1.6, 1.9, -5.6, 24, 3.7, 1.4); await title(S.part);
  bg(tell(20, 20, { '暫且不要作聲': () => { brother.named(2.4); play('low'); }, '孤孤單單地住': () => { girl.face('sit'); weep(girl, 8); play('flute'); } }, { endHold: 1 }).then(() => { told = true; })); await approach(girl, '走到他瑪身邊', 2.6); bg(light.to(1.1, 2)); play('light'); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); await wait(1.6); await close(1);
  const hall = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'grief', hang: [14.6] }); return { king: cast('大衛王', 12.4, { z: -1.2, face: 'side', flip: true }), brother: cast('押沙龍', 8.4, { z: -1, face: 'glum' }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(21, 22, { '就甚發怒': () => { tremble([hall.king], 0.1); play('drum'); }, '說好說歹': () => { hall.brother.face('side', true); bg(walkTo(hall.brother, -6, -1, true)); play('step'); }, '恨惡他': 'low' }, { endHold: 2.4 }); await close();
}

async function sheepShearing() {
  cedarHall({ mood: 'hold' }); const king = cast('大衛王', 12.4, { z: -2.2, face: 'sit' }), son = cast('押沙龍', 9.2, { z: -1 }); await arrive(10.4, '走進大衛的宮');
  await tell(23, 27, { '剪羊毛': () => { const row = pictureRow(['shears', 'fleecepile'], 10.4, pictureHeight(), { size: 1.8 }); row.show(); later(4, () => row.hide()); play('chime'); }, '來見王，說': () => { son.named(2.4); son.face('bow'); }, '使你耗費太多': 'breath', '只為他祝福': 'harp', '求王許我哥哥暗嫩同去': () => { king.face('side', true); play('low'); }, '再三求王': 'breath' }, { endHold: 0.8 }); await close(1);
  const field2 = await changeScene(() => { openGround({ ...SKY.gold, place: 'ephraimhills' }, { mood: 'grief', width: 130, trees: [[-7, -5.6, 'oak'], [24, -5.8, 'oak']] }); new Actor('tent:3', 14.4, -4.2, { scale: 1.3 }); const flock = Array.from({ length: P2() ? 3 : 6 }, (_, index) => new Beast(index % 2 ? 'sheeps' : 'sheep', 2 + index * 1.2, -2.8 - index % 2 * 0.6, { sp: 0.6 })), son = cast('押沙龍', 9, { z: -1 }), men = people([['servant', 7.6, -1.4, 'moss'], ['servant', 6.6, -1, 'clay'], ['servant', 5.6, -1.5, 'ash']]); new Actor('fleecepile', 3.4, -1.4, { scale: 0.7 }); return { flock, son, men }; }, { dark: 0.1 }); standBy(10.4);
  await tell(28, 28, { '吩咐僕人說': () => { field2.son.named(2); field2.son.face('side', true); play('low'); }, '壯膽奮勇': 'drum' }, { endHold: 0.6 });
  await tell(29, 29, { '向暗嫩行了': () => { bg(fade(0.94, 1)); play('low'); later(2, () => { [field2.son, ...field2.men].forEach(person => { person.a.mesh.visible = false; }); bg(tweenEnv({ ...SKY.dusk }, 0.1)); bg(fade(0, 1.2)); ['princeb', 'prince', 'solomon', 'prince'].slice(0, P2() ? 3 : 4).forEach((kind, index) => { const rider = mounted(kind, ['teal', 'moss', 'sky', 'sun'][index], 11 - index * 1.9, -1 - index % 2 * 0.4, { sp: 5, flip: true }); bg(rider.go(-18 - index * 2)); }); play('rumble'); dustUp(8, 8, 50); }); }, '逃跑了': 'step' }, { endHold: 3 }); await close();
}

async function longingForAbsalom() {
  cedarPorch(SKY.dusk, { mood: 'grief', lamps: 10 }); const king = cast('大衛王', 12, { z: -1.2 }), servants = people([['servant', 14, -1.6, 'ash'], ['elder', 15.2, -1.2, 'clay']]), friend = cast('約拿達', 8.6, { z: -1 }); await arrive(10.4, '走進大衛的宮');
  await tell(30, 33, { '有風聲傳到': () => { play('wind'); }, '撕裂衣服，躺在地上': () => { play('crack'); king.wear('sack'); lieDown(king); servants.forEach(person => { person.wear('sack'); person.face('glum'); }); }, '長兄': () => { friend.named(2.4); play('breath'); }, '只有暗嫩一個人死了': () => { king.wake?.('glum'); play('low'); } }, { endHold: 0.4 });
  await tell(34, 36, { '押沙龍逃跑了': 'wind', '從山坡的路上來': () => { glimpse('beast:donkey', 10.4, pictureHeight(), { size: 1.8, seconds: 3 }); play('step'); }, '都到了，放聲大哭': () => { const sons = people([['prince', -2, -0.9, 'teal'], ['princeb', -3.2, -1.3, 'moss'], ['solomon', -4.4, -0.8, 'sky']], { sp: 3.6 }); sons.forEach((person, index) => bg(walkTo(person, 10 - index * 1.1, person.p.z).then(() => { person.face('glum'); weep(person, 8); }))); weep(king, 9); servants.forEach(person => weep(person, 7)); play('flute'); } }, { endHold: 1.4 }); await close(1.2);
  const night = await changeScene(() => { palaceRoof({ ...SKY.night }, { mood: 'still', lamps: 18 }); const king = cast('大衛王', 9.6, { z: -1.2, face: 'up' }), far = lights(10); return { king, far }; }, { dark: 0.1 }); standBy(10.4);
  await tell(37, 39, { '達買那裡去了': 'wind', '天天為他兒子悲哀': () => { weep(night.king, 8); play('flute'); }, '住了三年': () => { bg(tally('過了', 0, 3, '年', 1.4)); }, '切切想念押沙龍': () => { dot(night.far, 13.6, 6.6, -12, { colour: '#ffd890', size: 0.6 }); play('star'); play('harp'); glimpse('human:absalom:down:crimson', 12.4, pictureHeight() + 0.2, { size: 2.4, seconds: 5 }); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [aCraftyFriend, theShutDoor, doNotSpeak, sheepShearing, longingForAbsalom];
