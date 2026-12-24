// 示羅：會幕的院子、會幕裡面、以利坐的位子、祭司抬的約櫃
import { Actor, G, bg, fire, glow, onUpdate, people, presence, setMood, tentroom, tween, until } from './kit.js';
import { sky } from './stagecraft.js';
import { faceEveryone } from './troupe.js';
import { sanctuary } from './sanctuary.js';

// 會幕的院子。seat 是以利坐的高椅子，擺在門框旁邊
export function shilohYard(sky = {}, { centre = 11, seat = centre + 4.6, ...options } = {}) {
  const yard = sanctuary({ place: 'ephraimhills', ...sky }, { centre, priests: 0, ...options }); yard.seat = seat === null ? null : new Actor('seathigh', seat, -3.1, { scale: 0.86 }); return yard;
}
// 會幕裡面：左邊幔子後面是約櫃，燈臺整夜點著
export function insideTheTent(sky = {}, { lamp = 1, ark = 3.4, stand = 6 } = {}) {
  const tent = tentroom({ hemiI: 0.62, keyI: 0.5, ...sky }, { lampsAt: [], glowAt: stand, warmK: 0, poles: [-3.4, 4.6, 17, 25] }); setMood('hold');
  const chest = new Actor('covenantark', ark, -3.1, { scale: 0.8, edge: '#ffe2a0' }), glory = presence(ark, -3.4, 0.4, 7), lampstand = new Actor('lampstand', stand, -2.8, { scale: 0.92 }), flame = { k: lamp };
  const tongues = [-0.62, -0.3, 0, 0.3, 0.62].map(dx => fire(stand + dx, -2.7, 3.1 + (dx === 0 ? 0.12 : 0), 0.24, lamp)); onUpdate(() => tongues.forEach(tongue => { tongue.k = flame.k; })); glow(stand + 0.6, 3.6, 0.4, () => flame.k, { c: '#ffbe70', dist: 22, k: 30 }); bg(glory.to(0.4, 0.2));
  flame.to = (value, seconds = 2) => { const from = flame.k; return tween(seconds, t => { flame.k = from + (value - from) * t; }); };
  return { ...tent, chest, glory, lampstand, flame };
}
// 祭司用槓抬著約櫃，整組一起走。.go(x) 走過去
export function arkBearers(x, z = -0.9, { speed = 1.5, faceLeft = false, kinds = ['priest', 'priestb'], garb = 'linen' } = {}) {
  const group = { p: { x, y: 0.75, z }, to: null, speed, faceLeft }, ark = new Actor('covenantark', x, z, { shadow: true, sink: 0, scale: 0.92 }), offsets = [[-2.1, -0.34], [-2.1, 0.3], [2.1, -0.34], [2.1, 0.3]];
  const bearers = people(offsets.map(([dx, dz], index) => [kinds[index % 2], x + dx, z + dz, garb]), { sp: speed }); faceEveryone(bearers, 'side', faceLeft); group.bearers = bearers; group.ark = ark;
  onUpdate(dt => {
    const moving = group.to !== null; if (moving) { const gap = group.to - group.p.x, step = group.speed * dt; if (Math.abs(gap) <= step) { group.p.x = group.to; group.to = null; } else { group.p.x += Math.sign(gap) * step; group.faceLeft = gap < 0; } }
    if (group.down) return; bearers.forEach((bearer, index) => { const [dx, dz] = offsets[index]; bearer.to = null; bearer.p.x = group.p.x + dx; bearer.p.z = group.p.z + dz; bearer.look(group.pose || 'side', group.faceLeft); bearer.a.anim = moving; });
    const height = Math.max(0, bearers.reduce((sum, bearer) => sum + bearer.p.y, 0) / 4); ark.p.set(group.p.x, height + 0.74 + (moving ? Math.abs(Math.sin(G.time * 6.2)) * 0.03 : 0), group.p.z + 0.02);
  });
  group.go = target => { group.to = target; return until(() => group.to === null); }; group.stop = () => { group.to = null; }; return group;
}
