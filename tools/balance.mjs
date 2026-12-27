/** 数值检查:几种打法各自对局。用法 node tools/balance.mjs [局数] */
import { Duel, inZone, HERO } from '../src/core/duel.ts';
import { REALMS } from '../src/core/data.ts';
const N = +(process.argv[2] ?? 12), F = { x: 0, z: 0, r: 9.5 };
/** 走位:站桩 / 随意游走 / 见红就躲 */
const MOVE = {
  idle: () => [0, 0],
  stroll: (d) => { const f = d.aim() ?? F, a = Math.atan2(d.hero.x - f.x, d.hero.z - f.z) + 0.5, R = 4.6; return [f.x + Math.sin(a) * R - d.hero.x, f.z + Math.cos(a) * R - d.hero.z]; },
  dodge: (d, s) => { const h = d.hero, z = d.zones.find((q) => !q.soft && (q.live > 0 || q.t < 0.75) && inZone(q, h.x, h.z, 0.3)); if (z) { if (h.dashCd <= 0 && z.t < 0.18 && !z.live) d.dash(0); if (z.k === 'circle') return [h.x - z.x || 0.1, h.z - z.z || 0.1]; const c = Math.cos(z.yaw), q = Math.sin(z.yaw), side = (h.x - z.x) * c - (h.z - z.z) * q >= 0 ? 1 : -1; return [c * side, -q * side]; } if (d.shots.some((q) => Math.hypot(q.x - h.x, q.z - h.z) < 1.5) && h.dashCd <= 0 && s.r() < 0.5) d.dash(0); return MOVE.stroll(d); },
};
const mk = (seed) => { let a = seed * 7919; return () => ((a = (a * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff); };
export function play(set, way, seed, pol = 'auto') {
  const d = new Duel({ field: F, at: { x: 0, z: 7 }, seed, ...set }), r = mk(seed), s = { r }, src = { sword: 0, pet: 0, skill: 0, burn: 0, wheel: 0 }; d.auto = pol === 'auto'; let n = 0;
  while (!d.over && d.t < 240) {
    const [x, z] = MOVE[way](d, s), l = Math.hypot(x, z), v = 4.9 / 60; if (l > 0.3 && d.hero.lock <= 0) { d.hero.x += (x / l) * v; d.hero.z += (z / l) * v; } d.hero.x += d.hero.px / 60; d.hero.z += d.hero.pz / 60; const e = Math.hypot(d.hero.x, d.hero.z); if (e > 9) { d.hero.x *= 9 / e; d.hero.z *= 9 / e; }
    if (pol === 'mash' && ++n % 30 === 0) { const o = d.slots.map((_, i) => i).filter((i) => d.can(i)); if (o.length) d.cast(o[Math.floor(r() * o.length)]); if (d.sealable() >= 0) d.seal(); }
    d.step(1 / 60); for (const q of d.ev) if (q.t === 'hit') src[q.src] += q.dmg; d.ev.length = 0;
  }
  return { r: d.over, t: d.t, hp: d.hero.hp / d.hero.max, src, wheels: d.wheels, best: d.best, taken: d.taken / d.hero.max };
}
const sum = (a, f) => a.reduce((q, x) => q + f(x), 0) / a.length;
const row = (name, set, ways = [['站桩随心', 'idle', 'auto'], ['游走乱按', 'stroll', 'mash'], ['躲闪随心', 'dodge', 'auto']]) => console.log(name.padEnd(14, '\u3000') + ways.map(([n, w, p]) => { const a = Array.from({ length: N }, (_, i) => play(set, w, i + 1, p)), tot = sum(a, (x) => Object.values(x.src).reduce((q, y) => q + y, 0)); return `${n} 胜${String(Math.round(sum(a, (x) => +(x.r !== 'lose')) * 100)).padStart(3)}% ${sum(a, (x) => x.t).toFixed(0)}s 余${(sum(a, (x) => x.hp) * 100).toFixed(0)}% 轮${sum(a, (x) => x.wheels).toFixed(1)} 剑${Math.round((sum(a, (x) => x.src.sword) / tot) * 100)}兽${Math.round((sum(a, (x) => x.src.pet) / tot) * 100)}招${Math.round((sum(a, (x) => x.src.skill + x.src.burn + x.src.wheel) / tot) * 100)}`; }).join(' | '));
if (process.argv[1].endsWith('balance.mjs')) {
  const T0 = { sword: 'qingshuang', baos: ['bajiao'], team: ['lushu', 'wenyao', 'bifang'], arts: [] }, T1 = { ...T0, baos: ['bajiao', 'fantian'] }, T5 = { ...T1, swordRank: 2, arts: ['hou', 'gui', 'tong', 'zhou'], hpUp: 4 };
  for (const [i, R] of REALMS.entries()) { const lv = R.lv, T = i ? T1 : T0, w = (id, l = lv) => [[{ id, lv: l }]];
    for (const p of R.pets) row(`${p} ${lv}`, { ...T, lv, waves: w(p) }); row(`群妖 ${lv + 4}`, { ...T, lv: lv + 4, waves: [R.mobs.slice(0, 2), R.mobs, [...R.mobs, R.mobs[0]]].map((x) => x.map((id) => ({ id, lv: lv + 4 }))) });
    row(`${R.boss} ${lv + 9}`, { ...(i > 1 ? T5 : T1), lv: lv + 9, waves: w(R.boss, lv + 9) }); }
  row('饕餮 低三层', { ...T1, lv: 7, waves: [[{ id: 'taotie', lv: 10 }]] });
}
