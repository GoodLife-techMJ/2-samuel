// 非利士人的地：大袞廟、城門口、新車和兩隻母牛
import { Actor, Beast, G, P2, onUpdate, people } from './kit.js';
import { sky } from './stagecraft.js';
import { cityGate } from './town.js';
import { stoneHall } from './palace.js';

// 大袞廟：大袞在右邊，約櫃放在它旁邊。.fall() 仆倒、.rise() 立起來、.breakApart() 折斷
export function dagonTemple(sky = {}, { centre = 11, crowd = P2() ? 4 : 7, warmth = 34 } = {}) {
  const temple = stoneHall(sky, { x1: 32, pillars: P2() ? [centre - 5.6, centre + 5.4] : [centre - 7, centre + 7], lamp: centre, warmth }), idol = new Actor('dagon', centre + 2.2, -4.4, { scale: 0.86 }), ark = new Actor('covenantark', centre - 1.6, -3.4, { scale: 0.86, edge: '#ffe2a0' }), state = { ...temple, idol, ark, tilt: 0, want: 0 };
  onUpdate(dt => { state.tilt += (state.want - state.tilt) * Math.min(1, dt * 9); idol.mesh.rotation.z = state.tilt; }); state.fallen = () => { state.want = state.tilt = 1.5; }; state.standing = () => { state.want = 0; };
  state.broken = () => { idol.setArt('dagonstump'); state.want = state.tilt = 0; return [new Actor('dagonhead', centre + 5, -0.5, { scale: 0.9 }), new Actor('dagonhand', centre + 3.9, -0.3, { scale: 0.9 }), new Actor('dagonhand', centre + 6.2, -0.7, { scale: 0.9, flip: true })]; };
  state.crowd = people(Array.from({ length: crowd }, (_, index) => { const side = index % 2 ? 1 : -1, step = Math.floor(index / 2); return [['philistine', 'lady', 'philistineB', 'woman'][index % 4], centre + side * (3.4 + step * 1.2), -1.9 + (step % 2) * 0.6, ['clay', 'lilac', 'teal', 'rose', 'ochre', 'plum'][index % 6]]; }), { sp: 2.6 }); state.crowd.forEach((person, index) => person.face('side', index % 2 === 1)); return state;
}
// 非利士人的城門口
export const philistineGate = (sky = {}, options = {}) => cityGate({ place: 'philistia', ...sky }, { elders: 0, extras: false, bench: 6.4, z: -6.2, ...options });
export function philistineCrowd(count, startX, { spacing = 1.2, z = -1.2, spread = 0.9, speed = 2.6, ...rest } = {}) { return people(Array.from({ length: count }, (_, index) => [['philistine', 'lady', 'philistineB', 'man', 'woman', 'elder'][index % 6], startX + index * spacing, z - (index % 3) * spread / 3, ['clay', 'lilac', 'teal', 'ochre', 'rose', 'ash'][index % 6]]), { sp: speed, ...rest }); }
// 新車：兩隻母牛拉著約櫃和裝金物的匣子。.go(x) 往前走、.stop()
export function arkCart(x, z = -1.1, { loaded = true, speed = 1.35, cows = true } = {}) {
  const wagon = new Actor('opencart', x, z, { scale: 1 }), ark = new Actor('covenantark', x - 0.2, z + 0.02, { scale: 0.62, shadow: false, sink: 0, edge: '#ffe2a0' }), chest = new Actor('goldchest', x + 1.15, z + 0.04, { scale: 0.56, shadow: false, sink: 0 }), team = cows ? [new Beast('cowfat', x + 3.9, z - 0.3, { sp: speed }), new Beast('cowfat', x + 4.4, z + 0.35, { sp: speed })] : [], cart = { p: wagon.p, wagon, ark, chest, team, loaded, to: null, speed };
  onUpdate(dt => { const moving = cart.to !== null; if (moving) { const gap = cart.to - wagon.p.x, step = cart.speed * dt; if (Math.abs(gap) <= step) { wagon.p.x = cart.to; cart.to = null; } else wagon.p.x += Math.sign(gap) * step; } team.forEach((cow, index) => { if (cart.free) return; cow.to = null; cow.p.x = wagon.p.x + 3.9 + index * 0.5; cow.p.z = z - 0.3 + index * 0.65; cow.a.flip = false; cow.a.anim = moving; if (moving) cow.a.frame(dt); }); const bob = moving ? Math.abs(Math.sin(G.time * 5)) * 0.04 : 0; if (cart.loaded) { ark.p.set(wagon.p.x - 0.3, wagon.p.y + 1.18 + bob, z + 0.02); chest.p.set(wagon.p.x + 1.1, wagon.p.y + 1.18 + bob, z + 0.04); } ark.mesh.visible = chest.mesh.visible = cart.loaded || Boolean(cart.unloaded); });
  cart.go = target => { cart.to = target; }; cart.stop = () => { cart.to = null; }; return cart;
}
