// 撒母耳記下第二十一章：三年饑荒，利斯巴守在磐石上
import { Actor, G, P2, S, bg, dustUp, enter, fade, later, look, onUpdate, people, play, setMood, tally, title, tween, tweenEnv, until, wait, wind } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven } from './actors.js';
import { grainField } from './land.js';
import { reachEach } from './deeds.js';
import { crowdOf, openGround, rainfall } from './kingdom.js';
import { goliathAt } from './elah.js';
import { cedarPorch, lampFor } from './citadel.js';
import { army, clash, troopSize } from './battle.js';

async function threeYearsOfFamine() {
  grainField({ ...SKY.scorch, place: 'wheat' }, { wheat: [[-4, 26]], dry: true, mood: 'grief' }); const king = cast('大衛王', 10.4, { z: -1, face: 'pray' }), folk = crowdOf(P2() ? 2 : 5, P2() ? 6 : 3.6, { spacing: 1.2, z: -1.6 }); folk.forEach(person => person.face('glum')); wind(40, 22); await arrive(10.4, '走到枯乾的田裡');
  await tell(1, 1, { '一連三年': () => { bg(tally('過了', 0, 3, '年', 1.4)); play('wind'); }, '求問耶和華': () => { king.named(2.2); const light = heaven(10.4, { rest: 0.4 }); light.pulse(1.9); }, '殺死基遍人': () => { king.face('glum'); play('low'); } }, { endHold: 0.8 }); await close(0.9);
  const hall = await changeScene(() => { cedarPorch(SKY.dust, { mood: 'grief', throne: 12.6 }); const king = cast('大衛王', 12.6, { z: -1.3, face: 'side', flip: true }), guests = [9.6, 8.4, 7.2].map((x, index) => cast('基遍人', x, { z: -0.9 - index % 2 * 0.4 })); return { king, guests }; }, { dark: 0.1 }); standBy(10.4);
  await tell(2, 6, { '這基遍人': () => { hall.guests[0].named(2.6); play('breath'); }, '起誓，不殺滅他們': 'chime', '可用甚麼贖這罪': () => { hall.king.named(2.2); play('heart'); }, '並不關乎金銀': 'low', '子孫七人': () => { play('drum'); setMood('still'); bg(tweenEnv({ hemiI: 0.6, keyI: 0.5 }, 3)); }, '我必交給你們': () => { hall.king.face('glum'); play('low'); } }, { endHold: 0.6 });
  await tell(7, 9, { '愛惜掃羅的孫子': () => { glimpse('human:mephibosheth:down:sky', 10.4, pictureHeight() - 0.4, { size: 2.2, seconds: 4 }); play('harp'); }, '卻把愛雅的女兒': () => { bg(fade(0.8, 3)); play('low'); }, '一同死亡': () => { bg(fade(0.95, 1.6)); play('low'); }, '動手割大麥': 'wind' }, { endHold: 2 }); await close(1);
}

async function rizpahsWatch() {
  // 磐石上的麻布棚。白天趕走飛鳥，晚上點著火
  openGround({ ...SKY.harvest, place: 'ridge' }, { mood: 'still', trees: [], grass: 260 }); new Actor('hillrock', 12, -3.4, { scale: 0.8 }); new Actor('sackbooth', 11.6, -1.7, { scale: 0.95 }); const mother = cast('利斯巴', 11.6, { z: -1.2, face: 'sit' }), rain = rainfall(); let told = false; enter(-1.6, 1.9, -5.6, 26, 3.7, 1.4); await title(S.part);
  const spots = [[5, 0.1, 2.2], [7.4, -0.4, 2.7], [14.2, 0.2, 2.4], [16, -0.3, 2.8], [9.2, 0.6, 2.3]].slice(0, P2() ? 4 : 5), birds = spots.map(([x, z, y]) => { const bird = new Actor('crow', x, z, { y, scale: 0.9, sink: 0, shadow: false }); bird.home = y; onUpdate(() => { if (!bird.gone) { bird.p.y = bird.home + Math.sin(G.time * 3 + x) * 0.24; } }); return bird; });
  bg(tell(10, 10, { '在磐石上搭棚': () => { mother.named(3); play('low'); }, '空中的雀鳥': () => { play('bird'); mother.face('up'); }, '夜間不讓': () => { bg(tweenEnv({ ...SKY.night }, 4)); play('wind'); } }, { endHold: 1.2 }).then(() => { told = true; }));
  await reachEach(birds, '幫利斯巴趕走飛鳥', bird => { bird.gone = true; play('wind'); play('bird'); const fromX = bird.p.x, fromY = bird.p.y; bg(tween(1.6, t => { bird.p.x = fromX + (fromX < 11 ? -9 : 9) * t; bird.p.y = fromY + 5 * t; }).then(() => bird.remove())); }, 1.5); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); bg(tweenEnv({ ...SKY.storm }, 2.4)); rain.fall(1, 2); play('rain'); mother.face('up'); await wait(3.4); await close(1);
  const tomb = await changeScene(() => { openGround({ ...SKY.dusk, place: 'ridge' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [24, -5.6, 'olive']] }); new Actor('cave', 14.6, -4, { scale: 0.56 }); const bearers = people([['soldier', 5, -0.9, 'sack'], ['soldier', 7, -0.9, 'sack']], { sp: 1 }), bier = new Actor('bier', 6, -1.1, { scale: 0.7, sink: 0, shadow: false }), king = cast('大衛王', 3.4, { z: -1, garb: 'sack', face: 'glum', speed: 1 }), mother = cast('利斯巴', 17.6, { z: -1.4, face: 'glum' }); onUpdate(() => bier.p.set((bearers[0].p.x + bearers[1].p.x) / 2, 1.5, -1.1)); return { bearers, king, mother }; }, { dark: 0.1 }); standBy(10.4);
  await tell(11, 14, { '這事告訴大衛': () => { tomb.king.named(2.2); play('breath'); }, '約拿單的骸骨搬了來': () => { [...tomb.bearers, tomb.king].forEach(person => bg(walkTo(person, person.p.x + 5.6, person.p.z))); play('step'); }, '又收殮': 'low', '葬在便雅憫的洗拉': () => { play('flute'); tomb.mother.named(2.4); }, '垂聽國民所求的': () => { const light = heaven(11, { rest: 0.6 }); light.pulse(2); bg(tweenEnv({ ...SKY.dawn }, 4)); play('harp'); } }, { endHold: 3 }); await close();
}

async function theLampOfIsrael() {
  openGround({ ...SKY.dust, place: 'shephelah' }, { mood: 'hold', trees: [[-8, -5.6, 'olive'], [25, -5.8, 'olive']] }); const king = cast('年老的大衛', 9, { z: -0.9, garb: 'armour' }), helper = cast('亞比篩', 4, { z: -0.7, speed: 5 }), men = army('israel', troopSize(3, 6), P2() ? 4.6 : 0.8, { spacing: 1, z: -1.5 }), giantMan = goliathAt(16, { z: -1.2 }); await arrive(10.4, '走到以色列的軍隊裡');
  await tell(15, 16, { '就疲乏了': () => { king.named(2.4); king.face('glum'); play('low'); }, '要殺大衛': () => { bg(giantMan.walk(12.6)); play('drum'); } });
  await tell(17, 17, { '亞比篩幫助大衛': () => { helper.named(2.4); bg(walkTo(helper, 10.8, -0.7)); play('horn'); }, '將他殺死': () => { bg(fade(0.8, 0.5).then(() => { giantMan.body.mesh.visible = false; bg(fade(0, 1)); })); clash(12, { width: 6 }); play('rumble'); }, '不可再與我們一同出戰': () => { helper.face('side', true); men.forEach(person => person.face('bow')); play('heart'); }, '以色列的燈': () => { const lamp = lampFor(king, { strength: 0 }); bg(tweenEnv({ ...SKY.night }, 3)); bg(lamp.to(1.6, 2)); king.face('up'); play('light'); play('harp'); } }, { endHold: 2 }); await close(1);
  const field2 = await changeScene(() => { openGround({ ...SKY.ember, place: 'shephelah' }, { mood: 'hold', trees: [[-8, -5.6, 'olive'], [25, -5.8, 'olive']] }); const giants = [9.4, 12, 14.6, 17.2].slice(0, P2() ? 3 : 4).map((x, index) => goliathAt(x, { z: -1.6 - index % 2 * 0.5 })), men = army('israel', troopSize(3, 6), P2() ? 5.2 : 1.6, { spacing: 1, z: -1.1 }); return { giants, men }; }, { dark: 0.1 }); standBy(10.4); const down = index => { const one = field2.giants[index]; if (!one) return; one.shout(0.8); later(1, () => { play('rumble'); dustUp(one.p.x, 5, 40); bg(tween(1.4, t => { one.body.mesh.scale.y = Math.max(0.01, 1 - t); one.body.p.y = 0.75; }).then(() => { one.body.mesh.visible = false; })); }); };
  await tell(18, 22, { '殺了偉人的一個兒子': () => down(0), '粗如織布的機軸': () => down(1), '二十四個指頭': () => { bg(tally('共有', 0, 24, '個指頭', 1.2)); play('drum'); }, '約拿單就殺了他': () => { down(2); later(0.6, () => down(3)); }, '這四個人': () => { field2.men.forEach(person => person.face('pray')); bg(tweenEnv({ ...SKY.dusk }, 3)); play('horn'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [threeYearsOfFamine, rizpahsWatch, theLampOfIsrael];
