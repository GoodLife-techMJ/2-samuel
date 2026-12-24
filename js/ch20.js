// 撒母耳記下第二十章：示巴吹角，亞比拉的聰明婦人
import { Actor, P2, bg, fade, glow, later, people, play, setMood, tweenEnv } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, sparkle } from './actors.js';
import { standAt } from './town.js';
import { crowdOf, openGround } from './kingdom.js';
import { cedarHall, cedarPorch, davidsGate } from './citadel.js';
import { advance, army, blowHorn, quake, retreat, troopSize } from './battle.js';
import { stoneHall } from './palace.js';

async function everyManToHisTent() {
  openGround({ ...SKY.storm, place: 'jordanbank' }, { mood: 'grief', trees: [[-6, -5.2, 'palm'], [4, -5.6, 'palm'], [22, -5.4, 'palm']] }); const rebel = cast('示巴', 12, { z: -1.2 }), king = cast('大衛王', 7.4, { z: -1.8, face: 'side' }), israel = crowdOf(P2() ? 4 : 8, P2() ? 12.6 : 12.8, { spacing: 0.95, z: -1.4, speed: 2 }), judah = crowdOf(P2() ? 2 : 4, P2() ? 6 : 3.6, { spacing: 1, z: -1.2, kinds: [['man', 'clay'], ['elder', 'ochre'], ['soldier', 'clay']] }); await arrive(10.4, '走到吉甲的人群裡');
  await tell(1, 2, { '名叫示巴': () => rebel.named(2.6), '他吹角': () => { blowHorn(rebel); }, '各回各家去吧': 'drum', '都離開大衛': () => { [rebel, ...israel].forEach((person, index) => later(index * 0.1, () => bg(walkTo(person, person.p.x + 20, person.p.z)))); play('rumble'); }, '緊緊跟隨': () => { judah.forEach(person => bg(walkTo(person, person.p.x + 1.2, person.p.z))); king.face('glum'); play('heart'); } }, { endHold: 0.8 }); await close(1);
  // 第三節：一扇關上的門
  await changeScene(() => { stoneHall({ hemiI: 0.46, keyI: 0.4, hemi: '#a49cb8', key: '#c0b8dc' }, { x1: 28, pillars: [4.4, P2() ? 16.4 : 18.6], lamp: -20, mood: 'still' }); new Actor('shutdoor:shut', 11.4, -3.6, { scale: 1.05 }); new Actor('lampstool', 8.4, -3, { scale: 0.8 }); glow(8.4, 2.7, -1.8, () => 0.7, { c: '#ffb868', dist: 10, k: 14 }); }, { dark: 0.1 }); standBy(10.4);
  await tell(3, 3, { '看守宮殿': 'thud', '如同寡婦被禁': 'low' }, { endHold: 1.8 }); await close(1);
  const hall = await changeScene(() => { cedarPorch(SKY.dawn, { mood: 'hold', throne: 12.6 }); return { king: cast('大衛王', 12.6, { z: -1.3, face: 'side', flip: true }), amasa: cast('亞瑪撒', 9.4, { z: -0.9 }), brother: cast('亞比篩', 7.8, { z: -1.3 }), joab: cast('約押', 6.4, { z: -0.9 }) }; }, { dark: 0.1 }); standBy(10.4);
  await tell(4, 7, { '王對亞瑪撒說': () => { hall.amasa.named(2.4); play('breath'); }, '亞瑪撒就去招聚': () => { bg(walkTo(hall.amasa, -8, -0.9, true)); play('step'); }, '耽延過了': 'low', '大衛對亞比篩說': () => { hall.brother.named(2.4); bg(walkTo(hall.brother, 9.6, -1)); }, '所有的勇士': () => { [hall.joab, hall.brother].forEach(person => { bg(walkTo(person, person.p.x - 18, person.p.z, true)); }); play('horn'); } }, { endHold: 2 }); await close();
}

async function theGreatStone() {
  openGround({ ...SKY.dust, place: 'ridge' }, { mood: 'grief', path: 0.7, trees: [[-8, -5.6, 'olive'], [24, -5.8, 'olive']] }); new Actor('hillrock', 13.4, -3.2, { scale: 0.7 }); const joab = cast('約押', 6.4, { z: -0.9 }), amasa = cast('亞瑪撒', 21, { z: -0.8, flip: true, speed: 2 }), men = army('israel', troopSize(2, 5), P2() ? 4 : 0.6, { spacing: 1, z: -1.5 }); await arrive(10.4, '走到基遍的大磐石'); bg(walkTo(amasa, 11.4, -0.8, true));
  await tell(8, 10, { '亞瑪撒來迎接他們': () => { amasa.named(2.4); play('step'); }, '刀從鞘內掉出來': () => { joab.named(2.2); const blade = new Actor('swordblade', 7.4, -0.5, { scale: 0.4 }); play('clang'); later(3, () => blade.remove()); }, '你好啊': () => { bg(walkTo(joab, 10.2, -0.8)); play('low'); }, '沒有防備': () => { bg(fade(0.95, 0.8)); play('low'); }, '往前追趕': () => { amasa.a.mesh.visible = false; joab.a.mesh.visible = false; men.forEach(person => { person.p.x -= 2; }); bg(tweenEnv({ ...SKY.dusk }, 0.1)); bg(fade(0, 2)); setMood('still'); } }, { endHold: 1 });
  // 路旁田間，一塊蓋起來的布
  new Actor('bier', 8.4, -2.4, { scale: 0.62 }); const youth = people([['youth', 10.4, -1.7, 'moss']])[0]; youth.face('side', true);
  await tell(11, 13, { '就當跟隨約押去': 'breath', '用衣服遮蓋': 'low', '眾民就都跟隨': () => { advance(men, 24, { speed: 2 }); youth.face('glum'); } }, { endHold: 2.6 }); await close();
}

async function aWiseWoman() {
  davidsGate({ ...SKY.gold, place: 'highland' }, { centre: 12 }); setMood('hold'); const joab = cast('約押', 7.6, { z: -0.9 }), men = army('israel', troopSize(3, 6), P2() ? 5 : 1.6, { spacing: 1, z: -1.4 }), woman = cast('聰明婦人', 10.4, { z: -5.7, face: 'down' }); standAt(woman, 3.1); new Actor('rubblewall', 15.6, -3, { scale: 0.7 }); await arrive(10.4, '走到亞比拉的城下', { up: [4, 3.4] });
  await tell(14, 17, { '對著城築壘': () => { play('dig'); later(1.4, () => play('dig')); }, '用錘撞城': () => { play('thud'); quake(0.14, 0.8); later(1.2, () => { play('thud'); quake(0.14, 0.8); }); }, '從城上呼叫': () => { woman.named(3); play('chime'); }, '約押就近前來': () => { bg(walkTo(joab, 9.6, -1)); later(1, () => joab.face('up')); }, '「我聽。」': () => { joab.named(2); play('breath'); } });
  await tell(18, 19, { '當先在亞比拉求問': 'chime', '和平、忠厚的': () => { const light = heaven(10.4, { rest: 0.5 }); light.pulse(2); play('harp'); }, '吞滅耶和華的產業': 'low' });
  await tell(20, 22, { '決不吞滅毀壞': () => { play('breath'); }, '舉手攻擊大衛王': 'drum', '婦人就憑她的智慧': () => { bg(fade(0.9, 1.4)); play('low'); }, '約押吹角': () => { woman.face('glum'); bg(tweenEnv({ ...SKY.dusk }, 0.1)); bg(fade(0, 1.8)); blowHorn(joab); later(1.6, () => { retreat(men, -22, { speed: 2 }); bg(walkTo(joab, -8, -1, true)); }); } }, { endHold: 3 }); await close();
}

async function theirOffices() {
  cedarHall({ mood: 'city' }); const officers = [['約押', 7], ['比拿雅', 8.3], ['書記', 9.6], ['撒督', 10.9], ['亞比亞他', 12.2], ['祭司', 13.5]].map(([name, x], index) => cast(name, x, { z: -1.2 - index % 2 * 0.5, face: 'down' })); await arrive(10.4, '走進大衛的宮');
  const call = index => { officers[index].named(2.6); play('chime'); sparkle(officers[index], '#ffe2a0', 12, 1.4); }; await tell(23, 26, { '全軍的元帥': () => call(0), '比拿雅統轄': () => call(1), '示法作書記': () => call(2), '撒督和亞比亞他': () => { call(3); later(0.8, () => call(4)); }, '大衛的宰相': () => { play('harp'); sparkle(officers[5], '#ffe2a0', 16, 1.4); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [everyManToHisTent, theGreatStone, aWiseWoman, theirOffices];
