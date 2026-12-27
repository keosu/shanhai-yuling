// 场景生成:每种样貌 × 每种关 × 若干种子都走得通、战场平坦无障碍。node --test tools/site.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
registerHooks({ resolve: (s, c, n) => n(/^\.\.?\//.test(s) && !/\.\w+$/.test(s) ? s + '.ts' : s, c) });
const { makeSite } = await import('../src/world/site.ts'), L = await import('../src/world/layout.ts'), { LOOKS, KIT, SOW } = await import('../src/world/looks.ts'), { REALMS } = await import('../src/core/data.ts'), { findPath } = await import('../src/core/path.ts');
const KINDS = ['open', 'pet', 'bao', 'sword', 'spring', 'stele', 'mobs', 'boss'], SEEDS = Number(process.env.SEEDS ?? 3), looks = REALMS.flatMap((R, realm) => R.looks.map((l) => [realm, l.id]));
const go = (a, b) => { const p = findPath(a.x, a.z, b.x, b.z, L.walkable, L.groundH); return p && Math.hypot(p.at(-1)[0] - b.x, p.at(-1)[1] - b.z) < 0.8 ? p : null; };
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const bones = new Map(), sigs = new Set();

test('十六种样貌都有配方,摆件与草木都登记了占地', () => { assert.equal(looks.length, 16); for (const [, l] of looks) { const k = LOOKS[l]; assert(k, l); for (const i of [...k.major, ...k.minor, k.lamp, ...(k.rim ? [k.rim] : [])]) assert(KIT[i], `${l}:${i}`); for (const [t] of k.trees) assert(SOW[t], `${l}:${t}`); } });
test('同种子同结果', () => { for (const [realm, look] of looks) assert.deepEqual(makeSite({ seed: 5, realm, look, kind: 'pet' }), makeSite({ seed: 5, realm, look, kind: 'pet' })); });
for (const [realm, look] of looks) test(`${look}:路通、场平`, () => {
  for (const kind of KINDS) for (let seed = 1; seed <= SEEDS; seed++) {
    const s = makeSite({ seed, realm, look, kind }), id = `${look}/${kind}/${seed}/${s.bone}`; L.setSite(s); bones.set(s.bone, (bones.get(s.bone) ?? 0) + 1); sigs.add([s.bone, s.name, s.items.map((i) => i.id).join()].join('|'));
    assert.equal(s.gates.length, 3); assert(s.field.r >= (kind === 'boss' ? 10.5 : 9), `${id} 战场太小`); assert(s.name.length >= 2);
    const y0 = L.groundH(s.field.x, s.field.z); let lo = 1e9, hi = -1e9;
    for (let a = 0; a < 6.28; a += 0.2) for (let d = 0; d <= s.field.r - 0.3; d += 0.8) { const x = s.field.x + Math.cos(a) * d, z = s.field.z + Math.sin(a) * d, h = L.groundH(x, z); lo = Math.min(lo, h); hi = Math.max(hi, h); assert(L.walkable(x, z, h), `${id} 战场内不可走 ${a.toFixed(1)} ${d.toFixed(1)} h=${h.toFixed(2)}`); }
    assert(hi - lo < 0.75, `${id} 战场不平 ${lo.toFixed(2)}..${hi.toFixed(2)} 中心 ${y0.toFixed(2)}`);
    assert(L.walkable(s.start.x, s.start.z, L.groundH(s.start.x, s.start.z)), `${id} 起点站不住`);
    assert(go(s.start, s.field), `${id} 起点到战场不通`); assert(go(s.field, s.find), `${id} 战场到所得不通`); s.gates.forEach((g, i) => assert(go(s.find, g), `${id} 到山门 ${i} 不通`));
    if (s.bone !== 'home') { const d = [dist(s.start, s.field), dist(s.field, s.find), dist(s.find, s.gates[1])]; assert(d[0] < 23 && d[1] < 20 && d[2] < 11, `${id} 太远 ${d.map((v) => v.toFixed(1))}`); for (const p of [s.start, s.field, s.find, ...s.gates]) assert(Math.hypot(p.x, p.z) < 38, `${id} 出界`); }
    // 起点身后的镜头不被地形顶起太多
    const b = [Math.sin(s.start.yaw), Math.cos(s.start.yaw)], cam = L.terrainH(s.start.x - b[0] * 17, s.start.z - b[1] * 17); assert(cam < L.groundH(s.start.x, s.start.z) + 6.5, `${id} 镜头被山挡 ${cam.toFixed(1)}`);
  }
});
test('变化足够多', () => { console.log('骨架', Object.fromEntries(bones), '不同组合', sigs.size); assert(bones.size >= 8); assert(sigs.size > 16 * 8 * SEEDS * 0.7); });
