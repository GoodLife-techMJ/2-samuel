// 撒母耳記下第十六章：洗巴、示每，押沙龍進了耶路撒冷
import { Actor, Beast, P2, R, bg, dustUp, fade, field, later, lerp, onUpdate, people, play, setMood, tween, tweenEnv, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, setOut, standBy, tell, walkAndListen } from './narrate.js';
import { cast, heaven } from './actors.js';
import { bonfire } from './town.js';
import { crowdOf, openGround } from './kingdom.js';
import { dozing } from './wild.js';
import { cedarPorch, oliveMount } from './citadel.js';

async function twoDonkeys() {
  oliveMount({ ...SKY.dusk }, { town: null }); const king = cast('大衛王', 8.8, { z: -0.9, garb: 'sack' }), men = crowdOf(P2() ? 2 : 4, P2() ? 6 : 4.4, { spacing: 1, z: -1.5, kinds: [['soldier', 'dim'], ['mother', 'sack'], ['youth', 'sack']] }), steward = cast('洗巴', 11.2, { z: -0.9, flip: true }), donkeys = [new Beast('donkey', 13.2, -1.2, { flip: true }), new Beast('donkey', 15.2, -0.8, { flip: true })]; donkeys.forEach(donkey => { new Actor('bundle', donkey.p.x + 0.1, donkey.p.z - 0.02, { y: 1.75, scale: 0.7, sink: 0, shadow: false }); }); [['barleycake', 11.8, 0.2], ['raisincakes', 13, 0.5], ['figs', 14.3, 0.2], ['wineskin', 15.5, 0.5]].forEach(([name, x, z]) => new Actor(name, x, z, { scale: 0.56 })); men.forEach(person => person.face('side')); await arrive(10.4, '走過山頂');
  await tell(1, 2, { '米非波設的僕人洗巴': () => { steward.named(2.6); play('chime'); }, '兩匹驢': 'step', '曠野疲乏人喝的': () => { steward.face('bow'); play('breath'); } });
  await tell(3, 4, { '在哪裡呢': () => { king.face('side'); king.named(2.2); play('low'); }, '國歸還我': 'drum', '都歸你了': () => { play('low'); }, '我叩拜我主我王': () => { steward.face('bow'); } }, { endHold: 2.2 }); await close();
}

async function letHimCurse() {
  // 對面山坡比路高一截
  field({ ...SKY.ember, place: 'judea' }, { x0: -34, w: 124, hill: 1, n: 360, fl: 0.04, cr: 0, sun: [0.14, 0.2], h: (x, z) => z < -3 + Math.sin(x * 0.4) * 0.3 ? 2.75 : 0.75 }); setMood('grief'); const king = cast('大衛王', 6.4, { z: -0.9, garb: 'sack', speed: 1.2 }), general = cast('亞比篩', 8, { z: -1.2, speed: 1.2 }), folk = crowdOf(P2() ? 3 : 6, P2() ? 3.6 : 1, { spacing: 1, z: -1.4, speed: 1.2, kinds: [['soldier', 'dim'], ['mother', 'sack'], ['youth', 'sack'], ['elder', 'sack']] }), angry = cast('示每', 11, { z: -4, flip: true, speed: 1.4 }); [king, general, ...folk].forEach(person => { person.sp = 3; }); king.lead(30, -0.9, 3); general.lead(31.6, -1.2, 4.4); folk.forEach((person, index) => person.lead(28.8 - index, person.p.z, 1.8 - index * 0.9)); const follow = onUpdate(() => { angry.p.x = lerp(angry.p.x, king.p.x + 2, 0.03); angry.a.flip = true; }); void follow;
  let throwing = true; bg((async () => { while (throwing) { await wait(1.3 + R()); if (!throwing) break; const stone = new Actor('smoothstone', angry.p.x, angry.p.z + 0.2, { y: angry.p.y + 1.2, scale: 0.46, sink: 0, shadow: false }), toX = king.p.x + (R() - 0.3) * 3, fromX = stone.p.x, fromY = stone.p.y; play('wind'); await tween(0.7, t => { stone.p.x = lerp(fromX, toX, t); stone.p.z = lerp(-3.8, -0.4, t); stone.p.y = fromY + (0.8 - fromY) * t + Math.sin(t * Math.PI) * 1; }); play('thud'); dustUp(toX, 1, 8); later(2, () => stone.remove()); } })());
  await setOut(-1.6);
  await walkAndListen([[7, '走在大衛後面', 5, 8, { '名叫示每': () => { angry.named(3); play('drum'); }, '去吧去吧': 'low', '是流人血的人': 'low' }], [16, '再往前走', 9, 11, { '這死狗豈可咒罵': () => { general.named(2.4); general.face('up'); play('clang'); }, '因耶和華吩咐他說': () => { king.named(2.2); play('breath'); }, '尋索我的性命': 'heart', '由他咒罵吧': () => { play('low'); } }], [24, '走過這段路', 12, 13, { '見我遭難': () => { const light = heaven(king.p.x + 1.4, { rest: 0.5 }); light.pulse(2); play('harp'); }, '拿土揚他': () => { for (let i = 0; i < 5; i++) later(i * 0.4, () => dustUp(king.p.x + 1, 3, 16)); } }]]); throwing = false; await close(1);
  const rest = await changeScene(() => { openGround({ ...SKY.night, place: 'jordanbank' }, { mood: 'still', trees: [[4, -4.6, 'palm'], [16.6, -5, 'palm']] }); bonfire(9, -2.6, 0.6); const king = cast('大衛王', 11, { z: -1, garb: 'sack', face: 'sit' }), folk = crowdOf(P2() ? 3 : 5, P2() ? 6 : 5, { spacing: 1.1, z: -1.4, kinds: [['soldier', 'dim'], ['mother', 'sack'], ['youth', 'sack']] }); folk.forEach(person => person.face('sit')); return { king, folk }; }, { dark: 0.1 }); standBy(10.4);
  await tell(14, 14, { '疲疲乏乏': () => { play('flute'); }, '歇息歇息': () => { rest.folk.forEach(person => dozing(person)); play('star'); } }, { endHold: 2.8 }); await close();
}

async function whatShallWeDo() {
  cedarPorch(SKY.gold, { mood: 'hold', throne: 12.6 }); const son = cast('押沙龍', 12.6, { z: -1.3, face: 'sit' }), adviser = cast('亞希多弗', 14.6, { z: -1.1, flip: true }), friend = cast('戶篩', 2, { z: -0.9, speed: 2 }), guards = people([['soldier', 7.4, -1.6, 'crimson'], ['soldier', 16.2, -1.5, 'crimson']]); void guards; await arrive(10.4, '走進大衛的宮'); bg(walkTo(friend, 9.6, -0.9));
  await tell(15, 19, { '亞希多弗也與他同來': () => { son.named(2.4); adviser.named(2.6); play('horn'); }, '願王萬歲': () => { friend.named(2.4); friend.face('bow'); play('chime'); }, '恩待朋友嗎': () => { son.face('side', true); play('low'); }, '我必歸順他': 'breath', '必照樣服事你': () => { friend.face('side'); play('breath'); } }, { endHold: 1 });
  await tell(20, 22, { '你們出個主意': () => { play('low'); }, '看守宮殿的妃嬪': () => { bg(tweenEnv({ ...SKY.night, hemiI: 0.4, keyI: 0.34 }, 3)); setMood('grief'); [son, adviser, friend, ...guards].forEach(person => { person.face('glum'); }); play('low'); }, '支搭帳棚': () => { bg(fade(0.6, 2)); play('wind'); }, '與他父的妃嬪': 'low' }, { endHold: 1.4 });
  await tell(23, 23, { '所出的主意好像人問': () => { bg(fade(0.3, 1)); play('drum'); } }, { endHold: 3 }); await close(1.6);
}

export const SCENES = [twoDonkeys, letHimCurse, whatShallWeDo];
