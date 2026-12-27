/** 战斗规则、旅程、成长、存档的单元测试。node --test tools/rules.test.mjs */
import test from 'node:test'; import assert from 'node:assert/strict';
import { ARTS, BAO, FOES, KINDS, MOVES, PETS, REALMS, SLIPS, SWORDS, ke, sheng } from '../src/core/data.ts';
import { BREAK, Duel, HERO, SP, inZone } from '../src/core/duel.ts';
import { Fog } from '../src/core/fog.ts'; import { drift } from '../src/core/pilot.ts';
import * as P from '../src/core/progress.ts'; import * as J from '../src/core/journey.ts';

const F = { x: 0, z: 0, r: 9.5 }, mk = (o = {}) => new Duel({ field: F, at: { x: 0, z: 6 }, seed: 3, lv: 10, sword: 'qingshuang', baos: ['bajiao', 'fantian'], team: ['lushu', 'wenyao', 'bifang'], arts: [], waves: [[{ id: 'dangkang', lv: 10 }]], ...o });
const run = (d, s, f) => { const all = []; for (let t = 0; t < s && !d.over; t += 1 / 60) { f?.(d); d.step(1 / 60); all.push(...d.ev); d.ev.length = 0; } return all; };
const mem = (v) => { const m = new Map(v ? [['shanhai-yuling', v]] : []); return { getItem: (k) => m.get(k) ?? null, setItem: (k, x) => void m.set(k, x), removeItem: (k) => void m.delete(k) }; };

test('数据表互相对得上', () => {
  for (const f of Object.values(FOES)) assert.ok(f.hp > 0 && f.atk > 0 && f.name); for (const p of Object.keys(PETS)) assert.ok(FOES[p], `${p} 可作敌手`);
  const looks = REALMS.flatMap((r) => r.looks.map((l) => l.id)); assert.equal(new Set(looks).size, 16); for (const r of REALMS) { assert.ok(FOES[r.boss].boss); for (const id of [...r.pets, ...r.mobs]) assert.ok(FOES[id]); }
  for (const s of [...Object.values(SWORDS).map((x) => x.art), ...Object.values(BAO).map((x) => x.skill), ...Object.values(PETS).map((x) => x.skill)]) assert.ok(s.cost >= 1 && s.cost <= SP && s.cd > 0 && s.hits.length, s.name); assert.ok(Object.keys(MOVES).length >= 10);
  for (let e = 0; e < 5; e++) { assert.ok(sheng(e, (e + 1) % 5)); assert.ok(ke(e, (e + 2) % 5)); assert.ok(!ke(e, (e + 1) % 5)); }
});
test('站着不动也会自行挥剑，灵兽也会扑击', () => { const ev = run(mk(), 8), src = new Set(ev.filter((e) => e.t === 'hit').map((e) => e.src)); assert.ok(src.has('sword') && src.has('pet')); });
test('施法扣灵力、进调息，灵力不足放不出', () => { const d = mk(); d.sp = SP; const i = d.slots.findIndex((s) => s.skill.cost > 1), k = d.slots[i].skill; assert.ok(d.cast(i)); assert.equal(d.sp, SP - k.cost); assert.ok(d.slots[i].cd > 0); assert.ok(!d.cast(i)); const e = mk(); e.sp = 0; assert.ok(!e.can(0)); });
test('相生相接，连携累进，断了归一', () => {
  const d = mk(); const by = (el) => d.slots.findIndex((s) => s.skill.el === el), els = d.slots.map((s) => s.skill.el), a = els.find((e) => els.includes((e + 1) % 5)); assert.ok(a !== undefined);
  d.sp = SP; assert.ok(d.cast(by(a))); run(d, 0.9); d.sp = SP; assert.ok(d.links(by((a + 1) % 5))); assert.ok(d.cast(by((a + 1) % 5))); assert.equal(d.chain, 2);
});
test('五行接满便生轮转，全场重创', () => {
  const d = mk({ waves: [[{ id: 'taotie', lv: 30 }]] }); d.hero.max = d.hero.hp = 1e6; let el = d.slots[0].skill.el, seen = false; for (let i = 0; i < 5; i++) { const n = d.slots.findIndex((s) => s.skill.el === el); assert.ok(n >= 0, `缺五行 ${el}`); d.sp = SP; d.slots[n].cd = 0; d.hero.lock = 0; assert.ok(d.cast(n)); seen ||= run(d, 0.75).some((e) => e.t === 'wheel'); el = (el + 1) % 5; } seen ||= run(d, 3).some((e) => e.t === 'wheelhit'); assert.ok(seen); assert.equal(d.wheels, 1);
});
test('红痕之内受伤，之外无事，闪身可避', () => {
  const at = (x, z, dash) => { const d = mk({ team: ['lushu'], lv: 30, waves: [[{ id: 'taotie', lv: 5 }]] }); let hurt = 0, saw = 0; run(d, 16, (q) => { const z0 = q.zones.find((v) => !v.soft && v.k === 'circle'); if (z0 && !saw) saw = 1; if (z0 && dash) { q.hero.x = z0.x; q.hero.z = z0.z; if (z0.t < 0.12) q.dash(0); } else if (z0 && x === 'in') { q.hero.x = z0.x; q.hero.z = z0.z; } else if (x === 'out') { q.hero.x = 0; q.hero.z = 60; } hurt += q.ev.filter((e) => e.t === 'hurt' && e.who === HERO).length; }); return { taken: d.taken, saw }; };
  assert.ok(at('in').taken > 0); assert.equal(at('out').taken, 0);
  const d = mk(); assert.ok(d.dash(0)); assert.ok(d.hero.inv > 0); assert.ok(!d.dash(0), '闪身有间隔'); assert.ok(inZone({ k: 'circle', x: 0, z: 0, r: 2 }, 1, 1)); assert.ok(!inZone({ k: 'circle', x: 0, z: 0, r: 2 }, 3, 3));
});
test('破势后可封，未破不可封，恶兽不可封', () => {
  const d = mk(); const f = d.foes[0]; f.hp = f.max * 0.3; assert.equal(d.sealable(), -1); f.brk = BREAK; assert.equal(d.sealable(), 0); assert.ok(d.seal()); assert.equal(d.over, 'seal');
  const b = mk({ waves: [[{ id: 'taotie', lv: 5 }]] }); b.foes[0].hp = 1; b.foes[0].brk = BREAK; assert.equal(b.sealable(), -1);
});
test('灵兽打到只剩一丝也不会死，留待封灵', () => { const d = mk({ lv: 40, waves: [[{ id: 'dangkang', lv: 1 }]] }), ev = run(d, 30); assert.ok(ev.some((e) => e.t === 'yield')); assert.equal(d.foes[0].hp, 1); assert.ok(d.seal()); });
test('一拨既尽，下一拨来；尽数退去便胜', () => { const d = mk({ lv: 40, waves: [[{ id: 'mob0', lv: 1 }], [{ id: 'mob1', lv: 1 }, { id: 'mob2', lv: 1 }]] }), ev = run(d, 60); assert.equal(d.over, 'win'); assert.equal(ev.filter((e) => e.t === 'spawn').length + d.ev.filter((e) => e.t === 'spawn').length, 2); });
test('恶兽气血低落便换相', () => { const d = mk({ lv: 30, waves: [[{ id: 'qiongqi', lv: 8 }]] }); d.hero.max = d.hero.hp = 1e6; d.auto = true; const ph = run(d, 120).filter((e) => e.t === 'phase').map((e) => e.n); assert.deepEqual(ph, [1, 2]); });
test('不灭心法：一场只救一次', () => { const d = mk({ arts: ['mie'], lv: 1, waves: [[{ id: 'taotie', lv: 30 }]] }), ev = run(d, 90); assert.equal(ev.filter((e) => e.t === 'cheat').length, 1); assert.equal(d.over, 'lose'); });
test('随心走位：最薄的配队也过得了四境恶兽，败过有护持；步子不出圈', () => {
  const play = (R, i, seed, fails) => { const lv = R.lv + 9, m = P.mercy({ hpUp: 2 + i * 2, fails }), d = mk({ seed, lv, hpUp: m.hpUp, swordRank: 2, arts: ['xu', 'feng', 'tong', 'zhou'].slice(0, i + 1), waves: [[{ id: R.boss, lv, q: m.q }]] }); d.auto = true; run(d, 200, (q) => { const v = drift(q); if (v && q.hero.lock <= 0) { q.hero.x += v.x * 4.9 / 60; q.hero.z += v.z * 4.9 / 60; } assert.ok(Math.hypot(q.hero.x, q.hero.z) < F.r + 0.3); }); return d.over; };
  for (const [i, R] of REALMS.entries()) { let tries = 0; const N = 8; for (let s = 1; s <= N; s++) { let f = 0; tries++; while (play(R, i, s * 5 + f, Math.min(3, f)) === 'lose') { f++; tries++; assert.ok(f < 6, `${R.boss} 第 ${s} 局连败`); } } assert.ok(tries / N <= 3.2, `${R.boss} 平均 ${tries / N} 次才过`); }
});
const gain = (s, k) => { if (k.prize === 'chest' || k.prize === 'sword') { const o = P.offer(s, k); if (o[0]) { assert.ok(o.length < 2 || o[0].id !== o[1].id); P.take(s, o[0]); } } else if (k.prize === 'spring') P.drink(s, 1); else P.read(s, k.lv, 0.4); P.taken(s, k); };
test('旅程：只求过关与处处探尽，都能走到底，层数不脱节', () => {
  for (let n = 1; n <= 40; n++) for (const all of [false, true]) { const s = P.fresh(n * 13); for (const R of J.REGIONS) {
    assert.equal(s.at, R.id); const l = J.here(s), ks = J.camps(s), order = all ? ks : R.step === 3 ? ks.slice(-1) : ks.slice(0, J.NEED); assert.ok(ks.length >= 3 && ks.length <= 4); assert.deepEqual(ks, J.camps(s), '同档同域'); assert.equal(ks.some((k) => k.kind === 'boss'), R.step === 3); if (R.step < 3) assert.ok(ks.some((k) => k.kind === 'pet'));
    for (const c of order) { const k = J.camp(s, l, c.i); assert.ok(k.waves.length && k.waves.every((w) => w.length && w.every((x) => FOES[x.id]))); assert.ok(Math.abs(s.lv - k.lv) <= 4, `${R.id} 层数 ${s.lv} 对 ${k.lv}`); P.settle(s, k, k.kind === 'pet' ? 'seal' : 'win'); assert.match(P.quest(s)[1], /所得/); gain(s, k); assert.ok(l.won.includes(k.i) && l.took.includes(k.i)); }
    assert.ok(J.opened(s), `${R.id} 山门`); const g = J.gates(s); if (R.i === 15) assert.equal(g.length, 0); else { assert.equal(g[0].look, J.REGIONS[R.i + 1].id); J.enter(s, g[0].look); assert.ok(!J.opened(s), '新域山门未开'); }
  } assert.ok(s.done); assert.ok(s.lv >= 38, `终层 ${s.lv}`); assert.equal(s.owned.length, 10); }
});
test('山门：胜两处方开，恶兽之域须斩恶兽，走过的地方不再设限', () => {
  const s = P.fresh(5), ks = J.camps(s); assert.ok(!J.opened(s)); P.settle(s, ks[2], 'win'); assert.ok(!J.opened(s)); P.settle(s, ks[0], 'win'); assert.ok(J.opened(s)); J.enter(s, 'bamboo'); assert.equal(s.reach, 1); J.enter(s, 'peach'); assert.equal(s.reach, 1); assert.ok(J.opened(s)); assert.deepEqual(s.lands.peach.won, [2, 0], '未清尽，行迹仍在');
  s.reach = 3; J.enter(s, 'lotus'); for (const k of J.camps(s).slice(0, 2)) P.settle(s, k, 'win'); assert.ok(!J.opened(s)); P.settle(s, J.camps(s)[2], 'win'); assert.ok(J.opened(s));
});
test('重游：营地尽清再来，妖气又聚，幽处不复生', () => { const s = P.fresh(5), l = J.here(s); for (const k of J.camps(s)) { P.settle(s, k, 'win'); P.taken(s, k); } P.glean(s, 3, 'herb'); const pet = J.camps(s)[0].head; J.enter(s, 'bamboo'); J.enter(s, 'peach'); assert.equal(l.round, 1); assert.deepEqual([l.won, l.took, l.nook], [[], [], [3]]); assert.notEqual(J.camps(s)[0].head, pet, '换了灵兽'); assert.ok(J.opened(s)); });
test('幽处：每域一匣两简，残简不重得', () => {
  for (let i = 0; i < 16; i++) { const l = J.land(J.REGIONS[i].id, 77 + i), f = J.finds(l, J.NOOKS); assert.equal(f.length, J.NOOKS); assert.equal(f.filter((x) => x === 'chest').length, 1); assert.equal(f.filter((x) => x === 'slip').length, 2); assert.equal(SLIPS[J.REGIONS[i].id].length, 2); }
  const s = P.fresh(); assert.ok(P.isNew(s)); const a = P.glean(s, 0, 'slip'), b = P.glean(s, 1, 'slip'), c = P.glean(s, 2, 'slip'); assert.deepEqual([a.slip, b.slip, c.slip], ['peach0', 'peach1', undefined]); assert.ok(a.gain.xp > 0); assert.ok(!P.isNew(s)); const hp = s.hpUp; P.glean(s, 4, 'spring'); assert.equal(s.hpUp, hp + 1);
});
test('云游：三程一恶兽，三门异境，对手随层数走', () => {
  const s = P.fresh(9); s.done = true; s.lv = 40; J.wander(s, true); for (let i = 0; i < 24; i++) { assert.equal(s.roam.n, i); const ks = J.camps(s), g = J.gates(s); assert.equal(ks.length, 3); assert.equal(ks[2].kind === 'boss', i % 3 === 2); assert.equal(g.length, 3); assert.equal(new Set(g.map((x) => J.region(x.look).realm)).size, 3); assert.ok(!J.opened(s)); for (const k of ks.slice(0, 2)) P.settle(s, k, 'win'); assert.ok(J.opened(s)); J.enter(s, g[i % 3].look, g[i % 3].seed); } assert.ok(J.camps(s)[0].lv > 45); assert.equal(s.best, 25); assert.equal(s.at, 'peach', '主途不动'); J.wander(s, false); assert.equal(J.here(s).look, 'peach');
});
test('护持：败一回叠一层，至多三层，过关即清', () => { const s = P.fresh(), k = J.camps(s)[0]; for (let i = 0; i < 5; i++) P.settle(s, k, 'lose'); assert.equal(s.fails, 3); assert.ok(P.mercy(s).q < 0.75 && P.mercy(s).hpUp === s.hpUp + 12); P.settle(s, k, 'win'); assert.equal(s.fails, 0); });
test('败了不丢东西，只涨少许修为', () => { const s = P.fresh(), k = J.camps(s)[0], b = structuredClone(s), g = P.settle(s, k, 'lose'); assert.ok(g.xp > 0); assert.deepEqual(J.here(s).won, []); assert.equal(s.at, b.at); assert.deepEqual(s.owned, b.owned); });
test('云雾：走近便散，存取不变，坏字当作未散', () => {
  const f = new Fog(80); assert.ok(!f.seen(0, 0)); assert.ok(f.clear(0, 0, 16)); assert.ok(!f.clear(0, 0, 16)); assert.ok(f.seen(0, 0) && f.seen(12, 0) && !f.seen(30, 0) && !f.seen(999, 0)); f.clear(-79, 79, 16); const g = new Fog(80, f.code); assert.deepEqual(g.bits, f.bits); assert.equal(g.n, f.n); assert.equal(f.code.length, 256); assert.equal(new Fog(80, 'zz').n, 0);
});
test('上阵、佩带、心法', () => {
  const s = P.fresh(); P.swap(s, 1, 'bifang'); assert.deepEqual(s.team, ['lushu'], '未收服不能上阵'); s.owned.push('bifang', 'wenyao', 'bo'); P.swap(s, 1, 'bifang'); P.swap(s, 2, 'wenyao'); P.swap(s, 0, 'wenyao'); assert.deepEqual(s.team, ['wenyao', 'bifang', 'lushu']); P.swap(s, 0, 'bo'); assert.equal(s.team[0], 'bo');
  s.baos.hulu = 1; s.baos.fantian = 1; P.wear(s, 'hulu'); P.wear(s, 'fantian'); assert.deepEqual(s.bag, ['hulu', 'fantian']); P.wear(s, 'hulu'); assert.deepEqual(s.bag, ['fantian']); P.wear(s, 'fantian'); assert.equal(s.bag.length, 1, '至少留一件');
  assert.ok(!P.learn(s, ARTS[0].list[0].id) || s.lv >= ARTS[0].lv); s.lv = ARTS[0].lv; assert.equal(P.pending(s), ARTS[0]); P.learn(s, ARTS[0].list[0].id); P.learn(s, ARTS[0].list[1].id); assert.deepEqual(s.arts, [ARTS[0].list[1].id], '同重可改换'); assert.equal(P.pending(s), null);
});
test('存档：往返不变，坏档退回，旧档过继', () => {
  const s = P.fresh(41); s.lv = 23; s.owned.push('bifang', 'jiao'); s.team = ['bifang', 'jiao']; s.swords.chixiao = 3; s.sword = 'chixiao'; s.baos.hulu = 2; s.bag = ['hulu']; s.marks = ['jiao']; s.mods = { jiao: 2 }; s.pace = 0; s.full = false; J.here(s).won.push(1); J.here(s).took.push(1); const f = new Fog(80); f.clear(3, 4, 20); J.here(s).fog = f.code; J.here(s).pos = [3, 4.5]; P.glean(s, 2, 'slip'); const st = mem(); assert.ok(P.store(st, s)); assert.deepEqual(P.load(st), s);
  s.done = true; s.reach = 15; J.wander(s, true); P.store(st, s); assert.deepEqual(P.load(st), s);
  for (const bad of ['', '{', 'null', '[]', '7', '{"v":9}', '{"v":2}', '{"v":3}', '{"v":3,"at":"void","reach":2,"lands":{"peach":{"look":"void","seed":"x"},"bamboo":{"look":"bamboo","seed":4,"won":[9,-1,"a",1],"took":[0,1],"fog":"xyz","pos":[1e9,0]}},"roam":{"look":"ink","seed":3},"slips":["peach7","__proto__0",3]}', '{"v":2,"lv":"x","team":["nope"],"at":{"realm":99,"look":"zz"},"sword":"__proto__","bag":[1],"baos":{"hulu":-4}}', '{"v":3,"lv":1e99,"at":null,"lands":5,"mods":[]}']) { const d = P.load(mem(bad)); assert.ok(d.lv >= 1 && d.lv <= P.CAP && d.team.length && SWORDS[d.sword] && d.bag.length); assert.ok(J.camps(d).length >= 3); assert.ok(J.region(d.at).i <= d.reach); assert.equal(d.roam, null); assert.deepEqual(d.slips, []); if (d.lands.bamboo) assert.deepEqual([d.lands.bamboo.won, d.lands.bamboo.took, d.lands.bamboo.fog, d.lands.bamboo.pos], [[1], [1], '', undefined]); }
  const v1 = P.load(mem(JSON.stringify({ v: 1, lv: 7, xp: 5, owned: ['lushu', 'dangkang', 'bifang'], team: ['lushu', 'dangkang', 'bifang'], marks: ['lushu'], mods: { lushu: 1 }, wins: { taotie: 2 } }))); assert.equal(v1.lv, 7); assert.equal(v1.team.length, 3); assert.equal(v1.at, 'peach'); assert.equal(P.load(null).lv, 1); assert.ok(!P.store(null, s));
  const v2 = P.load(mem(JSON.stringify({ v: 2, lv: 25, at: { realm: 2, step: 3, look: 'wreck', kind: 'pet', seed: 9 }, phase: 'fight', top: 2, swords: { taomu: 2 }, told: ['red', '!gear'] }))); assert.equal(v2.at, 'wreck'); assert.equal(v2.reach, 10); assert.equal(v2.swords.taomu, 2); assert.deepEqual(v2.told, ['!gear']); assert.equal(P.load(mem(JSON.stringify({ v: 2, lv: 40, done: true, top: 3 }))).reach, 15);
});
test('关卡种类都有名号', () => { for (const k of Object.keys(J.PRIZE)) assert.ok(KINDS[k].name && KINDS[k].sign); });
