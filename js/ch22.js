// 撒母耳記下第二十二章：大衛的歌。不畫上帝的形象，只有磐石、雲、閃電、海和燈
import { Actor, Beast, G, P2, R, S, bg, dustUp, enter, field, fire, glint, glow, later, lerp, look, onUpdate, people, petals, play, rig, setMood, splash, title, tween, tweenEnv, until, wait, wind } from './kit.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven } from './actors.js';
import { reachEach } from './deeds.js';
import { dot, lights } from './handy.js';
import { openGround, rainfall, strike } from './kingdom.js';
import { harpNotes } from './elah.js';
import { bolt, lampFor, palaceRoof, riverside } from './citadel.js';
import { army, quake, retreat, smokeColumn, troopSize } from './battle.js';

async function myRock() {
  openGround({ ...SKY.gold, place: 'judea' }, { mood: 'land', trees: [], grass: 260, hill: 1.6 }); [[3, -4.6, 'a', 0.66], [15.4, -5, 'b', 0.8], [22, -5.4, 'a', 0.7], [-5, -5.2, 'b', 0.7]].forEach(([x, z, kind, scale]) => new Actor('crag:' + kind, x, z, { scale })); const singer = cast('年老的大衛', 10.4, { z: -1, face: 'harp' }), song = harpNotes(singer), high = pictureHeight() + 0.2, show = (names, seconds = 4, options = {}) => { const row = pictureRow(names, 10.4, high, { size: 2.4, ...options }); row.show(); later(seconds, () => row.hide()); }; void song; await arrive(10.4, '走到大衛身邊，聽他唱');
  await tell(1, 4, { '念這詩': () => { singer.named(2.6); play('harp'); }, '我的巖石': () => { [3, 15.4].forEach(x => glint(x, 4, -3, '#ffe2a0', 24)); play('chime'); }, '我的盾牌': () => { show(['goldshield', 'oilhorn', 'keep'], 6); play('clang'); }, '當讚美的耶和華': () => { const light = heaven(10.4, { rest: 0.4 }); light.pulse(1.9); } }, { endHold: 1 }); await close(1);
  // 死亡的波浪
  const deep = await changeScene(() => { riverside({ ...SKY.deepnight, refl: 0.3 }, { mood: 'grief', wide: 26, near: 1.2, place: 'judea', reeds: 0, grass: 80 }); const singer = cast('年老的大衛', 10.4, { z: -0.6, face: 'glum' }); return { singer }; }, { dark: 0.1 }); standBy(10.4, { pitch: 15, up: [4, 3.2], lane: 1.2 }); const waves = onUpdate(dt => { if (R() < dt * 9) splash(10.4 + (R() - 0.5) * (P2() ? 10 : 20), -2 - R() * 7, 16, 1.6); }); let surge = 0; onUpdate(dt => { surge -= dt; if (surge < 0) { surge = 2.4; play('bigsplash'); } });
  await tell(5, 7, { '死亡的波浪': () => { quake(0.1, 2.4); play('rumble'); }, '繩索纏繞我': () => { tremble([deep.singer], 0.08); show(['longrope'], 4); play('low'); }, '我在急難中': () => { deep.singer.face('pray'); play('heart'); }, '他從殿中聽了': () => { deep.light = heaven(10.4, { rest: 0.6 }); deep.light.pulse(2.4); play('light'); }, '入了他的耳中': 'harp' }, { endHold: 2.4 }); waves(); await close();
}

async function onTheWingsOfTheWind() {
  // 從海上來的大暴風：黑雲、閃電、煙
  riverside({ ...SKY.storm }, { mood: 'grief', wide: 30, near: 0.8, place: 'judea', reeds: 0, grass: 60 }); const rain = rainfall(), clouds = Array.from({ length: P2() ? 6 : 10 }, (_, index) => new Actor('stormcloud:' + (1 + index % 3), 10.4 + (index - (P2() ? 2.5 : 4.5)) * 3.6, -7 - index % 3 * 1.4, { y: (P2() ? 6 : 4.4) + index % 3 * 1.1, scale: 1.1 + index % 2 * 0.3, sink: 0, shadow: false })), drift = { k: 0.3 }, singer = cast('年老的大衛', 9.4, { z: -0.4, face: 'up' }); clouds.forEach((cloud, index) => { cloud.home = cloud.p.x; onUpdate(() => { cloud.p.x = cloud.home + Math.sin(G.time * drift.k + index) * 1.6; }); }); await arrive(10.4, '走到海邊，看暴風起來', { pitch: 13, up: [4.6, 3.8], lane: 1.4 });
  await tell(8, 10, { '地就搖撼': () => { quake(0.26, 3); play('rumble'); }, '冒煙上騰': () => { smokeColumn(14, -5, { y: 0.4, strength: 1.3, colour: '#4c4650' }); play('low'); }, '連炭也著了': () => { [12.4, 13.6, 15].forEach(x => { const ember = fire(x, -4.6, 0.3, 0.9, 1); later(8, () => bg(tween(2, t => { ember.k = 1 - t; }))); }); play('fire'); }, '有黑雲': () => { rain.fall(0.5, 2); bg(tween(2, t => { clouds.forEach(cloud => { cloud.p.y -= 0.006 * t; }); })); play('wind'); } });
  await tell(11, 13, { '在風的翅膀上': () => { drift.k = 1.2; wind(80, 26); play('wind'); }, '四圍的行宮': () => { bg(tweenEnv({ hemiI: 0.5, keyI: 0.4 }, 2)); }, '光輝': () => { const light = heaven(13.6, { rest: 0.5, width: 0.8 }); light.pulse(2.4); play('light'); } });
  await tell(14, 16, { '從天上打雷': () => { strike(14, 0.3); }, '發出閃電': () => { bolt(12); later(0.8, () => bolt(16)); later(1.7, () => bolt(8.4)); }, '海底就出現': () => { rain.fall(1, 1); play('bigsplash'); for (let i = 0; i < 14; i++) later(i * 0.1, () => splash(4 + i, -4 - i % 3 * 2, 30, 2.4)); quake(0.2, 2); } });
  await tell(17, 20, { '從大水中拉上來': () => { singer.face('pray'); const light = heaven(singer.p.x, { rest: 0.8, width: 0.7 }); light.pulse(2.8); play('light'); }, '比我強盛': 'low', '是我的倚靠': 'heart', '到寬闊之處': () => { rain.fall(0, 2); drift.k = 0.2; clouds.forEach(cloud => bg(tween(5, t => { cloud.home += (cloud.home > 10.4 ? 0.12 : -0.12) * t; }))); bg(tweenEnv({ ...SKY.dawn }, 4)); setMood('light'); play('harp'); }, '因他喜悅我': () => { petals(singer.p.x, 40); play('chime'); } }, { endHold: 2.6 }); await close();
}

async function youAreMyLamp() {
  // 一片黑暗。旅人走到哪裡，那裡的燈就亮起來
  openGround({ ...SKY.deepnight, place: 'salem', hemiI: 0.36, keyI: 0.3 }, { mood: 'still', trees: [], grass: 300, town: 20 }); const singer = cast('年老的大衛', 11.4, { z: -1.4, face: 'side', flip: true }), spots = [3.4, 6, 8.6, 13.4, 16].slice(0, 5), lampsOut = spots.map((x, index) => { const lamp = new Actor('lampstool:out', x, -0.3 + index % 2 * 0.7, { scale: 0.64, edge: '#ffe2a0' }); lamp.k = { k: 0 }; glow(x, 2, lamp.p.z + 1, () => lamp.k.k, { c: '#ffc070', dist: 9, k: 13 }); return lamp; }); let told = false; enter(-1.6, 1.9, -5.6, 26, 3.7, 1.4); await title(S.part);
  bg(tell(21, 28, { '手中的清潔': 'breath', '他的一切典章': 'chime', '以慈愛待他': 'harp', '以清潔待他': 'breath', '你必拯救': 'heart' }, { endHold: 0.4 }).then(() => { told = true; })); let lit = 0;
  await reachEach(lampsOut, '走到燈旁邊，把燈點亮', lamp => { lit += 1; lamp.setArt('lampstool:lit'); bg(tween(0.8, t => { lamp.k.k = t; })); play('chime'); glint(lamp.p.x, 2.4, lamp.p.z, '#ffe2a0', 20); bg(tweenEnv({ hemiI: 0.36 + lit * 0.07, keyI: 0.3 + lit * 0.07 }, 1)); }, 1.4); await until(() => told); look(10.4, [6.1, 10, 8.2], { turn: 'side', up: [3.5, 2.9] }); const lamp = lampFor(singer, { strength: 0 });
  await tell(29, 31, { '你是我的燈': () => { bg(lamp.to(1, 1.4)); singer.named(2.6); singer.face('up'); play('light'); }, '照明我的黑暗': () => { bg(tweenEnv({ ...SKY.dawn }, 4)); const light = heaven(11.4, { rest: 0.6 }); light.pulse(2.4); const city = lights(80); for (let i = 0; i < 60; i++) dot(city, 14 + R() * 12, 1.6 + R() * 2.4, -14, { colour: '#ffd890', size: 0.3, delay: R() * 2 }); play('harp'); }, '跳過牆垣': 'horn', '是煉淨的': 'chime', '他們的盾牌': 'clang' }, { endHold: 2.6 }); await close();
}

async function feetLikeADeer() {
  field({ ...SKY.morning, place: 'highland' }, { x0: -34, w: 110, hill: 1.6, n: 380, fl: 0.24, cr: 0, sun: [0.14, 0.2] }); setMood('light'); const rocks = (P2() ? [[5.8, 0.34], [8.4, 0.44], [11.2, 0.54], [14.2, 0.64]] : [[3.4, 0.5], [7.6, 0.62], [12, 0.78], [16.8, 0.92]]).map(([x, scale], index) => { new Actor('crag:' + (index % 2 ? 'b' : 'a'), x, -4.4 - index * 0.1, { scale: scale * 0.62 }); return { x, y: 0.75 + 152 / 16 * scale * 0.62 - 0.1 }; }), deer = new Beast('doe', -3, -4, { sp: 3 }), singer = cast('年老的大衛', 9.6, { z: -0.9, face: 'up' }); deer.ai = null; await arrive(10.4, '走到高處的山巖下', { up: [4.2, 3.6] });
  const leap = async () => { let fromX = -3, fromY = 0.75; const hop = { y: 0.75 }; const off = onUpdate(() => { deer.p.y = hop.y; }); for (const rock of rocks) { play('step'); const startX = fromX, startY = fromY; await tween(1, t => { deer.p.x = startX + (rock.x - startX) * t; hop.y = startY + (rock.y - startY) * t + Math.sin(t * Math.PI) * 1.3; }); glint(rock.x, rock.y + 0.4, -4, '#ffe2a0', 10); play('chime'); await wait(0.4); fromX = rock.x; fromY = rock.y; } void off; };
  const feet = { foes: [] }; await tell(32, 35, { '誰是磐石呢': () => { rocks.forEach(rock => glint(rock.x, rock.y, -3.8, '#ffe2a0', 16)); play('rumble'); }, '快如母鹿的蹄': () => { bg(leap()); }, '在高處安穩': 'harp', '能開銅弓': () => { const row = pictureRow(['bow'], 10.4, pictureHeight() + 0.2, { size: 2.6 }); row.show(); later(4, () => row.hide()); play('clang'); } });
  await tell(36, 40, { '給我作盾牌': () => { const row = pictureRow(['goldshield'], 10.4, pictureHeight() + 0.2, { size: 2.6 }); row.show(); later(4, () => row.hide()); play('clang'); }, '腳下的地步寬闊': () => { bg(tween(4, t => { rig.half = lerp(rig.half, P2() ? 6.8 : 11, t * 0.04); })); play('light'); }, '我追趕我的仇敵': () => { play('drum'); feet.foes = army('philistine', troopSize(4, 7), P2() ? 11.4 : 12, { spacing: 1, z: -1.6, rows: 2 }); feet.foes.forEach(person => { person.weapon?.drop(); }); retreat(feet.foes, 4, { speed: 0.8 }); }, '束我的腰': 'horn' });
  await tell(41, 43, { '轉背逃跑': () => { play('rumble'); retreat(feet.foes, 24); dustUp(12, 12, 60); }, '他也不應允': 'low', '地上的灰塵': () => { wind(70, 24); play('wind'); } }, { endHold: 2.6 }); void singer; await close();
}

async function amongTheNations() {
  palaceRoof({ ...SKY.dusk }, { mood: 'light', lamps: 30 }); const singer = cast('年老的大衛', 10.4, { z: -1.4, face: 'harp' }), song = harpNotes(singer), nations = [['aramean', 'plum'], ['cushite', 'sun'], ['hiram', 'teal'], ['stranger', 'lilac'], ['ittai', 'moss'], ['stranger', 'crimson'], ['joram', 'sky'], ['orphan', 'ochre']].slice(0, P2() ? 6 : 8), guests = people(nations.map(([kind, garb], index) => [kind, index % 2 ? 24 + index : -4 - index, -0.7 - index % 3 * 0.4, garb]), { sp: 2.6 }); void song; await arrive(10.4, '走上王宮的平頂');
  await tell(44, 46, { '列國的元首': 'horn', '素不認識的民': () => { guests.forEach((person, index) => bg(walkTo(person, index % 2 ? 12 + index * 0.62 : 8.8 - index * 0.62, person.p.z, index % 2 === 1))); play('step'); }, '出他們的營寨': 'low' });
  await tell(47, 49, { '願我的磐石被人稱頌': () => { bg(tweenEnv({ ...SKY.night, hemiI: 1, keyI: 1 }, 4)); const light = singer.light = heaven(10.4, { rest: 0.5 }); light.pulse(2.4); play('light'); }, '為我伸冤': 'chime', '把我舉起': 'harp' });
  await tell(50, 51, { '在外邦中稱謝你': () => { guests.forEach(person => person.face('pray')); play('harp'); petals(10.4, 60); }, '大衛和他的後裔': () => { const heavens = lights(140), count = P2() ? 14 : 24, span = P2() ? 9 : 17, base = pictureHeight() + 0.2; for (let i = 0; i < count; i++) later(i * 0.16, () => { const t = i / (count - 1), x = 10.4 - span / 2 + span * t, y = base + Math.sin(t * 2.6) * 1.8; dot(heavens, x, y, -5, { colour: '#fff0c0', size: 0.4 }); for (let k = 0; k < 4; k++) dot(heavens, x + (R() - 0.5) * 1.4, y + (R() - 0.5) * 1.6, -5, { colour: '#c8d8ff', size: 0.12, delay: 0.2 }); play('star'); }); }, '直到永遠': () => { singer.light.pulse(2.6); play('light'); } }, { endHold: 3.8 }); await close(1.8);
}

export const SCENES = [myRock, onTheWingsOfTheWind, youAreMyLamp, feetLikeADeer, amongTheNations];
