// 天地生成：十六种样貌 × 二至四处战场 × 若干种子。路通、场平、相隔、有环、幽处藏得住、边界收得拢、照路走得到、同种子同结果。
// node --test tools/site.test.mjs　　SEEDS=8 可多查几个种子
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { availableParallelism } from 'node:os';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
registerHooks({ resolve: (s, c, n) => n(/^\.\.?\//.test(s) && !/\.\w+$/.test(s) ? s + '.ts' : s, c) });
const { makeSite } = await import('../src/world/site.ts'), { LOOKS, KIT, SOW, GIANT, BEACON, KIOSK } = await import('../src/world/looks.ts'), { REALMS } = await import('../src/core/data.ts');
const looks = REALMS.flatMap((R, realm) => R.looks.map((l) => [realm, l.id])), SEEDS = Number(process.env.SEEDS ?? 4);
const order = (realm, look, n, seed) => ({ seed, realm, look, camps: Array.from({ length: n }, (_, i) => ({ boss: i === n - 1 && seed % 2 === 0 })), nooks: 4 + ((seed + n) % 5), gates: seed % 3 ? 3 : 1 });
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

/** 查一处，返回毛病与几项数字 */
async function inspect(L, { findPath, rail }, [realm, look, n, seed]) {
  const o = order(realm, look, n, seed), bad = [], t0 = performance.now(), s = makeSite(o), t1 = performance.now(); L.setSite(s); const t2 = performance.now(), say = (ok, m) => { if (!ok) bad.push(`${look}/${n}/${seed}/${s.bone} ${m}`); };
  const len = (p, a) => p.reduce((d, v, i) => d + Math.hypot(v[0] - (i ? p[i - 1][0] : a.x), v[1] - (i ? p[i - 1][1] : a.z)), 0); let worst = 0;
  const go = (a, b, m = 0.8) => { const t = performance.now(), p = findPath(a.x, a.z, b.x, b.z, L.walkable, L.groundH); worst = Math.max(worst, performance.now() - t); return p && Math.hypot(p.at(-1)[0] - b.x, p.at(-1)[1] - b.z) < m ? p : null; };
  say(s.camps.length === n, '战场数目不对'); say(s.nooks.length === o.nooks, `幽处数目不对 ${s.nooks.length}`); say(s.gates.length === o.gates, '山门数目不对'); say(s.spots.length === 1 + n + o.nooks + o.gates, '地名数目不对'); say(s.half >= 48 && s.half <= 90, `边长 ${s.half}`); say(s.field === s.camps[0] && s.find === s.camps[0].find, '初值不对');
  say(L.walkable(s.start.x, s.start.z, L.groundH(s.start.x, s.start.z)), '起点站不住'); const road = s.camps.map((c) => go(s.start, c)), far = road.map((p) => (p ? len(p, s.start) : NaN));
  s.camps.forEach((c, i) => {
    say(c.r >= (o.camps[i].boss ? 11 : 9), `战场 ${i} 太小 ${c.r}`); let lo = 1e9, hi = -1e9, block = 0; for (let a = 0; a < 6.28; a += 0.2) for (let d = 0; d <= c.r - 0.3; d += 0.8) { const x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, h = L.groundH(x, z); lo = Math.min(lo, h); hi = Math.max(hi, h); if (!L.walkable(x, z, h)) block++; }
    say(!block, `战场 ${i} 内有 ${block} 点走不得`); say(hi - lo < 0.75, `战场 ${i} 不平 ${(hi - lo).toFixed(2)}`); say(road[i], `走不到战场 ${i}`); const f = dist(c, c.find); say(f >= c.r - 2 && f <= c.r + 4, `宝物处 ${i} 离战场 ${f.toFixed(1)}`); say(go(c, c.find), `走不到宝物处 ${i}`); say(L.walkable(c.find.x, c.find.z, L.groundH(c.find.x, c.find.z)), `宝物处 ${i} 站不住`);
    for (let j = 0; j < i; j++) say(dist(c, s.camps[j]) - c.r - s.camps[j].r >= 14, `战场 ${j}、${i} 只隔 ${(dist(c, s.camps[j]) - c.r - s.camps[j].r).toFixed(1)}`);
  });
  say(far[0] >= 18 && far[0] <= 30, `头一处战场 ${far[0]?.toFixed(1)} 米`); say(far.every((d, i) => !i || d > far[0]), '头一处不是最近'); const bi = o.camps.findIndex((c) => c.boss); if (bi > 0) say(far.every((d, i) => i === bi || d <= far[bi]), `恶兽不在最远 ${far.map((d) => d.toFixed(0))}`);
  s.gates.forEach((g, i) => { const p = go(s.start, g, 1.6); say(p, `走不到山门 ${i}`); if (p && n > 1) say(len(p, s.start) > far[0] + 15, `山门 ${i} 太近`); });
  const eye = (x, z) => L.groundH(x, z) + 1.7, solid = s.items.filter((i) => KIT[i.id].solid.length < 2).map((i) => [i.x, i.z, KIT[i.id].r * i.s * 0.62]).filter((v) => v[2] > 1.2), sees = (ax, az, b, h) => { const y0 = eye(ax, az), y1 = L.groundH(b.x, b.z) + h, d = Math.hypot(b.x - ax, b.z - az), m = Math.ceil(d / 0.7); for (let i = 1; i < m; i++) { const k = i / m, x = ax + (b.x - ax) * k, z = az + (b.z - az) * k; if (L.terrainH(x, z) > y0 + (y1 - y0) * k || solid.some(([p, q, r]) => Math.hypot(p - b.x, q - b.z) > 1 && Math.hypot(p - x, q - z) < r)) return false; } return true; };
  const walk = s.trails.filter((t) => t.main).flatMap((t) => t.p.slice(1).flatMap((b, i) => { const a = t.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(l / 2)); return Array.from({ length: m }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / m, a[1] + ((b[1] - a[1]) * k) / m]); })); let hid = 0; const seen = [];
  s.nooks.forEach((k, i) => {
    say(k.r >= 1.6, `幽处 ${k.hint} 太小`); say(k.hint.length >= 2 && k.hint.length <= 4, `地名 ${k.hint}`); say(go(s.start, k), `走不到 ${k.hint}(${i})`); say(L.walkable(k.x, k.z, L.groundH(k.x, k.z)), `${k.hint}(${i}) 站不住`); const h = L.groundH(k.x, k.z); let free = 0; for (let a = 0; a < 6.2; a += 0.785) if (L.walkable(k.x + Math.cos(a) * 1.4, k.z + Math.sin(a) * 1.4, h)) free++; say(free >= 7, `${k.hint} 太挤 ${free}/8`);
    s.camps.forEach((c, j) => say(dist(c, k) > c.r + k.r, `${k.hint} 落在战场 ${j} 里`)); s.nooks.forEach((m, j) => { if (j < i) say(dist(m, k) > 8, `${k.hint} 与 ${m.hint} 挨着`); say(j === i || m.hint !== k.hint, `重名 ${k.hint}`); });
    const by = walk.filter(([x, z]) => Math.hypot(x - k.x, z - k.z) < 34), v = by.filter(([x, z]) => sees(x, z, k, 0.7)).length / Math.max(1, by.length); seen.push(v); if (v < 0.36) hid++;
  });
  say(hid * 2 >= s.nooks.length, `藏住的幽处只有 ${hid}/${s.nooks.length} [${seen.map((v) => v.toFixed(2))}]`);
  { // 环路：截断去最远战场的来路，仍有别的路
    const i = far.indexOf(Math.max(...far)), p = road[i] ?? [], l = far[i]; let d = 0, m = null; for (let k = 0; k < p.length && !m; k++) { const a = k ? p[k - 1] : [s.start.x, s.start.z], b = p[k], e = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d + e > l / 2) { const t = (l / 2 - d) / e; m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } d += e; }
    if (m && n > 1) { const b = L.block(m[0], m[1], 6.5); say(go(s.start, s.camps[i]), '没有环路'); L.unblock(b); }
  }
  { // 边界：漫开走，碰不到图边
    const H = s.half, N = H * 2 + 1, was = new Uint8Array(N * N), q = [[Math.round(s.start.x), Math.round(s.start.z)]]; let area = 0, edge = null; while (q.length) { const [x, z] = q.pop(), i = (z + H) * N + x + H; if (was[i]) continue; was[i] = 1; area++; const h = L.groundH(x, z); if (Math.max(Math.abs(x), Math.abs(z)) >= H - 1) edge = [x, z]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { if (Math.abs(x + a) > H || Math.abs(z + b) > H || was[(z + b + H) * N + x + a + H]) continue; const h1 = L.groundH(x + a * 0.5, z + b * 0.5), h2 = L.groundH(x + a, z + b); if (L.walkable(x + a * 0.5, z + b * 0.5, h) && L.walkable(x + a, z + b, h1)) { void h2; q.push([x + a, z + b]); } } }
    // 照路真走一遍：步法与 main.ts 的 move 一致，受阻时贴回路线。起点取各处与任意可立之处
    const stroll = (a, b) => { const p = findPath(a.x, a.z, b.x, b.z, L.walkable, L.groundH); if (!p) return '无路'; let { x, z } = a, at = [x, z]; for (const q of p) { const last = q === p.at(-1); let n = 60 + Math.hypot(q[0] - x, q[1] - z) * 16; for (;;) { const d = Math.hypot(q[0] - x, q[1] - z); if (d < (last ? 0.12 : 0.6)) break; if (--n < 0) return `绕在 ${x.toFixed(1)},${z.toFixed(1)}`; const s = Math.min(0.12, d), w = Math.atan2(q[0] - x, q[1] - z), h = L.groundH(x, z), k = [0, 0.4, -0.4].find((v) => L.walkable(x + Math.sin(w + v) * s, z + Math.cos(w + v) * s, h)); if (k === undefined) [x, z] = rail(x, z, at, q, s); else { x += Math.sin(w + k) * s; z += Math.cos(w + k) * s; } } at = q; } return Math.hypot(x - b.x, z - b.z) < 1.7 ? '' : `停在 ${x.toFixed(1)},${z.toFixed(1)}`; };
    const goals = [...s.camps, ...s.camps.map((c) => c.find), ...s.nooks, ...s.gates], land = []; was.forEach((v, i) => { if (v) land.push(i); }); let r = seed * 7919 + n * 131; const pick = (l) => l[(r = (r * 48271) % 2147483647) % l.length], from = [s.start, ...goals.slice(0, -1)].map((a, i) => [a, goals[i]]);
    for (let i = 0; i < 24; i++) { const c = pick(land), a = { x: (c % N) - H + ((i % 5) - 2) * 0.17, z: Math.floor(c / N) - H + ((i % 3) - 1) * 0.29 }; if (L.walkable(a.x, a.z, L.groundH(a.x, a.z))) from.push([a, pick(goals)]); }
    for (const [a, b] of from) { const e = stroll(a, b); say(!e, `自 ${a.x.toFixed(1)},${a.z.toFixed(1)} 去 ${b.x.toFixed(1)},${b.z.toFixed(1)} ${e}`); }
    say(!edge, `在 ${edge} 碰到图边`); return { bad, bone: s.bone, sig: [s.bone, s.name, s.items.map((i) => i.id).join()].join('|'), half: s.half, area, plan: t1 - t0, bake: t2 - t1, path: worst, first: far[0], last: Math.max(...far), hid: hid / Math.max(1, s.nooks.length), look, sees: sees(s.start.x, s.start.z, { x: 0, z: 0 }, 6) };
  }
}

if (!isMainThread) {
  const L = await import('../src/world/layout.ts'), route = await import('../src/core/path.ts');
  parentPort.on('message', async (job) => { try { parentPort.postMessage(await inspect(L, route, job)); } catch (e) { parentPort.postMessage({ bad: [`${job} ${e.stack}`], look: job[1] }); } }); parentPort.postMessage(null);
} else {
  test('十六种样貌都有配方,摆件与草木都登记了占地', () => { assert.equal(looks.length, 16); for (const [, l] of looks) { const k = LOOKS[l]; assert(k, l); for (const i of [...k.major, ...k.minor, k.lamp, KIOSK[l], ...BEACON[l].map((b) => b[0]), ...(k.rim ? [k.rim] : [])]) assert(KIT[i], `${l}:${i}`); for (const [t] of [...k.trees, GIANT[l]]) assert(SOW[t], `${l}:${t}`); } });
  test('同种子同结果', async () => { const L = await import('../src/world/layout.ts'); for (const [realm, look] of looks.filter((_, i) => i % 3 === 0)) { const [a, b] = [0, 1].map(() => { const s = makeSite(order(realm, look, 3, 5)); L.setSite(s); return s; }); assert.deepEqual(a, b); } });
  test('不传战场时自成一处', () => { for (const [realm, look] of looks) for (const kind of ['pet', 'boss']) { const s = makeSite({ seed: 3, realm, look, kind }); assert.equal(s.camps.length, 1); assert.equal(s.nooks.length, 0); assert.equal(s.gates.length, 3); assert(s.field.r >= (kind === 'boss' ? 11 : 9)); } });
  process.setMaxListeners(40); process.stdout.setMaxListeners(40); process.stderr.setMaxListeners(40);
  const jobs = looks.flatMap(([realm, look]) => [2, 3, 4].flatMap((n) => Array.from({ length: SEEDS }, (_, i) => [realm, look, n, i + 1]))), out = [], crew = Math.min(jobs.length, Math.max(2, Math.floor(availableParallelism() * 0.6))), t0 = performance.now();
  await Promise.all(Array.from({ length: crew }, () => new Promise((done, fail) => { const w = new Worker(new URL(import.meta.url), { execArgv: [] }); w.on('error', fail); w.on('message', (m) => { if (m) out.push(m); const j = jobs.shift(); if (j) w.postMessage(j); else { void w.terminate(); done(); } }); })));
  for (const [, look] of looks) test(`${look}:路通、场平、有环、藏得住`, () => { const bad = out.filter((o) => o.look === look).flatMap((o) => o.bad); assert(!bad.length, `${bad.length} 处\n${bad.slice(0, 14).join('\n')}`); });
  test('变化足够多', () => {
    const sum = (k, l = out) => l.reduce((a, o) => a + (o[k] ?? 0), 0) / l.length, top = (k) => Math.max(...out.map((o) => o[k] ?? 0)), bones = {}; for (const o of out) (bones[o.bone] ??= []).push(o);
    for (const [b, l] of Object.entries(bones)) console.log(b.padEnd(8), `${l.length} 处`, `半边长 ${Math.min(...l.map((o) => o.half))}–${Math.max(...l.map((o) => o.half))}`, `可走 ${sum('area', l).toFixed(0)} 平方米`, `头一处 ${sum('first', l).toFixed(0)} 米`, `最远 ${sum('last', l).toFixed(0)} 米`, `藏住 ${(sum('hid', l) * 100).toFixed(0)}%`, `起点望见地标 ${((l.filter((o) => o.sees).length / l.length) * 100).toFixed(0)}%`);
    console.log(`排布 ${sum('plan').toFixed(1)}/${top('plan').toFixed(1)} 毫秒，铺设 ${sum('bake').toFixed(0)}/${top('bake').toFixed(0)}，寻路最慢 ${sum('path').toFixed(1)}/${top('path').toFixed(1)}，共 ${((performance.now() - t0) / 1000).toFixed(0)} 秒`); assert(Object.keys(bones).length >= 9); assert(new Set(out.map((o) => o.sig)).size > out.length * 0.9 * (15 / 16));
  });
}
