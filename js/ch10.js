// 撒母耳記下第十章：亞捫王羞辱大衛的使者，亞蘭人敗退
import { Actor, P2, bg, people, play, tally, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { advance, army, quake, retreat, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function comfortRefused() {
  stoneHall({ hemiI: 0.84, keyI: 0.8 }, { x1: 28, pillars: [5.2, P2() ? 16 : 18.6], lamp: 12, mood: 'hold' }); new Actor('throne', 12.6, -3, { scale: 1 }); const king = cast('哈嫩', 12.6, { z: -2.2, face: 'side', flip: true }), chiefs = people([['stranger', 14.4, -1.6, 'plum'], ['stranger', 15.6, -1.2, 'teal']]), envoys = people([['elder', 3, -0.9, 'wool'], ['messenger', 1.8, -1.3, 'clay'], ['elder', 0.6, -0.9, 'ash']], { sp: 2 }); chiefs.forEach(person => person.face('side', true)); await arrive(10.4, '走進亞捫王的宮'); envoys.forEach((person, index) => bg(walkTo(person, 9.8 - index * 1.1, person.p.z)));
  await tell(1, 3, { '亞捫人的王死了': 'low', '他兒子哈嫩': () => king.named(2.4), '安慰他': () => { envoys.forEach(person => person.face('bow')); play('harp'); }, '尊敬你父親嗎': () => { chiefs[0].face('side', true); play('drum'); }, '詳察窺探': () => { king.face('side', true); play('low'); envoys.forEach(person => person.face('glum')); } }, { endHold: 0.8 }); await close(1);
  const out = await changeScene(() => { openGround({ ...SKY.dusk, place: 'jordanbank' }, { mood: 'grief', path: 0.7, trees: [[4, -4.6, 'palm'], [16, -5, 'palm'], [-6, -5.4, 'palm']], town: 20 }); const men = people([['elder', 1, -0.9, 'sack'], ['messenger', -0.2, -1.3, 'sack'], ['elder', -1.4, -0.9, 'sack']], { sp: 1.2 }); const runner = people([['messenger', 22, -0.6, 'moss']], { sp: 3.4 })[0]; return { men, runner }; }, { dark: 0.1 }); standBy(10.4); out.men.forEach((person, index) => bg(walkTo(person, 11 - index * 1.2, person.p.z).then(() => person.face('glum'))));
  await tell(4, 5, { '剃去一半': () => { play('crack'); }, '甚覺羞恥': () => { out.men.forEach(person => person.face('glum')); play('flute'); bg(walkTo(out.runner, 12.8, -0.8, true)); }, '住在耶利哥': () => { out.men.forEach(person => person.face('sit')); play('harp'); const light = heaven(10, { rest: 0.3 }); light.pulse(1.4); } }, { endHold: 2.4 }); await close();
}

async function twoFronts() {
  openGround({ ...SKY.dust, place: 'gilead' }, { mood: 'hold', width: 130, trees: [[-9, -5.8, 'oak'], [28, -5.8, 'oak']] }); const left = army('philistine', troopSize(3, 6), P2() ? 3.4 : -1, { spacing: 1, z: -1.4, rows: 2, garb: 'plum' }), right = army('philistine', troopSize(3, 6), P2() ? 14.2 : 15.2, { spacing: 1, z: -1.4, rows: 2, faceLeft: true }), men = army('israel', troopSize(3, 5), P2() ? 9 : 8.4, { spacing: 1, z: -1.8 }), joab = cast('約押', 10.8, { z: -0.8 }), brother = cast('亞比篩', 9.4, { z: -0.8, flip: true }); await arrive(10.4, '走到兩隊兵的中間', { mark: 7 });
  await tell(6, 8, { '招募': () => { bg(tally('招募', 0, 33000, '人', 1.6)); play('drum'); }, '統帶勇猛的全軍': 'horn', '另在郊野擺陣': () => { play('rumble'); quake(0.1, 1); } });
  await tell(9, 12, { '前後擺陣': () => { joab.named(2.4); play('drum'); }, '其餘的兵交與': () => { brother.named(2.4); }, '你就來幫助我': () => { brother.face('side'); joab.face('side', true); play('heart'); }, '當剛強': () => { men.forEach((person, index) => person.face('side', index % 2 === 0)); play('horn'); }, '憑他的意旨而行': () => { const light = heaven(10.2, { rest: 0.6 }); light.pulse(2.2); play('light'); } }, { endHold: 2.2 });
  await tell(13, 14, { '亞蘭人在約押面前逃跑': () => { retreat(right, 24); joab.face('side'); advance(men, 6, { speed: 4 }); play('horn'); quake(0.16, 1.4); }, '亞捫人見': () => { retreat(left, -24); play('rumble'); }, '回耶路撒冷去了': 'chime' }, { endHold: 2 }); void left; await close();
}

async function atHelam() {
  openGround({ ...SKY.noon, place: 'goodland' }, { mood: 'hold', width: 130, trees: [[-8, -5.6, 'oak'], [24, -5.8, 'oak']] }); const foes = army('philistine', troopSize(5, 10), 12.4, { faceLeft: true, spacing: 1, z: -1.7, rows: 3 }), king = cast('大衛王', 6.4, { z: -0.8, garb: 'armour', speed: 3 }), men = army('israel', troopSize(3, 7), P2() ? 3.6 : -1, { spacing: 1, z: -1.4 }); await arrive(10.4, '走到希蘭');
  await tell(15, 17, { '就又聚集': 'drum', '大河那邊': () => { play('rumble'); }, '聚集以色列眾人': () => { king.named(2.4); play('horn'); }, '迎著大衛擺陣': () => { play('drum'); quake(0.1, 1); } });
  await tell(18, 19, { '在以色列人面前逃跑': () => { bg(walkTo(king, 10)); advance(men, 9, { speed: 4 }); retreat(foes, 26); play('horn'); quake(0.2, 1.8); }, '與以色列人和好': () => { play('chime'); bg(tweenEnv({ ...SKY.dusk }, 4)); men.forEach(person => person.weapon?.drop()); }, '不敢再幫助亞捫人': 'low' }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [comfortRefused, twoFronts, atHelam];
