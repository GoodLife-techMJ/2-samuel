// 撒母耳記下第十五章：押沙龍在希伯崙作王，大衛過了汲淪溪
import { Actor, Beast, P2, bg, fire, later, look, people, play, setMood, splash, tally, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { callOut, cast, heaven } from './actors.js';
import { dot, lights } from './handy.js';
import { arkBearers } from './shiloh.js';
import { crowdOf, openGround } from './kingdom.js';
import { cedarPorch, davidsGate, oliveMount, riverside } from './citadel.js';
import { army, blowHorn, quake, smokeColumn, troopSize } from './battle.js';

async function besideTheGate() {
  davidsGate({ ...SKY.morning }, { centre: 15 }); setMood('city'); const son = cast('押沙龍', 10.6, { z: -0.9, face: 'side', flip: true }), chariot = new Actor('chariot', 14.6, -1.7, { scale: 1 }), horse = new Beast('horse', 17, -1.7, { sp: 2 }), runners = people([['soldier', 18.6, -1.2, 'crimson'], ['youth', 19.6, -1.6, 'crimson'], ['soldier', 20.6, -1.1, 'crimson']]), folk = people([['elder', 4, -0.9, 'wool'], ['father', 2.4, -1.3, 'ochre'], ['widow', 1, -0.9, 'ash'], ['youth', -0.6, -1.2, 'moss']], { sp: 1.8 }); void chariot; void horse; void runners; await arrive(10.4, '走到城門的道旁'); folk.forEach((person, index) => bg(walkTo(person, 9 - index * 1.3, person.p.z)));
  await tell(1, 4, { '預備車馬': () => { son.named(2.6); play('rumble'); }, '站在城門的道旁': 'step', '你是哪一城的人': 'breath', '有情有理': () => { folk[0].face('up'); play('chime'); }, '秉公判斷': () => { son.face('down'); play('low'); } });
  await tell(5, 6, { '與他親嘴': () => { folk[0].face('bow'); bg(walkTo(son, 9.9, -0.9, true).then(() => folk[0].face('side'))); play('flute'); }, '暗中得了以色列人的心': () => { const hearts = lights(40); play('heart'); folk.forEach((person, index) => { for (let k = 0; k < 7; k++) { const t = k / 6; dot(hearts, person.p.x + (son.p.x - person.p.x) * t, 2.5 + Math.sin(t * 3.1) * 1.2, -0.6, { colour: '#ff9a8a', size: 0.24, delay: index * 0.3 + k * 0.14 }); } }); play('low'); } }, { endHold: 2.4 }); await close();
}

async function whenYouHearTheHorn() {
  cedarPorch(SKY.noon, { mood: 'hold', throne: 12.6 }); const king = cast('大衛王', 12.6, { z: -1.3, face: 'sit' }), son = cast('押沙龍', 9.2, { z: -0.9 }); await arrive(10.4, '走進大衛的宮');
  await tell(7, 9, { '准我往希伯崙去': () => { son.named(2.2); son.face('bow'); play('breath'); }, '必事奉他': 'low', '平平安安地去吧': () => { king.face('side', true); play('harp'); }, '往希伯崙去了': () => { bg(walkTo(son, -6, -0.9, true)); play('step'); } }, { endHold: 0.6 }); await close(0.9);
  const hills = await changeScene(() => { openGround({ ...SKY.ember, place: 'hebron' }, { mood: 'grief', town: -9 }); const altar = new Actor('altar:earth', 13.4, -2.8, { scale: 0.86 }), son = cast('押沙龍', 11.4, { z: -1 }), herald = people([['soldier', 8.6, -1, 'crimson']])[0], adviser = cast('亞希多弗', 24, { z: -0.7, flip: true, speed: 2 }), folk = crowdOf(P2() ? 3 : 5, P2() ? 5.8 : 3.4, { spacing: 1, z: -1.8 }); void altar; fire(13.4, -2.7, 1.9, 0.8, 1); smokeColumn(13.4, -2.9, { strength: 0.8 }); return { son, herald, adviser, folk }; }, { dark: 0.1 }); standBy(10.4);
  await tell(10, 12, { '一聽見角聲': () => { blowHorn(hills.herald); later(1.6, () => play('horn')); }, '作王了': () => { hills.son.named(2.4); hills.son.face('down'); hills.folk.forEach(person => person.face('pray')); play('drum'); }, '並不知道其中的真情': 'low', '亞希多弗從他本城': () => { hills.adviser.named(2.6); bg(walkTo(hills.adviser, 13.2, -0.7, true)); play('step'); }, '日漸增多': () => { people(Array.from({ length: P2() ? 5 : 9 }, (_, index) => [['soldier', 'youth', 'man'][index % 3], 22 + index * 0.9, -1.4 - index % 2 * 0.6, ['crimson', 'moss', 'clay'][index % 3]]), { sp: 3 }).forEach((person, index) => bg(walkTo(person, 14.4 + index * 0.9, person.p.z, true))); play('rumble'); quake(0.1, 1.6); } }, { endHold: 2.2 }); await close();
}

async function whereverTheKingIs() {
  davidsGate({ ...SKY.ember }, { centre: 8 }); setMood('grief'); const king = cast('大衛王', 9.2, { z: -0.9, garb: 'dim', speed: 1.4 }), family = people([['michal', 7.6, -1.4, 'sun'], ['abigail', 6.7, -1, 'lilac'], ['bathsheba', 5.8, -1.4, 'teal'], ['princeb', 5, -0.8, 'moss', 0.7], ['solomon', 4.2, -1.1, 'sky', 0.6]], { sp: 1.4 }), envoy = people([['messenger', 20, -0.6, 'ash']], { sp: 4 })[0], guards = army('israel', troopSize(3, 6), P2() ? 12 : 12.4, { spacing: 1, z: -1.5, speed: 1.4 }); await arrive(10.4, '走到耶路撒冷的城門'); bg(walkTo(envoy, 10.6, -0.6, true));
  await tell(13, 15, { '都歸向押沙龍了': () => { play('drum'); envoy.face('bow'); }, '我們要起來逃走': () => { king.named(2.4); king.face('side'); play('heart'); }, '恐怕他忽然來到': 'low', '僕人都願遵行': 'breath' });
  await tell(16, 18, { '王帶著全家的人': () => { [king, ...family, ...guards].forEach(person => bg(walkTo(person, person.p.x + 5, person.p.z))); play('step'); }, '看守宮殿': 'low', '六百人': () => { bg(tally('從迦特來的', 0, 600, '人', 1.4)); play('drum'); } }, { endHold: 1 }); await close(0.9);
  const brook = await changeScene(() => { riverside({ ...SKY.dusk }, { mood: 'grief', wide: 6.5, near: 1.7, place: 'salem', reeds: 6, grass: 300 }); const king = cast('大衛王', 11.6, { z: -0.9, garb: 'dim', flip: true, speed: 1.4 }), friend = cast('以太', 9, { z: -0.9, speed: 1.6 }), band = people([['mother', 7.6, -1.2, 'rose'], ['boy', 6.8, -0.8, 'sun', 0.7], ['soldier', 5.8, -1.2, 'teal'], ['girl', 5, -0.8, 'sky', 0.66]], { sp: 1.6 }), others = crowdOf(P2() ? 2 : 4, 13.6, { spacing: 1, z: -1.2, speed: 1.4 }); return { king, friend, band, others }; }, { dark: 0.1 }); standBy(10.4, { pitch: 16, up: [4.2, 3.4], lane: 1.2 });
  await tell(19, 21, { '王對迦特人以太說': () => { brook.king.named(2.2); brook.friend.named(2.8); play('breath'); }, '一同飄流': 'low', '用慈愛誠實待你': 'harp', '無論生死': () => { brook.friend.face('pray'); const light = heaven(9, { rest: 0.4 }); light.pulse(1.8); play('heart'); }, '僕人也必在那裡': 'horn' });
  const crossing = group => group.forEach((person, index) => later(index * 0.5, () => { bg(walkTo(person, person.p.x + 1.4, -9)); later(1.2, () => { for (let k = 0; k < 4; k++) later(k * 0.6, () => splash(person.p.x, person.p.z, 7, 0.8)); }); }));
  await tell(22, 23, { '你前去過河吧': () => { play('splash'); crossing([brook.friend, ...brook.band]); }, '放聲大哭': () => { brook.others.forEach(person => weep(person, 8)); weep(brook.king, 8); play('flute'); }, '王也過了汲淪溪': () => { crossing([brook.king, ...brook.others]); play('wstep'); } }, { endHold: 3.4 }); await close();
}

async function theArkGoesBack() {
  oliveMount({ ...SKY.gold }, { town: -2 }); const ark = arkBearers(4), king = cast('大衛王', 11.6, { z: -0.8, garb: 'dim', flip: true }), zadok = cast('撒督', 9.2, { z: -0.8 }), other = cast('亞比亞他', 8, { z: -1.4 }), sons = people([['ahimaaz', 13.2, -1.3, 'linen'], ['jonathanson', 14.2, -1, 'wool']]); sons.forEach(person => person.face('side', true)); void other; await arrive(10.4, '走到抬約櫃的人那裡');
  await tell(24, 26, { '約櫃的利未人': () => { zadok.named(2.4); play('chime'); }, '抬回城去': () => { king.named(2.2); king.face('side', true); play('breath'); }, '再見約櫃': 'harp', '願他憑自己的意旨待我': () => { king.face('pray'); const light = heaven(11.6, { rest: 0.5 }); light.pulse(2.1); play('light'); } });
  await tell(27, 29, { '安然回城': 'chime', '亞比亞他的兒子約拿單': () => { callOut(sons[0], '亞希瑪斯', 2.6); callOut(sons[1], '約拿單', 2.6); }, '在曠野的渡口': 'low', '抬回耶路撒冷': () => { bg(ark.go(-14)); [zadok, other, ...sons].forEach(person => bg(walkTo(person, person.p.x - 18, person.p.z, true))); play('step'); king.face('glum'); play('flute'); } }, { endHold: 3 }); await close();
}

async function weepingUpTheHill() {
  oliveMount({ ...SKY.ember }, { width: 150, town: -10 }); bg(tweenEnv({ ...SKY.dusk }, 30)); const king = cast('逃難的大衛', 6, { z: -0.9, face: 'glum', speed: 1.5 }), folk = crowdOf(P2() ? 3 : 6, P2() ? 3.6 : 3, { spacing: 1, z: -1.6, kinds: [['father', 'sack'], ['mother', 'sack'], ['soldier', 'sack'], ['elder', 'sack']], speed: 1.5 }), friend = cast('戶篩', 32, { z: -1, garb: 'sack', flip: true }); king.lead(29.6, -0.9, 3.6); folk.forEach((person, index) => person.lead(27.4 - index, person.p.z, 2 - index * 0.8)); await setOut(-1.6);
  await walkAndListen([[9, '跟著大衛上橄欖山', 30, 30, { '一面哭': () => { king.named(2.4); weep(king, 14); folk.forEach(person => weep(person, 10)); play('flute'); } }], [17, '再往上走', 31, 31, { '也在叛黨之中': 'drum', '變為愚拙': () => { const light = heaven(king.p.x + 1, { rest: 0.4 }); light.pulse(1.9); } }], [26, '走到山頂', 32, 33, { '敬拜': 'harp', '亞基人戶篩': () => { friend.named(2.8); friend.face('bow'); play('chime'); } }]]);
  const centre = 30.4; look(centre, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] });
  await tell(34, 37, { '你若回城去': () => { friend.face('side', true); play('breath'); }, '破壞亞希多弗的計謀': 'drum', '就要告訴祭司': 'low', '託這二人來報告': 'chime', '戶篩進了城': () => { bg(walkTo(friend, 8, -1, true)); play('step'); }, '也進了耶路撒冷': () => { play('horn'); bg(tweenEnv({ ...SKY.night }, 5)); king.face('glum'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [besideTheGate, whenYouHearTheHorn, whereverTheKingIs, theArkGoesBack, weepingUpTheHill];
