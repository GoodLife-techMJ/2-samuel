// 撒母耳記下第十二章：拿單講了一隻小母羊羔的事
import { Actor, Beast, P2, bg, fade, glint, glow, later, onUpdate, people, petals, play, setMood, splash, tally, tween, tweenEnv } from './kit.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { dot, lieDown, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { arkTent, cedarHall, cedarPorch, davidsGate } from './citadel.js';
import { army, quake, troopSize } from './battle.js';

async function oneLittleLamb() {
  cedarHall({ mood: 'hold' }); const king = cast('大衛王', 12.4, { z: -2.2, face: 'sit' }), prophet = cast('拿單', 9.2, { z: -1 }); await arrive(10.4, '走進大衛的宮');
  await tell(1, 1, { '差遣拿單': () => { prophet.named(2.4); king.named(2); play('breath'); }, '一個是富戶': 'chime' }, { endHold: 0.4 }); await close(0.9);
  // 拿單說的故事：左邊是富戶滿滿的羊群，右邊是窮人和一隻羊羔
  const story2 = await changeScene(() => { openGround({ ...SKY.gold, place: 'ephrath' }, { mood: 'rest', trees: [[-6, -5.6, 'olive']] }); new Actor('house:3', 3.4, -4.8, { scale: 1 }); new Actor('tent:2', 14, -3.8, { scale: 0.8 }); const herd2 = Array.from({ length: P2() ? 6 : 10 }, (_, index) => new Beast(['sheep', 'sheepb', 'goat', 'cowfat'][index % 4], (P2() ? 5.6 : 0.4) + index * (P2() ? 0.55 : 0.75), -2 - index % 3 * 0.55, { sp: 0.7, flip: index % 2 === 0 })), poor = people([['father', 12.6, -1.4, 'dim'], ['girl', 14.2, -0.8, 'rose', 0.7], ['boy', 11.4, -0.8, 'dim', 0.7]], { sp: 1.6 }), ewe = new Actor('lamb', 13.4, -0.7, { scale: 0.62 }); poor.forEach(person => person.face('side', person.p.x > 13.4)); return { herd2, poor, ewe }; }, { dark: 0.1 }); standBy(10.4);
  await tell(2, 4, { '許多牛群羊群': () => { story2.herd2.forEach(beast => glint(beast.p.x, 1.6, beast.p.z, '#ffe2a0', 6)); play('chime'); }, '一隻小母羊羔': () => { sparkle(story2.ewe, '#ffe2a0', 24, 0.6); play('heart'); }, '一同長大': 'flute', '睡在他懷中': () => { story2.poor[1].face('sit'); bg(tween(0.8, t => { story2.ewe.p.x = 13.4 + 0.44 * t; story2.ewe.p.y = 0.75 + 0.16 * t; })); play('harp'); }, '有一客人來到': () => { const guest = people([['stranger', -5, -0.9, 'teal']], { sp: 2.4 })[0]; bg(walkTo(guest, 3.6, -1)); play('step'); }, '卻取了那窮人的羊羔': () => { const taker = people([['servant', 6, -0.6, 'plum']], { sp: 3 })[0]; bg(walkTo(taker, 12.8, -0.5).then(() => { play('low'); setMood('grief'); const off = onUpdate(() => { story2.ewe.p.set(taker.p.x + 0.4, taker.p.y + 0.5, taker.p.z + 0.1); }); void off; bg(walkTo(taker, -8, -0.5, true)); story2.poor.forEach(person => { person.face('glum'); weep(person, 6); }); bg(tweenEnv({ ...SKY.dusk }, 3)); })); } }, { endHold: 3.4 }); await close(0.9);
  const hall = await changeScene(() => { cedarHall({ mood: 'hold' }); return { king: cast('大衛王', 12.4, { z: -1.4, face: 'side', flip: true }), prophet: cast('拿單', 9.2, { z: -1 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(5, 6, { '甚惱怒那人': () => { tremble([hall.king], 0.1); play('drum'); quake(0.1, 1); }, '償還羊羔四倍': 'low', '沒有憐恤的心': 'breath' }, { endHold: 1.6 }); await close(0.6);
}

async function youAreTheMan() {
  cedarHall({ mood: 'still' }); const king = cast('大衛王', 12.2, { z: -1.4, face: 'side', flip: true }), prophet = cast('拿單', 9.4, { z: -1 }), light = heaven(10.8, { rest: 0.2 }), show = (names, seconds = 4) => { const row = pictureRow(names, 10.6, pictureHeight() + 0.1, { size: 2 }); row.show(); later(seconds, () => row.hide()); }; await arrive(10.4, '走到大衛和拿單中間');
  await tell(7, 9, { '「你就是那人！': () => { play('drum'); quake(0.12, 1.2); light.pulse(2.4); king.face('down'); prophet.named(2.4); }, '我膏你作以色列的王': () => { show(['oilhorn', 'crown']); play('chime'); }, '加倍地賜給你': 'harp', '你為甚麼藐視': () => { king.face('glum'); play('low'); }, '借亞捫人的刀': () => { show(['sealedletter']); play('drum'); } });
  await tell(10, 12, { '永不離開你的家': () => { show(['bigsword'], 5); play('clang'); bg(tweenEnv({ hemiI: 0.6, keyI: 0.5 }, 3)); }, '興起禍患攻擊你': 'thunder', '在暗中行這事': 'low', '日光之下，報應你': 'drum' });
  await tell(13, 14, { '我得罪耶和華了': () => { king.face('bow'); king.named(2.4); weep(king, 9); play('flute'); setMood('hold'); }, '已經除掉你的罪': () => { light.pulse(2.2); play('light'); play('harp'); }, '必定要死': () => { king.face('glum'); play('low'); } }, { endHold: 3 }); await close(1.4);
}

async function onTheSeventhDay() {
  cedarHall({ dim: true, mood: 'still', throne: null }); const king = cast('大衛王', 10.8, { z: -1.2, garb: 'sack' }), lamp = new Actor('lampstool', 13.4, -1.8, { scale: 0.8 }), elders = people([['elder', 6.6, -1.5, 'wool'], ['elder', 5.4, -1.1, 'ash'], ['servant', 15.2, -1.4, 'clay']], { sp: 1.6 }), prophet = cast('拿單', 8.8, { z: -1, speed: 2 }); king.face('glum'); void lamp; glow(13.4, 2.6, -0.8, () => 1, { c: '#ffbe70', dist: 10, k: 13 }); await arrive(10.4, '走進內室');
  await tell(15, 17, { '拿單就回家去了': () => { bg(walkTo(prophet, -8, -1, true)); play('step'); }, '使他得重病': 'low', '懇求': () => { king.face('pray'); play('breath'); }, '終夜躺在地上': () => { lieDown(king); weep(king, 8); play('flute'); }, '從地上扶起來': () => { bg(walkTo(elders[0], 9, -1.2)); bg(walkTo(elders[1], 8, -0.8)); }, '卻不肯起來': () => { elders.forEach(person => person.face('glum')); } });
  await tell(18, 19, { '到第七日': () => { bg(tally('第', 1, 7, '日', 1.6)); play('low'); }, '不敢告訴他': () => { elders.forEach(person => person.face('side', person.p.x > 10)); play('breath'); }, '彼此低聲說話': 'breath', '「死了。」': () => { play('low'); weep(king, 7); } }, { endHold: 1.6 }); await close(1.2);
  // 起來，沐浴，敬拜
  const tent = await changeScene(() => { arkTent({ ark: 13.6, light: 0.8 }); const king = cast('大衛王', 9.6, { z: -1.1, face: 'bow', garb: 'wool' }), light = heaven(12, { rest: 0.4 }); return { king, light }; }, { dark: 0.1 }); standBy(10.4);
  await tell(20, 23, { '從地上起來': () => { play('splash'); }, '進耶和華的殿敬拜': () => { tent.light.pulse(1.8); play('harp'); }, '你倒起來吃飯': 'breath', '或者耶和華憐恤我': () => { tent.king.face('pray'); play('heart'); }, '我豈能使他返回': 'low', '我必往他那裡去': () => { tent.king.face('up'); const sky2 = lights(40); for (let i = 0; i < 16; i++) dot(sky2, tent.king.p.x + (i % 2 ? 0.5 : -0.4) + Math.sin(i) * 0.3, 2.4 + i * 0.36, -1.4, { colour: '#ffe8b8', size: 0.2, delay: i * 0.18 }); play('star'); play('flute'); } }, { endHold: 3.4 }); await close(1.4);
}

async function calledJedidiah() {
  cedarPorch(SKY.dawn, { mood: 'rest' }); const mother = cast('拔示巴', 11.4, { z: -1.4, face: 'down' }), king = cast('大衛王', 13, { z: -1.3, flip: true }), baby = new Actor('basketwide', 10.4, -0.8, { scale: 0.62 }), child = new Actor('human:prince:lie:sky', 10.4, -0.74, { scale: 0.42, y: 1.15, sink: 0, shadow: false }), prophet = cast('拿單', 2, { z: -0.9, speed: 2 }); void baby; void child; await arrive(10.4, '走到拔示巴身邊'); bg(walkTo(prophet, 8.4, -0.9));
  await tell(24, 25, { '安慰他的妻': () => { play('harp'); }, '起名叫所羅門': () => { king.face('down'); sparkle({ x: 10.4, y: 0.75, z: -0.6 }, '#ffe2a0', 26, 1); play('chime'); }, '也喜愛他': () => { const light = heaven(10.6, { rest: 0.5 }); light.pulse(2); play('light'); }, '耶底底亞': () => { prophet.named(2.4); prophet.face('side'); play('flute'); }, '因為耶和華愛他': () => { petals(10.6, 40); play('harp'); } }, { endHold: 2 }); await close(1);
  const city = await changeScene(() => { davidsGate({ ...SKY.noon, place: 'gilead' }, { centre: 14 }); setMood('hold'); const joab = cast('約押', 9.6, { z: -0.9 }), men = army('israel', troopSize(3, 7), P2() ? 5.8 : 1.6, { spacing: 1, z: -1.4 }), envoy = people([['messenger', 8.4, -0.5, 'ash']], { sp: 4 })[0]; return { joab, men, envoy }; }, { dark: 0.1 }); standBy(10.4);
  await tell(26, 29, { '約押攻取': () => { city.joab.named(2.4); play('horn'); quake(0.12, 1.2); }, '約押打發使者': () => { bg(walkTo(city.envoy, -9, -0.5, true)); play('step'); }, '取其水城': () => { play('bigsplash'); for (let i = 0; i < 6; i++) splash(12 + i * 0.8, -3, 14, 1.4); }, '往拉巴去攻城': () => { city.king = cast('大衛王', -5, { z: -0.6, garb: 'armour', speed: 3.6 }); bg(walkTo(city.king, 11.4, -0.7)); play('drum'); } });
  await tell(30, 31, { '金冠冕': () => { const crown = new Actor('crown', 11.4, -0.6, { y: 6, scale: 0.9, sink: 0, shadow: false, edge: '#ffe2a0' }); bg(tween(2, t => { crown.p.x = city.king.p.x; crown.p.y = 6 - 3 * t; })); play('chime'); glint(11.4, 4, -0.5, '#ffe890', 30); later(5, () => { bg(crown.unbirth ? crown.unbirth(1) : tween(0.8, t => { crown.mesh.scale.setScalar(Math.max(0.01, 1 - t)); })); }); }, '將城裡的人拉出來': () => { setMood('grief'); bg(fade(0.9, 1.6)); play('low'); }, '都回耶路撒冷去了': () => { bg(fade(0.3, 1.6)); bg(tweenEnv({ ...SKY.dusk }, 0.1)); [city.king, city.joab, ...city.men].forEach(person => { bg(walkTo(person, person.p.x - 20, person.p.z, true)); }); play('step'); } }, { endHold: 2.6 }); await close(1.6);
}

export const SCENES = [oneLittleLamb, youAreTheMan, onTheSeventhDay, calledJedidiah];
