// 撒母耳記下第十八章：以法蓮的樹林，「我兒押沙龍」
import { Actor, Beast, P2, bg, dustUp, fade, later, me, people, play, presence, release, setMood, tweenEnv, wind } from './kit.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell, walkAndListen } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast } from './actors.js';
import { standAt } from './town.js';
import { openGround } from './kingdom.js';
import { ephraimForest, gateTower } from './citadel.js';
import { advance, army, clash, quake, retreat, scatter, troopSize } from './battle.js';

async function dealGentlyWithHim() {
  gateTower({ ...SKY.dawn }, { centre: 9, mood: 'hold' }); const king = cast('大衛王', 9.6, { z: -1.4, face: 'down' }), generals = [cast('約押', 11.6, { z: -0.9, flip: true }), cast('亞比篩', 12.8, { z: -1.2, flip: true }), cast('以太', 14, { z: -0.9, flip: true })], troops = [army('israel', troopSize(3, 5), P2() ? 5.4 : 3.4, { spacing: 1, z: -1.6, speed: 2 }), army('israel', troopSize(2, 4), P2() ? 3 : -2, { spacing: 1, z: -1.2, speed: 2 })]; await arrive(10.4, '走到瑪哈念的城門');
  await tell(1, 4, { '數點': () => { king.named(2.2); play('drum'); }, '分為三隊': () => { generals.forEach((person, index) => later(index * 0.6, () => { person.named(2.2); play('chime'); })); }, '一人強似我們萬人': 'heart', '我就怎樣行': 'breath', '挨次出去了': () => { troops.forEach(group => advance(group, 24, { speed: 1.8 })); } });
  await tell(5, 5, { '寬待那少年人': () => { king.face('side'); generals.forEach(person => person.face('bow')); play('heart'); glimpse('human:absalom:down:crimson', 10.4, pictureHeight() + 0.2, { size: 2.4, seconds: 4.6 }); play('flute'); }, '兵都聽見了': 'low' }, { endHold: 2.4 }); await close();
}

async function inTheForest() {
  ephraimForest({}); const men = army('israel', troopSize(3, 6), P2() ? 6.4 : 4, { spacing: 1.1, z: -1.3 }), foes = army('philistine', troopSize(3, 5), 14, { spacing: 1, z: -1.4, faceLeft: true, garb: 'crimson' }); await arrive(10.4, '走進以法蓮的樹林');
  await tell(6, 8, { '在以法蓮樹林裡交戰': () => { play('horn'); clash(11, { width: 9 }); }, '敗在大衛的僕人面前': () => { retreat(foes, 22); advance(men, 5, { speed: 3 }); play('low'); }, '死於樹林的': () => { play('wind'); wind(60, 22); quake(0.08, 2); } });
  // 只看見一匹沒有人騎的騾子從樹下跑出來
  const mule = new Beast('donkey', 13, -3, { sp: 4, flip: true }); mule.a.mesh.visible = false; await tell(9, 10, { '押沙龍騎著騾子': () => { play('step'); }, '被樹枝繞住': () => { play('wind'); wind(70, 22); bg(fade(0.6, 0.8)); }, '騾子便離他去了': () => { mule.a.mesh.visible = true; bg(mule.go(-14, -1.2)); bg(fade(0, 1.4)); play('rumble'); setMood('grief'); }, '告訴約押說': 'breath' }, { endHold: 0.6 }); men.forEach(person => { person.a.mesh.visible = false; person.weapon?.drop(); }); const joab = cast('約押', 9, { z: -1 }), witness = people([['soldier', 11, -0.9, 'moss']])[0]; witness.face('side', true);
  await tell(11, 13, { '約押對報信的人說': () => { joab.named(2.2); play('drum'); }, '不敢伸手害王的兒子': () => { witness.face('glum'); play('heart'); }, '不可害那少年人押沙龍': 'flute', '必與我為敵': 'low' });
  await tell(14, 16, { '我不能與你留連': () => { bg(walkTo(joab, 13, -4.6)); play('step'); bg(fade(0.94, 2)); }, '刺透他的心': 'low', '約押吹角': () => { play('horn'); joab.p.x = 9.4; joab.p.z = -1; joab.to = null; joab.face('glum'); bg(tweenEnv({ ...SKY.dusk }, 0.1)); bg(fade(0, 2.6)); } }, { endHold: 1.6 }); await close(1);
  await changeScene(() => { openGround({ ...SKY.dusk, place: 'salem' }, { mood: 'still', town: 21, trees: [[-7, -5.6, 'oak'], [4.6, -5.4, 'oak']] }); new Actor('absalompillar', 13.4, -2.8, { scale: 0.9 }); scatter('rock:2', [[6, -2.6, 0.9], [7, -2.4, 1], [8, -2.7, 0.9], [6.6, -2.2, 0.8], [7.5, -2.1, 0.8]]); }, { dark: 0.1 }); standBy(10.4);
  await tell(17, 18, { '一大堆石頭': 'thud', '各回各家去了': 'wind', '立了一根石柱': () => { play('low'); }, '沒有兒子為我留名': 'flute', '直到今日': 'wind' }, { endHold: 2.8 }); await close();
}

async function twoRunners() {
  openGround({ ...SKY.gold, place: 'goodland' }, { mood: 'land', width: 150, path: 0.7, trees: [[-7, -5.6, 'oak'], [10, -5.8, 'oak'], [27, -5.6, 'oak'], [44, -5.8, 'oak']], town: 58 }); const joab = cast('約押', 7.4, { z: -1.2 }), eager = cast('亞希瑪斯', 9, { z: -0.8, flip: true, speed: 4.6 }), dark2 = cast('古示人', 10.6, { z: -1.3, flip: true, speed: 3 }); await arrive(10.4 - 1, '走到約押那裡');
  await tell(19, 21, { '容我跑去': () => { eager.named(2.6); play('heart'); }, '改日可以報信': () => { joab.named(2.2); play('low'); }, '你去將你所看見的': () => { dark2.named(2.4); dark2.face('bow'); }, '就跑去了': () => { bg(walkTo(dark2, 38, -1.3)); play('step'); } });
  await tell(22, 22, { '容我隨著': () => { eager.face('side', true); play('heart'); }, '何必要跑去呢': 'breath' }); release(); me.speed = 4.6; me.bounds[1] = 60;
  await walkAndListen([[27, '跟著他們往前跑', 23, 23, { '我要跑去': () => { bg(walkTo(eager, 62, -0.8)); play('step'); }, '跑過古示人去了': () => { play('wind'); dustUp(eager.p.x, 3, 20); } }]]); await close();
}

async function onTheGateTower() {
  const tower = gateTower({ ...SKY.gold }, { centre: 11, mood: 'hold' }), king = cast('大衛王', 11, { z: -2, face: 'sit' }), watch = people([['soldier', 13, -3.3, 'ash']])[0], porter = people([['servant', 8.6, -1.8, 'clay']])[0], eager = cast('亞希瑪斯', -8, { z: -0.7, speed: 3 }), dark2 = cast('古示人', -16, { z: -1, speed: 2.6 }); standAt(watch, tower.roof); watch.face('side', true); void porter; await arrive(10.4, '走到城甕裡', { up: [3.9, 3.2] });
  await tell(24, 27, { '正坐在城甕裡': () => { king.named(2.4); play('breath'); }, '有一個人獨自跑來': () => { play('step'); bg(walkTo(eager, 2, -0.7)); }, '又有一人獨自跑來': () => { bg(walkTo(dark2, -2, -1)); play('step'); }, '他是個好人': 'chime' }); bg(walkTo(eager, 9, -0.7));
  await tell(28, 30, { '平安了': () => { eager.named(2.4); play('horn'); eager.face('bow'); }, '平安不平安': () => { king.face('down'); play('heart'); }, '不知道是甚麼事': () => { eager.face('glum'); play('low'); }, '你退去': () => { bg(walkTo(eager, 6.6, -1.4)); } }); bg(walkTo(dark2, 9, -0.9));
  await tell(31, 32, { '古示人也來到': () => { dark2.named(2.4); play('step'); }, '平安不平安': () => { king.face('down'); play('heart'); }, '都與那少年人一樣': () => { king.face('glum'); play('low'); setMood('grief'); bg(tweenEnv({ ...SKY.dusk }, 3)); } }, { endHold: 1.4 });
  // 王上了城門樓
  await tell(33, 33, { '心裡傷慟': () => { [eager, dark2, watch, porter].forEach(person => person.face('glum')); bg(fade(1, 0.8).then(() => { standAt(king, tower.roof); king.p.x = 10.4; king.p.z = -3.2; king.face('glum'); watch.a.mesh.visible = false; bg(tweenEnv({ ...SKY.night }, 0.1)); bg(fade(0, 1.6)); })); }, '一面走一面說': () => { bg(walkTo(king, 13, -3.2)); weep(king, 20); play('flute'); }, '恨不得替你死': () => { king.face('glum'); play('heart'); const light = presence(king.p.x, -3.8, 0.5, 8); bg(light.to(0.8, 2)); later(1.6, () => play('harp')); } }, { endHold: 5 }); await close(2);
}

export const SCENES = [dealGentlyWithHim, inTheForest, twoRunners, onTheGateTower];
