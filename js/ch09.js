// 撒母耳記下第九章：米非波設常與王同席吃飯
import { Actor, P2, bg, later, people, petals, play, setMood, tally } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { callOut, cast, heaven, holding, sparkle } from './actors.js';
import { standAt, village } from './town.js';
import { cedarHall, cedarPorch, lentilRows } from './citadel.js';

async function isThereAnyoneLeft() {
  cedarPorch(SKY.gold, { throne: 12.4, hang: [8.4] }); const king = cast('大衛王', 12.4, { z: -1.3, face: 'sit' }), servant = people([['servant', 14.6, -1.6, 'ash']])[0], steward = cast('洗巴', 1, { z: -0.9, speed: 2 }); servant.face('side', true); await arrive(10.4, '走進大衛的宮'); 
  await tell(1, 4, { '還有剩下的人沒有': () => { king.named(2.2); glimpse('human:jonathan:down:sky', 10.4, pictureHeight() + 0.2, { size: 2.4, seconds: 4.6 }); play('harp'); }, '名叫洗巴': () => { bg(walkTo(steward, 9.4, -0.9)); steward.named(3); play('step'); }, '「僕人是。」': () => { steward.face('bow'); }, '是瘸腿的': () => { steward.face('side'); glimpse('crutch', 10.4, pictureHeight(), { size: 1.8, seconds: 3.4 }); play('low'); }, '他在哪裡': 'breath', '羅‧底巴': 'chime' }, { endHold: 1.4 }); await close();
}

async function doNotBeAfraid() {
  cedarHall({ mood: 'hold' }); const king = cast('大衛王', 13.4, { z: -1.4, flip: true }), lame = cast('米非波設', 3, { z: -0.9, speed: 0.9 }), crutch2 = holding(lame, 'crutch', { dx: 0.36, dy: -0.06, scale: 0.62 }), helper = people([['servant', 1.8, -1.3, 'ash']], { sp: 0.9 })[0]; await arrive(10.4, '走到米非波設身邊', { mark: 5 }); bg(walkTo(lame, 10, -0.9)); bg(walkTo(helper, 8.6, -1.3));
  await tell(5, 6, { '召了他來': 'step', '伏地叩拜': () => { crutch2.drop?.(); lame.face('bow'); play('low'); }, '「米非波設！」': () => { king.named(2); play('heart'); }, '「僕人在此。」': () => lame.named(2.4) });
  await tell(7, 8, { '「你不要懼怕': () => { bg(walkTo(king, 11.6, -1, true)); play('harp'); }, '你父親約拿單': () => { glimpse('human:jonathan:down:sky', 10.4, pictureHeight() + 0.2, { size: 2.4, seconds: 4 }); }, '你祖父掃羅的一切田地': () => { const row = pictureRow(['sheaf:1', 'grapes', 'olives'], 10.4, pictureHeight(), { size: 1.7 }); row.show(); later(4, () => row.hide()); play('chime'); }, '常與我同席吃飯': () => { lame.face('sit'); const light = heaven(10.8, { rest: 0.5 }); light.pulse(2); play('light'); }, '死狗一般': () => { lame.face('bow'); weep(lame, 6); play('flute'); } }, { endHold: 2.4 }); await close();
}

async function atTheKingsTable() {
  village({ ...SKY.harvest, place: 'ridge' }, { start: 12, houses: 3, well: null }); setMood('land'); lentilRows(-2, 11.6, { z: -3, rows: 2 }); const steward = cast('洗巴', 9.4, { z: -1 }), workers = people(Array.from({ length: P2() ? 4 : 8 }, (_, index) => [['youth', 'servant', 'father', 'youth'][index % 4], (P2() ? 5.8 : 2.4) + index * (P2() ? 2.6 : 1.7) + (index > 1 ? 1.2 : 0), -1.7 - index % 2 * 0.5, ['moss', 'clay', 'ochre', 'teal'][index % 4]])); workers.forEach((person, index) => index % 2 ? person.face('dig') : holding(person, 'sheaf:' + (1 + index % 3), { dx: 0.4, dy: 0.1, scale: 0.4 })); await arrive(10.4, '走到掃羅家的田地');
  await tell(9, 10, { '掃羅的僕人洗巴': () => steward.named(2.4), '耕種田地': () => { play('dig'); }, '十五個兒子': () => { bg(tally('洗巴有', 0, 15, '個兒子', 1.2)); play('chime'); } }, { endHold: 0.6 }); await close(0.9);
  const table = await changeScene(() => { cedarHall({ mood: 'light', throne: null }); new Actor('longtable', 10.9, -1.6, { scale: P2() ? 0.72 : 0.96 }); const king = cast('大衛王', 10.4, { z: -2.5, face: 'sit' }), sons = people([['prince', 8.4, -2.4, 'clay'], ['absalom', 7.2, -2.4, 'crimson'], ['princeb', 13.6, -2.4, 'teal'], ['prince', 14.8, -2.4, 'moss']]), lame = cast('米非波設', 12.2, { z: -2.4, face: 'sit' }), child = people([['boy', 14.4, -0.7, 'sun', 0.7]])[0]; sons.forEach(person => person.face('sit')); [king, lame, ...sons].forEach(person => standAt(person, P2() ? 1.8 : 2.1)); new Actor('crutch', 15.4, -0.9, { scale: 0.62 }); return { king, sons, lame, child }; }, { dark: 0.1 }); standBy(10.4);
  await tell(11, 13, { '王的兒子一樣': () => { table.king.named(2); table.lame.named(2.4); play('flute'); const light = heaven(12.2, { rest: 0.4 }); light.pulse(1.8); }, '名叫米迦': () => { callOut(table.child, '米迦', 2.4); sparkle(table.child, '#ffe2a0', 14, 0.7); play('chime'); }, '常與王同席吃飯': () => { play('harp'); petals(11, 24); }, '兩腿都是瘸的': 'heart' }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [isThereAnyoneLeft, doNotBeAfraid, atTheKingsTable];
