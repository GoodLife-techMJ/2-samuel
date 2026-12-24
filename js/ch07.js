// 撒母耳記下第七章：上帝要為大衛建立家室
import { Beast, P2, bg, later, play, setMood, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureHeight, pictureRow } from './visions.js';
import { cast, heaven, holding, recast, sparkle } from './actors.js';
import { home } from './town.js';
import { dot, lights } from './handy.js';
import { openGround } from './kingdom.js';
import { arkTent, cedarHall } from './citadel.js';

async function cedarAndCurtain() {
  cedarHall(); const king = cast('大衛王', 12.4, { z: -2.2, face: 'sit' }), prophet = cast('拿單', 8.8, { z: -1 }); await arrive(10.4, '走進香柏木的宮中');
  await tell(1, 2, { '住在自己宮中': () => { king.named(2.4); play('harp'); }, '先知拿單': () => { king.face('side', true); prophet.named(2.4); play('breath'); }, '約櫃反在幔子裡': () => { const row = pictureRow(['covenantark'], 10.4, pictureHeight() + 0.2, { size: 2.4 }); row.show(); later(4.6, () => row.hide()); play('chime'); } });
  await tell(3, 3, { '照你的心意': () => { prophet.face('side'); play('breath'); }, '與你同在': 'chime' }, { endHold: 1.6 }); await close();
}

async function aHouseOfCurtains() {
  // 當夜，上帝的話臨到拿單：屋裡只有一盞燈和從上面來的光
  home({}, { centre: 10.6, family: false, table: false, lamps: [5.4] }); bg(tweenEnv({ hemiI: 0.5, keyI: 0.45 }, 0.1)); setMood('still'); const prophet = cast('拿單', 10.6, { z: -1.2, face: 'sit' }), light = heaven(10.6, { rest: 0.24 }); await arrive(10.4, '走進拿單的屋子');
  await tell(4, 7, { '臨到拿單': () => { prophet.named(2.2); prophet.face('up'); light.pulse(2.1); play('light'); }, '建造殿宇給我居住': 'chime', '在會幕和帳幕中行走': () => { const row = pictureRow(['tabernacle'], 10.6, pictureHeight() + 0.1, { size: 2.4 }); row.show(); later(5, () => row.hide()); play('harp'); }, '香柏木的殿宇': 'low' }, { endHold: 1 }); await close(1);
  const fields = await changeScene(() => { openGround({ ...SKY.gold, place: 'ephrath' }, { mood: 'land', trees: [[-7, -5.6, 'olive'], [24, -5.8, 'olive']], town: 20 }); const boy = cast('牧童大衛', 9.6, { z: -0.9, face: 'side' }); const staff = holding(boy, 'staff', { dx: 0.5, dy: 0, scale: 0.7 }), flock = Array.from({ length: P2() ? 6 : 10 }, (_, index) => new Beast(index % 3 === 1 ? 'sheepb' : 'sheep', (P2() ? 6 : 3.4) + index * 1.25 + (index > 3 ? 1.4 : 0), -1.4 - index % 3 * 0.7, { sp: 0.8, flip: index % 2 === 1 })); return { boy, staff, flock }; }, { dark: 0.1 }); standBy(10.4);
  await tell(8, 9, { '從羊圈中將你召來': () => { play('flute'); const light = fields.light = heaven(9.6, { rest: 0.4 }); light.pulse(2); }, '叫你不再跟從羊群': () => { fields.staff.drop?.(); fields.flock.forEach((sheep, index) => bg(sheep.go(sheep.p.x + (index % 2 ? 9 : -9)))); }, '立你作我民以色列的君': () => { recast(fields.boy, '大衛王'); fields.boy.face('down'); play('horn'); sparkle(fields.boy, '#ffe2a0', 30, 1.4); }, '剪除你的一切仇敵': 'drum', '得大名': 'light' }, { endHold: 2.4 }); await close();
}

async function yourHouseForEver() {
  // 一顆一顆的星連成一條線，一直到看不見的地方；每一顆底下是一個寶座
  openGround({ ...SKY.night, place: 'salem' }, { mood: 'still', hill: 0.6, width: 120, trees: [[-7, -5.8, 'olive']], town: 21, grass: 420 }); const prophet = cast('拿單', 8.6, { z: -0.9, face: 'up' }), stars2 = lights(200), base = pictureHeight() - 0.6, span = P2() ? 8.4 : 15; await arrive(10.4, '走到拿單身邊');
  await tell(10, 11, { '栽培他們': () => { play('dig'); for (let i = 0; i < 12; i++) later(i * 0.16, () => { const x = 10.4 + (i - 5.5) * (P2() ? 0.7 : 1.2); dot(stars2, x, 1.3, -2.4, { colour: '#a8f0a0', size: 0.2 }); }); }, '凶惡之子': 'low', '使你安靖': 'harp', '必為你建立家室': () => { play('light'); const light = heaven(10.4, { rest: 0.4 }); light.pulse(2.2); } });
  await tell(12, 14, { '使你的後裔接續你的位': () => { play('star'); }, '為我的名建造殿宇': () => { const row = pictureRow(['temple'], 10.4, pictureHeight() + 0.4, { size: 3 }); row.show(); later(5, () => row.hide()); play('chime'); }, '堅定他的國位': () => play('horn'), '他要作我的子': () => { play('heart'); }, '用人的杖責打他': 'low' });
  await tell(15, 17, { '我的慈愛仍不離開他': 'harp', '永遠堅立': () => { const rows = P2() ? 12 : 20; for (let i = 0; i < rows; i++) later(i * 0.22, () => { const t = i / (rows - 1), x = 10.4 - span / 2 + span * t, y = base + Math.sin(t * 2.2) * 2.2; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; dot(stars2, x + Math.cos(a) * 0.26 * (1 - t * 0.5), y + Math.sin(a) * 0.26 * (1 - t * 0.5), -4, { colour: '#ffe8a8', size: 0.13 * (1 - t * 0.4) }); } dot(stars2, x, y, -4, { colour: '#ffffff', size: 0.3 * (1 - t * 0.5) }); play('star'); }); }, '你的國位也必堅定': () => { play('light'); play('harp'); } }, { endHold: 3.2 }); await close(1.4);
}

async function whoAmI() {
  arkTent({ ark: 13.4 }); const king = cast('大衛王', 9.4, { z: -1.1, face: 'sit', garb: 'azure' }), light = heaven(11.4, { rest: 0.4 }); await arrive(10.4, '走進約櫃的帳幕');
  await tell(18, 21, { '坐在耶和華面前': () => { king.named(2.4); play('harp'); }, '我是誰': () => { king.face('bow'); light.pulse(1.7); play('heart'); }, '至於久遠': () => { light.pulse(2); play('star'); }, '你知道你的僕人': 'breath', '這大事': 'chime' });
  await tell(22, 24, { '沒有可比你的': () => { king.face('pray'); light.pulse(2.2); play('light'); }, '救贖他們': () => { const row = pictureRow(['partedsea'], 10.4, pictureHeight() + 0.1, { size: 2.2 }); row.show(); later(5, () => row.hide()); play('horn'); }, '直到永遠': 'chime' });
  await tell(25, 29, { '堅定，直到永遠': () => { light.pulse(2.2); play('harp'); }, '願人永遠尊': () => { king.face('up'); play('light'); }, '大膽向你如此祈禱': () => { king.face('pray'); play('breath'); }, '你的話是真實的': 'chime', '賜福與僕人的家': () => { light.pulse(2.6); play('harp'); sparkle(king, '#ffe2a0', 40, 1.6); } }, { endHold: 3.6 }); await close(1.6);
}

export const SCENES = [cedarAndCurtain, aHouseOfCurtains, yourHouseForEver, whoAmI];
