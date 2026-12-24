// 撒母耳記下第十四章：提哥亞的婦人，押沙龍回耶路撒冷
import { Actor, P2, bg, fire, later, people, play, setMood, splash, tally, tween, tweenEnv } from './kit.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { callOut, cast, heaven, sparkle } from './actors.js';
import { village } from './town.js';
import { grainField } from './land.js';
import { crowdOf, openGround } from './kingdom.js';
import { cedarHall, cedarPorch, davidsGate } from './citadel.js';
import { blaze, torchFor } from './battle.js';

async function inMourningClothes() {
  openGround({ ...SKY.morning, place: 'ephrath' }, { mood: 'hold', town: 19, trees: [[-7, -5.6, 'olive'], [23, -5.8, 'olive']] }); const joab = cast('約押', 9.4, { z: -1 }), woman = cast('提哥亞婦人', 11.4, { z: -0.9, flip: true, garb: 'moss' }); await arrive(10.4, '走到約押和婦人那裡');
  await tell(1, 3, { '心裡想念押沙龍': () => { joab.named(2.4); play('breath'); }, '聰明的婦人': () => { woman.named(2.6); play('chime'); }, '穿上孝衣': () => { woman.wear('sack'); woman.face('glum'); play('low'); }, '教導了婦人': () => { joab.face('side'); } }, { endHold: 0.8 }); await close(1);
  const hall = await changeScene(() => { cedarHall({ mood: 'hold' }); const king = cast('大衛王', 12.6, { z: -2.2, face: 'sit' }), woman = cast('提哥亞婦人', 3, { z: -0.9, speed: 1.8 }); return { king, woman }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(hall.woman, 9.8, -0.9).then(() => hall.woman.face('bow')));
  await tell(4, 7, { '求你拯救': () => { hall.woman.face('bow'); play('heart'); }, '你有甚麼事呢': () => { hall.king.face('side', true); hall.king.named(2); }, '我有兩個兒子': () => { const row = pictureRow(['human:youth:side:clay', 'human:youth:down:teal'], 10.4, pictureHeight(), { size: 2 }); row.show(); later(4.6, () => row.hide()); hall.woman.face('glum'); }, '剩下的炭火滅盡': () => { const ember = fire(10, -0.6, 0.8, 0.5, 1); later(3, () => bg(tween(1.6, t => { ember.k = 1 - t; }))); play('crackle'); weep(hall.woman, 7); } });
  await tell(8, 11, { '必為你下令': 'chime', '罪歸我': 'breath', '不再攪擾你': 'drum', '記念耶和華': () => { hall.woman.face('pray'); const light = heaven(11, { rest: 0.4 }); light.pulse(1.8); }, '一根頭髮也不致落在地上': () => { hall.king.face('down'); play('harp'); } }, { endHold: 2 }); await close();
}

async function waterPouredOut() {
  cedarPorch(SKY.dusk, { mood: 'still', hang: [15] }); const king = cast('大衛王', 13, { z: -1.2, face: 'side', flip: true }), woman = cast('提哥亞婦人', 9.6, { z: -0.9 }), jar = new Actor('waterjug', 11.2, -0.8, { scale: 0.7 }); await arrive(10.4, '走到婦人身邊');
  await tell(12, 14, { '再說一句話': 'breath', '不使那逃亡的人回來': () => { king.face('glum'); play('low'); }, '如同水潑在地上': () => { bg(tween(0.8, t => { jar.mesh.rotation.z = -1.5 * t; })); play('bigsplash'); for (let i = 0; i < 9; i++) later(0.3 + i * 0.12, () => splash(11.6 + i * 0.14, -0.6, 8, 0.7)); }, '不能收回': () => { play('low'); }, '設法使逃亡的人': () => { const light = heaven(11.4, { rest: 0.5 }); light.pulse(2.3); play('light'); play('harp'); } }, { endHold: 0.8 });
  await tell(15, 17, { '百姓使我懼怕': 'heart', '一同除滅': 'low', '能辨別是非': 'chime', '與你同在': () => { woman.face('pray'); play('harp'); } });
  await tell(18, 20, { '一點不要瞞我': () => { king.face('side', true); play('breath'); }, '約押的主意嗎': () => { glimpse('human:joab:down:armour', 10.6, pictureHeight() + 0.2, { size: 2.4, seconds: 4 }); play('drum'); }, '王的話正對': () => { woman.face('bow'); }, '世上一切事': 'chime' }, { endHold: 2.2 }); await close();
}

async function notSeeingMyFace() {
  davidsGate({ ...SKY.dusk }, { centre: 14 }); setMood('hold'); const joab = cast('約押', 4, { z: -0.9, speed: 1.8 }), son = cast('押沙龍', 2.6, { z: -1.1, speed: 1.8 }); await arrive(10.4, '走到耶路撒冷的城門'); 
  await tell(21, 24, { '帶回來': 'breath', '叩拜': 'chime', '往基述去': () => { play('step'); bg(walkTo(joab, 11, -0.9)); bg(walkTo(son, 9.6, -1.1)); }, '不要見我的面': () => { son.face('glum'); son.named(2.6); play('low'); setMood('grief'); }, '沒有見王的面': () => { bg(walkTo(son, 24, -1.1)); play('step'); } }, { endHold: 1 }); await close(0.9);
  const house = await changeScene(() => { village({ ...SKY.morning, place: 'salem' }, { start: 3, houses: 6, well: 18 }); setMood('city'); const son = cast('押沙龍', 10.4, { z: -1, face: 'down' }), folk = crowdOf(P2() ? 3 : 6, P2() ? 5.8 : 3.4, { spacing: 1.1, z: -1.6 }), kids = people([['prince', 13.6, -0.8, 'sun', 0.62], ['princeb', 14.5, -1, 'teal', 0.6], ['prince', 15.3, -0.7, 'moss', 0.56], ['girl', 12.6, -0.6, 'coloured', 0.66]]); folk.forEach(person => person.face('side')); kids.forEach(person => person.face('down')); return { son, folk, kids }; }, { dark: 0.1 }); standBy(10.4);
  await tell(25, 27, { '那樣俊美': () => { house.son.named(2.4); sparkle(house.son, '#ffe2a0', 30, 1.4); play('chime'); }, '頭髮甚重': () => { const scale2 = new Actor('silverscale', 8.6, -0.5, { scale: 0.8, birth: 0.001 }); bg(scale2.birth(0.8)); play('clang'); bg(tally('重', 0, 200, '舍客勒', 1.6)); }, '女兒名叫他瑪': () => { callOut(house.kids[3], '他瑪', 2.6); sparkle(house.kids[3], '#ffd0e0', 22, 0.9); play('harp'); } }, { endHold: 2 }); await close();
}

async function theBarleyField() {
  grainField({ ...SKY.gold, place: 'wheat' }, { start: 0, wheat: [[6, 30]], mood: 'hold' }); const son = cast('押沙龍', 6, { z: -0.9 }), servants = people([['servant', 7.6, -1.2, 'moss'], ['servant', 8.8, -0.9, 'clay']], { sp: 3 }); await arrive(10.4, '走到大麥田邊');
  let flames; await tell(28, 30, { '足有二年': () => { bg(tally('過了', 0, 2, '年', 1.2)); son.named(2.4); }, '約押卻不肯來': 'low', '仍不肯來': 'low', '放火燒了': () => { const torches = servants.map(person => torchFor(person)); void torches; servants.forEach((person, index) => bg(walkTo(person, 11 + index * 2.4, -1.4))); play('step'); }, '就去放火燒了那田': () => { flames = blaze(Array.from({ length: P2() ? 5 : 9 }, (_, index) => [10 + index * 1.5, -2.8 - index % 2 * 0.8, undefined, 1.4])); flames.to?.(1, 2); bg(tweenEnv({ ...SKY.ember }, 3)); play('fire'); play('crackle'); setMood('grief'); } }, { endHold: 1 });
  const joab = cast('約押', 22, { z: -0.6, flip: true, speed: 4 }); bg(walkTo(joab, 8.4, -0.6, true)); await tell(31, 32, { '為何放火燒了我的田': () => { joab.named(2.4); tremble([joab], 0.08); play('drum'); }, '不如仍在那裡': 'low', '許我見王的面': () => { son.face('glum'); play('heart'); } }, { endHold: 1 }); await close(1);
  const hall = await changeScene(() => { cedarPorch(SKY.morning, { mood: 'rest' }); return { king: cast('大衛王', 12.6, { z: -1.4, flip: true, speed: 1.4 }), son: cast('押沙龍', 3, { z: -0.9, speed: 2 }), joab: cast('約押', 15.4, { z: -1.6, flip: true }) }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(hall.son, 10, -0.9));
  await tell(33, 33, { '俯伏於地': () => { hall.son.face('bow'); play('low'); }, '與押沙龍親嘴': () => { bg(walkTo(hall.king, 11, -1, true).then(() => { hall.son.face('side'); weep(hall.king, 7); })); play('harp'); const light = heaven(10.6, { rest: 0.4 }); light.pulse(1.7); play('flute'); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [inMourningClothes, waterPouredOut, notSeeingMyFace, theBarleyField];
