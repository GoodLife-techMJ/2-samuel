// 撒母耳記下第一章：大衛聽見掃羅和約拿單死了，作哀歌
import { P2, bg, dustUp, fade, later, people, play, setMood, tweenEnv } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse, pictureHeight, pictureRow } from './visions.js';
import { cast } from './actors.js';
import { bonfire } from './town.js';
import { dot, lights } from './handy.js';
import { crowdOf, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { burntCity } from './wild.js';
import { tentsBehind } from './gathering.js';

async function manFromTheCamp() {
  burntCity({ ...SKY.dusk }, { mood: 'grief' }); tentsBehind(12, { count: 4 }); const chief = cast('大衛', 11.4, { garb: 'ochre', z: -1, face: 'side', flip: true }), men = people([['soldier', 13, -1.6, 'ash'], ['youth', 14.1, -1.1, 'moss'], ['soldier', 15.2, -1.7, 'clay']], { sp: 2.2 }), runner = cast('亞瑪力人', -6, { z: -0.8, speed: 3, label: '報信的人' }); men.forEach(person => person.face('side', true)); await arrive(10.4, '走進洗革拉，大衛的營');
  await tell(1, 4, { '住了兩天': 'wind', '衣服撕裂': () => { bg(walkTo(runner, 9.4, -0.8)); runner.named(3); play('step'); dustUp(4, 5, 20); }, '伏地叩拜': () => { runner.face('bow'); play('low'); }, '你從哪裡來': () => { chief.named(2.2); play('breath'); }, '百姓從陣上逃跑': () => { runner.face('glum'); bg(tweenEnv({ ...SKY.ember }, 4)); play('drum'); }, '約拿單也死了': () => { chief.face('glum'); play('low'); setMood('still'); } }, { endHold: 1.4 });
  await tell(5, 10, { '基利波山': () => { glimpse('human:saulking:glum:purple', 10.4, pictureHeight(), { size: 2.4, seconds: 3.4 }); play('wind'); }, '戰車、馬兵': () => { play('rumble'); }, '我是亞瑪力人': 'low', '我的生命尚存': 'breath', '頭上的冠冕': () => { const row = pictureRow(['crown', 'armlet'], 10.4, pictureHeight(), { size: 1.8 }); row.show(); later(4, () => row.hide()); play('clang'); } }, { endHold: 2 }); await close();
}

async function tornClothes() {
  burntCity({ ...SKY.night }, { mood: 'still' }); bonfire(6.4, -2.6, 0.7); const chief = cast('大衛', 10.4, { garb: 'ochre', z: -1, face: 'glum' }), men = crowdOf(P2() ? 5 : 8, P2() ? 7.6 : 5.6, { kinds: [['soldier', 'ash'], ['youth', 'moss'], ['father', 'clay'], ['soldier', 'ochre']], spacing: P2() ? 1.4 : 1.4, z: -1.9 }); men.forEach(person => person.face('glum')); await arrive(10.4, '走近大衛和跟隨他的人');
  await tell(11, 12, { '撕裂衣服': () => { play('crack'); chief.wear('sack'); men.forEach(person => person.wear('sack')); }, '悲哀哭號': () => { weep(chief, 9); men.forEach((person, index) => { person.face(index % 2 ? 'bow' : 'glum'); weep(person, 7); }); play('flute'); }, '倒在刀下': 'low' }, { endHold: 1 }); const runner = cast('亞瑪力人', 4, { z: -0.7, label: '報信的人' }); bg(walkTo(runner, 7.6, -0.7));
  await tell(13, 16, { '你是哪裡的人': () => { chief.face('side', true); play('breath'); }, '怎麼不畏懼': () => { runner.face('glum'); play('drum'); }, '你去殺他吧': () => { bg(fade(0.92, 1.4)); play('low'); }, '歸到自己的頭上': 'drum', '把他殺了': () => { runner.a.mesh.visible = false; bg(fade(0, 2.4)); play('wind'); } }, { endHold: 2.4 }); await close();
}

async function songOfTheBow() {
  openGround({ ...SKY.dusk, place: 'jezreel' }, { mood: 'still', trees: [[-7, -5.6, 'olive'], [23, -5.8, 'olive']], grass: 460 }); const singer = cast('大衛', 10.4, { garb: 'sack', z: -1, face: 'harp' }), folk = crowdOf(P2() ? 4 : 8, P2() ? 6.8 : 4.6, { spacing: P2() ? 2.2 : 1.6, z: -2.2 }), song = harpNotes(singer), stars2 = lights(120), high = pictureHeight() + 0.3; folk.forEach(person => person.face('glum')); await arrive(10.4, '走到大衛身邊，聽他唱');
  // 掃羅和約拿單：兩張用星星圍起來的圖
  const show = (names, seconds = 4, options = {}) => { const row = pictureRow(names, 10.4, high, { size: 2.2, ...options }); row.show(); later(seconds, () => row.hide()); };
  await tell(17, 20, { '作哀歌': () => { singer.named(2.6); play('harp'); }, '弓歌': () => show(['bow'], 4, { size: 2.6 }), '大英雄何竟死亡': () => { bg(tweenEnv({ ...SKY.night }, 8)); play('flute'); }, '不要在迦特報告': 'low' });
  await tell(21, 24, { '沒有雨露': () => { play('wind'); show(['hillrock'], 3.6, { size: 2.4 }); }, '掃羅的盾牌': () => { show(['bigshield'], 3.6); play('clang'); }, '約拿單的弓箭': () => { show(['bow', 'swordblade'], 3.6); play('harp'); }, '死時也不分離': () => { show(['human:saulking:down:purple', 'human:jonathan:down:sky'], 15, { size: 2.8 }); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.28; dot(stars2, 10.4 + Math.cos(a) * (P2() ? 3 : 3.4), high + 0.1 + Math.sin(a) * 1.7, -3, { colour: '#ffe2a0', size: 0.14, delay: i * 0.05 }); } play('light'); }, '比鷹更快': () => { play('wind'); }, '黃金的妝飾': 'chime' });
  await tell(25, 27, { '約拿單何竟': () => { show(['human:jonathan:down:sky'], 9, { size: 2.8 }); play('flute'); }, '我為你悲傷': () => {  singer.face('glum'); song.k = 0; weep(singer, 10); play('heart'); }, '戰具何竟滅沒': () => { show(['bow'], 5.4, { size: 2 }); play('low'); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [manFromTheCamp, tornClothes, songOfTheBow];
