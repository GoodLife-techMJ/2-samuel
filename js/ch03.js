// 撒母耳記下第三章：押尼珥歸向大衛，約押在城門殺了他
import { Actor, P2, bg, fade, later, onUpdate, people, play, setMood, tweenEnv } from './kit.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, sparkle } from './actors.js';
import { home, village } from './town.js';
import { baggage, crowdOf, openGround } from './kingdom.js';
import { gateTower } from './citadel.js';
import { mounted, quake } from './battle.js';
import { stoneHall } from './palace.js';

async function strongerAndWeaker() {
  village({ ...SKY.morning, place: 'hebron' }, { start: 3, houses: 6, well: 18 }); setMood('land'); const chief = cast('大衛王', 10.4, { z: -1, face: 'down' }), mothers = [['亞希暖', 7.4], ['亞比該', 8.8]].map(([name, x]) => cast(name, x, { z: -1.6, face: 'down' })), kids = people([['prince', 7.4, -0.6, 'clay', 0.72], ['princeb', 8.8, -0.6, 'teal', 0.72], ['absalom', 12, -0.6, 'crimson', 0.72], ['prince', 13.1, -0.9, 'moss', 0.66], ['princeb', 14.1, -0.6, 'sun', 0.6], ['prince', 15, -0.9, 'sky', 0.56]].slice(0, P2() ? 5 : 6)); void mothers; kids.forEach(person => person.face('down')); await arrive(10.4, '走到希伯崙，大衛的家');
  await tell(1, 5, { '日見強盛': () => { chief.named(2.2); const light = heaven(10.4, { rest: 0.4 }); light.pulse(1.6); }, '長子暗嫩': () => { sparkle(kids[0], '#ffe2a0', 14); play('chime'); }, '次子基利押': () => { sparkle(kids[1], '#ffe2a0', 14); play('chime'); }, '三子押沙龍': () => { sparkle(kids[2], '#ffe2a0', 20); play('harp'); }, '四子': 'chime', '六子以特念': 'chime' }, { endHold: 0.6 }); await close(0.9);
  const hall = await changeScene(() => { stoneHall({ hemiI: 0.72, keyI: 0.7 }, { x1: 28, pillars: [5.2, P2() ? 16 : 18.6], lamp: 12, mood: 'grief' }); new Actor('throne', 12.4, -3, { scale: 0.94 }); return { young: cast('伊施波設', 12.4, { z: -2.3, face: 'side', flip: true }), general: cast('押尼珥', 9, { z: -1 }), aides: people([['servant', 14.6, -1.8, 'ash']]) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(6, 8, { '大有權勢': () => { hall.general.named(2.4); play('drum'); }, '伊施波設對押尼珥說': () => { hall.young.named(2.4); play('breath'); }, '甚發怒': () => { hall.general.face('side'); tremble([hall.general], 0.1); play('drum'); quake(0.1, 0.8); }, '責備我嗎': 'low' });
  await tell(9, 11, { '廢去掃羅的位': () => { glimpse('throne', 10.4, pictureHeight() - 0.2, { size: 2, seconds: 3 }); play('low'); }, '從但直到別是巴': 'horn', '不敢回答一句': () => { hall.young.face('glum'); tremble([hall.young], 0.08); bg(walkTo(hall.general, -6, -1, true)); play('step'); } }, { endHold: 2.2 }); await close();
}

async function bringMichal() {
  village({ ...SKY.noon, place: 'hebron' }, { start: 3, houses: 6, well: 18 }); setMood('hold'); const chief = cast('大衛王', 11.4, { z: -1, flip: true }), envoy = people([['messenger', 2, -0.8, 'ash']], { sp: 3.4 })[0]; await arrive(10.4, '走到大衛那裡'); bg(walkTo(envoy, 9.4, -0.8));
  await tell(12, 14, { '你與我立約': () => { play('breath'); }, '「好！我與你': () => { chief.named(2.2); play('chime'); }, '女兒米甲帶來': () => { glimpse('human:michal:down:sun', 10.4, pictureHeight(), { size: 2.4, seconds: 4 }); play('harp'); }, '我的妻米甲歸還我': 'drum' }, { endHold: 0.6 }); await close(0.9);
  const road = await changeScene(() => { openGround({ ...SKY.dusk, place: 'ridge' }, { mood: 'grief', path: 0.7, town: 19 }); const lady = mounted('michal', 'sun', 9, -1, { sp: 1 }), general = cast('押尼珥', 11.2, { z: -0.8, speed: 1 }), husband = cast('僕人', 6, { z: -0.9, label: '帕鐵', garb: 'ochre', speed: 1 }), guards = people([['soldier', 12.4, -1.5, 'ash'], ['soldier', 13.4, -1.1, 'plum']], { sp: 1 }); husband.kind = 'father'; husband.face('glum'); return { lady, general, husband, guards }; }, { dark: 0.1 }); standBy(10.4); const onward = distance => { bg(road.lady.go(road.lady.p.x + distance)); [road.general, road.husband, ...road.guards].forEach(person => bg(walkTo(person, person.p.x + distance, person.p.z))); };
  await tell(15, 16, { '丈夫帕鐵那裡': () => { road.husband.named(2.4); onward(1.4); play('step'); }, '一面走一面哭': () => { weep(road.husband, 12); play('flute'); }, '你回去吧': () => { road.general.named(2); road.general.face('side', true); play('drum'); }, '就回去了': () => { road.husband.face('glum'); later(1, () => bg(walkTo(road.husband, -6, -0.9, true))); later(1.6, () => onward(14)); } }, { endHold: 3 }); await close();
}

async function aCovenant() {
  openGround({ ...SKY.gold }, { mood: 'hold', town: -9 }); const general = cast('押尼珥', 9, { z: -1 }), elders = people([['elder', 10.8, -1.2, 'wool'], ['judge', 11.8, -0.8, 'ash'], ['elder', 12.8, -1.3, 'clay'], ['judge', 13.8, -0.9, 'moss']]); elders.forEach(person => person.face('side', true)); await arrive(10.4, '走到押尼珥和長老那裡');
  await tell(17, 19, { '從前你們願意': () => { general.named(2.4); play('breath'); }, '照心願而行': 'chime', '我僕人大衛的手': () => { const light = heaven(10.4, { rest: 0.4 }); light.pulse(1.7); play('harp'); } }, { endHold: 0.6 }); await close(0.9);
  const feast = await changeScene(() => { const made = home({}, { centre: 10.6, family: false, lamps: [4, 16] }); setMood('light'); return { made, chief: cast('大衛王', 11.8, { z: -2.4, face: 'sit' }), general: cast('押尼珥', 9.6, { z: -2.4, face: 'sit' }), guests: people([['soldier', 8, -2.3, 'plum'], ['soldier', 13.4, -2.3, 'ash'], ['youth', 7, -1.4, 'moss'], ['soldier', 14.4, -1.5, 'clay']]) }; }, { dark: 0.1 }); feast.guests.forEach(person => person.face('sit')); standBy(10.4);
  await tell(20, 21, { '設擺筵席': () => { feast.chief.named(2.2); feast.general.named(2.2); play('flute'); }, '來見我主我王': () => { feast.general.face('side'); bg(walkTo(feast.general, 9.2, -0.8)); play('horn'); }, '平平安安地去了': () => { bg(walkTo(feast.general, 26, -0.7)); play('step'); play('harp'); } }, { endHold: 2.4 }); await close();
}

async function insideTheGate() {
  stoneHall({}, { x1: 28, pillars: [5.2, P2() ? 16 : 18.6], lamp: 12, mood: 'hold' }); new Actor('throne', 12.4, -3, { scale: 1 }); const chief = cast('大衛王', 12.4, { z: -2.3, face: 'side', flip: true }), joab = cast('約押', 1, { z: -0.9, speed: 3.4 }); baggage(6.4, { count: 5, spread: 1.6, z: -2.4 }); await arrive(10.4, '走進大衛的廳'); bg(walkTo(joab, 9.6, -0.9));
  await tell(22, 25, { '許多的掠物': () => { joab.named(2.4); play('step'); }, '你這是做甚麼呢': () => { joab.face('side'); tremble([joab], 0.06); play('drum'); }, '是要誆哄你': 'low', '你的出入': () => { chief.face('down'); play('breath'); } }, { endHold: 0.8 }); await close(0.9);
  const gate = await changeScene(() => { gateTower({ ...SKY.dusk }, { centre: 11.4, place: 'hebron', mood: 'grief' }); return { joab: cast('約押', 9.4, { z: -0.9 }), general: cast('押尼珥', 21, { z: -0.8, flip: true, speed: 2 }), brother: cast('亞比篩', 7.8, { z: -1.4 }) }; }, { dark: 0.1 }); standBy(10.4); bg(walkTo(gate.general, 12.4, -0.8, true));
  await tell(26, 27, { '在西拉井追上': 'step', '大衛卻不知道': 'low', '城門的甕洞': () => { gate.joab.named(2); bg(walkTo(gate.joab, 11, -2.6)); bg(walkTo(gate.general, 12, -2.6, true)); play('step'); }, '刺透他的肚腹': () => { bg(fade(0.94, 0.8)); play('thud'); later(2.2, () => { gate.general.a.mesh.visible = false; gate.joab.face('down'); bg(tweenEnv({ ...SKY.night }, 0.1)); bg(fade(0, 1.8)); }); }, '他兄弟亞撒黑的仇': () => { play('low'); setMood('still'); } }, { endHold: 1.6 });
  const grieved = cast('大衛王', -4, { z: -0.4, speed: 2.4 }); bg(walkTo(grieved, 8.4, -0.4));
  await tell(28, 30, { '永不歸我': () => { grieved.named(2.4); grieved.face('glum'); play('drum'); }, '歸到約押頭上': () => { gate.joab.face('glum'); play('low'); }, '殺了他們的兄弟亞撒黑': 'breath' }, { endHold: 2.4 }); await close();
}

async function besideTheTomb() {
  openGround({ ...SKY.ember, place: 'hebron' }, { mood: 'still', town: 19 }); new Actor('cave', 14.4, -4.4, { scale: 0.5 }); const bearers = people([['soldier', 6, -0.9, 'sack'], ['soldier', 8, -0.9, 'sack'], ['soldier', 6, -1.7, 'sack'], ['soldier', 8, -1.7, 'sack']], { sp: 1.1 }), bier = new Actor('bier', 7, -1.3, { scale: 0.7, sink: 0, shadow: false }), king = cast('大衛王', 4.4, { z: -1, garb: 'sack', speed: 1.1, face: 'glum' }), folk = crowdOf(P2() ? 3 : 6, P2() ? 0.4 : -2, { kinds: [['father', 'sack'], ['mother', 'sack'], ['elder', 'sack'], ['youth', 'sack']], spacing: 1, z: -1.4, speed: 1.1 }); onUpdate(() => bier.p.set((bearers[0].p.x + bearers[1].p.x) / 2, 1.5, -1.3)); await arrive(10.4, '走在送葬的人旁邊');
  await tell(31, 34, { '腰束麻布': () => { king.named(2.4); [...bearers, king, ...folk].forEach(person => bg(walkTo(person, person.p.x + 5, person.p.z))); play('drum'); }, '放聲而哭': () => { king.face('glum'); weep(king, 9); folk.forEach(person => weep(person, 6)); play('flute'); }, '為押尼珥舉哀': 'harp', '又為押尼珥哀哭': 'low' });
  await tell(35, 37, { '勸大衛吃飯': () => { glimpse('bread', 10.4, pictureHeight(), { size: 1.6, seconds: 2.8 }); play('breath'); }, '日頭未落以前': () => { bg(tweenEnv({ ...SKY.night }, 7)); }, '就都喜悅': 'chime', '並非出於王意': 'harp' });
  await tell(38, 39, { '大丈夫嗎': () => { king.face('side'); play('low'); }, '今日還是軟弱': () => { king.face('glum'); play('heart'); }, '報應他': () => { const light = heaven(king.p.x, { rest: 0.4 }); light.pulse(1.5); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [strongerAndWeaker, bringMichal, aCovenant, insideTheGate, besideTheTomb];
