// 撒母耳記下的人物表：叫名字就請他上場。每個人有固定的樣子和衣服顏色
import { Actor, P, R, above, bg, carry, glint, later, onUpdate, people, play, presence, talk, tween, vanish, wait } from './kit.js';
import { nameTag, showName } from './troupe.js';

const ROLES = {
  大衛: ['david', 'azure'], 大衛王: ['davidking', 'azure'], 牧童大衛: ['davidboy', 'ochre'], 年老的大衛: ['davidold', 'azure'], 逃難的大衛: ['davidgrey', 'sack'], 米甲: ['michal', 'sun'], 亞比該: ['abigail', 'lilac'], 亞希暖: ['ahinoam', 'plum'], 拔示巴: ['bathsheba', 'teal'], 暗嫩: ['amnon', 'clay'], 押沙龍: ['absalom', 'crimson'], 他瑪: ['tamar2', 'coloured'], 王子: ['prince', 'teal'], 約拿達: ['jonadab', 'moss'], 所羅門: ['solomon', 'azure'],
  約押: ['joab', 'armour'], 亞比篩: ['abishai', 'moss'], 亞撒黑: ['asahel', 'teal'], 押尼珥: ['abner', 'ash'], 亞瑪撒: ['amasa', 'clay'], 比拿雅: ['benaiah', 'iron'], 烏利亞: ['uriah', 'armour'], 以太: ['ittai', 'teal'], 以利亞撒: ['eleazar', 'clay'], 沙瑪: ['shammah2', 'moss'],
  掃羅王: ['saulking', 'purple'], 約拿單: ['jonathan', 'sky'], 伊施波設: ['ishbosheth', 'plum'], 巴拿: ['baanah', 'dim'], 利甲: ['rechab', 'ash'], 乳母: ['nurse', 'rose'], 小米非波設: ['mephiboy', 'sky'], 米非波設: ['mephibosheth', 'sky'], 洗巴: ['ziba', 'ochre'], 瑪吉: ['machir', 'moss'], 利斯巴: ['rizpah', 'sack'], 示每: ['shimei', 'dim'],
  拿單: ['nathan', 'wool'], 迦得: ['gadseer', 'moss'], 撒督: ['zadok', 'linen'], 亞比亞他: ['abiathar', 'linen'], 亞希瑪斯: ['ahimaaz', 'linen'], 祭司約拿單: ['jonathanson', 'wool'], 亞希多弗: ['ahithophel', 'plum'], 戶篩: ['hushai', 'ochre'], 書記: ['scribe', 'sky'],
  哈嫩: ['hanun', 'lilac'], 約蘭: ['joram', 'sun'], 希蘭: ['hiram', 'teal'], 基遍人: ['gibeonite', 'dim'], 亞勞拿: ['araunah', 'ochre'], 古示人: ['cushite', 'sun'], 俄別以東: ['obed', 'moss'], 報信的人: ['messenger', 'ash'], 亞瑪力人: ['amalekite', 'dim'],
  提哥亞婦人: ['tekoa', 'sack'], 聰明婦人: ['abelwoman', 'moss'], 井邊的婦人: ['wellwoman', 'rose'], 巴西萊: ['barzillai', 'wool'], 金罕: ['chimham', 'moss'], 朔比: ['shobi', 'lilac'], 示巴: ['sheba', 'dim'], 烏撒: ['uzzah', 'wool'], 亞希約: ['ahio', 'linen'], 僕人: ['servant', 'ash'], 使女: ['maid', 'rose'], 祭司: ['priest', 'linen'],
};
// 同一個人在畫面上的名牌
const LABELS = { 大衛王: '大衛', 牧童大衛: '大衛', 年老的大衛: '大衛', 逃難的大衛: '大衛', 掃羅王: '掃羅', 小米非波設: '米非波設', 祭司約拿單: '約拿單', 俄別以東: '俄別‧以東', 提哥亞婦人: '提哥亞的婦人', 井邊的婦人: '婦人' };
export function cast(name, x, { z = -1.1, face = 'side', flip = false, garb, scale = 1, speed = 2.2, label = LABELS[name] || name, height = 2.35, hidden = false } = {}) {
  const [kind, cloth] = ROLES[name] || ['man', 'ochre'], person = people([[kind, x, z, garb || cloth, scale]], { sp: speed, ...(hidden ? { birth: 0.001 } : {}) })[0]; person.face(face, flip);
  person.tag = talk(label, above(person.p, height * scale)); person.named = (seconds = 2.8) => { showName(person.tag, seconds); return person; }; person.appear = (seconds = 1) => bg(person.a.birth(seconds)); person.leave = (seconds = 1) => bg(vanish(person, seconds)); return person;
}
// 換一個樣子（剪了頭髮、換了衣服）
export function recast(person, name) { const [kind, garb] = ROLES[name]; person.kind = kind; person.garb = garb; person.look(person.d || 'down', person.a.flip); return person; }
// 耶和華說話的光：.pulse() 亮一下
export function heaven(x, { z = -3, width = 0.46, rest = 0.55, lamp = 7 } = {}) { const light = presence(x, z, width, lamp); bg(light.to(rest, 1.6)); light.pulse = (peak = 1.6) => { play('light'); bg(light.to(peak, 0.9).then(() => light.to(rest + 0.2, 1.8))); }; return light; }
export const sparkle = (target, colour = '#ffe2a0', amount = 18, up = 1.4) => { const spot = target.p || target; glint(spot.x, spot.y + up, spot.z + 0.2, colour, amount); };
export const holding = (person, art, { dx = 0.4, dy = 0.1, scale = 0.8, ...rest } = {}) => carry(art, person, dx, dy, { scale, sink: 0, ...rest });
// 一排人依次做一件事
export const oneByOne = (group, gap, action) => group.forEach((person, index) => later(index * gap, () => action(person, index)));
export const exit = (group, distance, { speed, gap = 0.08 } = {}) => oneByOne(group, gap, person => { if (speed) person.sp = speed; person.rest = ['side', distance < 0]; bg(person.go(person.p.x + distance, person.p.z)); });
export const nod = (thing, angle, seconds = 0.8) => { const from = thing.mesh.rotation.z; return bg(tween(seconds, t => { thing.mesh.rotation.z = from + (angle - from) * t; })); };
export { wait, Actor, P, R };

// 在人或東西頭上亮出名字
export const callOut = (person, name, seconds = 2.6, height = 2.35) => showName(nameTag(person, name, height), seconds);
