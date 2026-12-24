// 撒母耳記下第二十四章：數點百姓，亞勞拿的禾場
import { Actor, P2, R, bg, dustUp, fire, fly, later, look, people, play, presence, setMood, tally, tween, tweenEnv, until, wait } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { threshingFloor } from './land.js';
import { reachEach, stones } from './deeds.js';
import { mapOfCanaan } from './landmap.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { cedarHall, cedarPorch, palaceRoof } from './citadel.js';
import { smokeColumn } from './battle.js';

async function countThePeople() {
  cedarPorch(SKY.noon, { mood: 'hold', throne: 12.6 }); const king = cast('大衛王', 12.6, { z: -1.3, face: 'side', flip: true }), joab = cast('約押', 9.6, { z: -0.9 }), captains = people([['soldier', 8.2, -1.4, 'ash'], ['soldier', 7.2, -1, 'moss'], ['soldier', 6.2, -1.5, 'clay']]); await arrive(10.4, '走進大衛的宮');
  await tell(1, 3, { '去數點': 'drum', '從但直到別是巴': () => { king.named(2.4); play('horn'); }, '再加增百倍': () => { joab.named(2.4); play('breath'); }, '何必喜悅行這事呢': 'low' }, { endHold: 0.6 }); void captains; await close(0.9);
  const map = await changeScene(() => mapOfCanaan([[35.23, 31.78]], { names: { 耶路撒冷: [35.23, 31.78], 亞羅珥: [35.82, 31.47], 基列: [35.8, 32.3], 但: [35.65, 33.25], 西頓: [35.37, 33.56], 泰爾: [35.2, 33.27], 別是巴: [34.8, 31.25] }, reach: P2() ? 11 : 17, sky: { ...SKY.gold }, mood: 'land', lift: 0.6 }), { dark: 0.1 }); const trail = (...points) => { map.shine(points, '#ffd070'); play('step'); };
  await tell(4, 8, { '數點以色列的百姓': () => trail([35.23, 31.78], [35.5, 31.8]), '過了約旦河': () => { trail([35.55, 31.8], [35.82, 31.47]); }, '又到了基列': () => { bg(map.lookAt(35.5, 32.7, 2.6)); trail([35.8, 32.3], [35.75, 32.8], [35.65, 33.25]); }, '繞到西頓': () => trail([35.5, 33.4], [35.37, 33.56]), '泰爾的保障': () => trail([35.2, 33.27], [35.1, 32.9]), '別是巴': () => { bg(map.lookAt(35.1, 31.8, 2.6)); trail([35, 32.2], [34.9, 31.7], [34.8, 31.25]); }, '九個月零二十天': () => { bg(tally('過了', 0, 9, '個月零二十天', 1.6)); play('chime'); } }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { cedarHall({ mood: 'hold' }); const king = cast('大衛王', 12.4, { z: -1.6, face: 'side', flip: true }), joab = cast('約押', 9.4, { z: -1 }), scroll = new Actor('numberscroll', 10.8, -0.7, { scale: 0.62 }); return { king, joab, scroll }; }, { dark: 0.1 }); standBy(10.4);
  await tell(9, 9, { '百姓的總數': () => { hall.joab.named(2.2); play('scribble'); }, '有八十萬': () => { bg(tally('以色列', 0, 800000, '人', 1.4)); play('drum'); }, '有五十萬': () => { bg(tally('猶大', 0, 500000, '人', 1.2)); play('drum'); } }, { endHold: 1.4 }); await close();
}

async function threeThings() {
  palaceRoof({ ...SKY.night }, { mood: 'still', lamps: 60 }); const king = cast('大衛王', 11, { z: -1.2, face: 'pray' }), seer = cast('迦得', 1, { z: -0.8, speed: 2 }); await arrive(10.4, '走上王宮的平頂');
  await tell(10, 12, { '心中自責': () => { king.named(2.4); king.face('bow'); weep(king, 7); play('heart'); }, '大衛早晨起來': () => { bg(tweenEnv({ ...SKY.dawn }, 4)); }, '先知迦得': () => { seer.named(2.8); bg(walkTo(seer, 8.8, -0.8)); play('step'); const light = heaven(8.8, { rest: 0.3 }); light.pulse(1.7); }, '三樣災': 'drum' });
  await tell(13, 14, { '七年的饑荒': () => { const row = pictureRow(['wheat:1:dry', 'spear', 'bier'], 10.4, pictureHeight() + 0.4, { size: 2 }); row.show(); later(9, () => row.hide()); play('low'); }, '被追趕三個月': 'drum', '三日的瘟疫': 'low', '我甚為難': () => { king.face('glum'); play('heart'); }, '落在耶和華的手裡': () => { king.face('pray'); const light = heaven(11, { rest: 0.6 }); light.pulse(2.4); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function itIsEnough() {
  // 全城的燈一盞一盞熄滅；說「夠了」的時候，就停住
  const city = palaceRoof({ ...SKY.night, hemiI: 0.8 }, { mood: 'grief', lamps: 0 }), king = cast('大衛王', 9.8, { z: -1.2, garb: 'sack', face: 'up' }), elders = people([['elder', 7.4, -1.5, 'sack'], ['elder', 6.2, -1.1, 'sack']]); void elders; const districts = Array.from({ length: 12 }, () => { const group = lights(12); city.lightUp(P2() ? 8 : 6, 0.1, group); return group; }); await arrive(10.4, '走上王宮的平頂'); let falling = true;
  await tell(15, 16, { '降瘟疫': () => { play('low'); bg((async () => { for (const group of districts.slice(0, 9)) { if (!falling) break; play('low'); await tween(1.1, t => { group.u.k.value = 1 - t; }); await wait(0.5); } })()); }, '死了七萬人': () => { bg(tally('死了', 0, 70000, '人', 1.8)); king.face('glum'); weep(king, 9); }, '向耶路撒冷伸手': () => { bg(tweenEnv({ ...SKY.storm, hemiI: 0.5 }, 2)); play('rumble'); }, '夠了！住手吧': () => { falling = false; play('light'); const light = presence(15.4, -7, 1, 14); bg(light.to(1.6, 1.4)); bg(tweenEnv({ ...SKY.dawn, stars: 0.2 }, 5)); setMood('hold'); }, '亞勞拿的禾場那裡': 'chime' });
  await tell(17, 17, { '這群羊做了甚麼呢': () => { king.face('pray'); const row = pictureRow(['beast:sheep', 'lamb', 'beast:sheep'], 10.4, pictureHeight() + 0.4, { size: 1.8 }); row.show(); later(5, () => row.hide()); play('heart'); }, '我的父家': () => { king.face('bow'); weep(king, 7); play('flute'); } }, { endHold: 3 }); await close();
}

async function atTheFullPrice() {
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'land', trees: [[-7, -5.6, 'olive'], [25, -5.8, 'olive']], town: P2() ? 8.4 : 6 }); const floor2 = threshingFloor(14.4, -2.4, { oxen: 2 }); void floor2; [[17.4, -3], [18.6, -2.6], [6, -3.2]].forEach(([x, z], index) => new Actor('sheaf', x, z, { scale: 0.9, flip: index % 2 === 0 })); new Actor('sledge', 17.4, -0.6, { scale: 0.6 }); const farmer = cast('亞勞拿', 12.6, { z: -0.9, flip: true }), king = cast('大衛王', 1, { z: -0.9, speed: 2 }), men = people([['soldier', -0.4, -1.4, 'ash'], ['servant', -1.6, -1, 'clay']], { sp: 2 }); await arrive(10.4, '走上亞勞拿的禾場'); [king, ...men].forEach((person, index) => bg(walkTo(person, 9.8 - index * 1.3, person.p.z)));
  await tell(18, 20, { '築一座壇': 'chime', '迎接出去': () => { farmer.named(2.6); farmer.face('bow'); play('step'); } });
  await tell(21, 23, { '買你這禾場': () => { king.named(2.2); play('breath'); }, '都奉給你': () => { farmer.face('side', true); play('harp'); }, '悅納你': 'chime' }, { endHold: 0.4 });
  await tell(24, 24, { '按著價值向你買': () => { const scale2 = new Actor('silverscale', 11.2, -0.5, { scale: 0.8, birth: 0.001 }); bg(scale2.birth(0.8)); play('clang'); }, '白得之物': () => { const light = heaven(10.4, { rest: 0.4 }); light.pulse(1.9); }, '五十舍客勒': () => { bg(tally('', 0, 50, '舍客勒銀子', 1.4)); play('clang'); } }, { endHold: 0.8 });
  const rubble = stones([[3.6, 0.2, 0.6], [5.6, 0.7, 0.62], [7.8, 0.2, 0.58], [9.6, 0.7, 0.62]].slice(0, 4)), altar = new Actor('altar:1', 13.4, -1.8, { scale: 0.96, birth: 0.001, edge: '#ffe2a0' }); let laid = 0;
  await reachEach(rubble, '幫忙搬石頭築壇', stone => { play('pop'); bg(fly(stone, () => [13.4, 1.6, -1.6], 0.9, 2).then(() => { stone.remove(); laid += 1; play('thud'); dustUp(13.4, 1.8, 12); bg(altar.birth(1)); altar.u && (altar.u.uBirth.value = laid / 4); })); }, 1.35); await until(() => laid >= 4); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(25, 25, { '築了一座壇': () => { fire(13.4, -1.7, 2.4, 1.1, 1); smokeColumn(13.4, -1.9, { y: 3.4, strength: 1.1, colour: '#d8d0c8' }); play('fire'); king.face('pray'); farmer.face('pray'); men.forEach(person => person.face('pray')); }, '垂聽國民所求的': () => { const light = heaven(13.4, { rest: 0.8, width: 0.7 }); light.pulse(2.8); play('light'); play('harp'); }, '就止住了': () => { bg(tweenEnv({ ...SKY.night, hemiI: 1.05, keyI: 1 }, 4)); setMood('light'); const city = lights(140), left = P2() ? 3.6 : 0; for (let i = 0; i < 90; i++) dot(city, left + R() * (P2() ? 9 : 13), 1.7 + R() * R() * 3.4, -16.6, { colour: '#ffcf80', size: 0.3 + R() * 0.12, delay: 1 + R() * 4 }); later(2, () => play('chime')); later(4, () => play('harp')); } }, { endHold: 8.5 }); await close(2.2);
}

export const SCENES = [countThePeople, threeThings, itIsEnough, atTheFullPrice];
