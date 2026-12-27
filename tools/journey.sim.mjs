/** 从头走到尾,看层数、所得、难度是否跟得上。node tools/journey.sim.mjs [局数] */
import * as P from '../src/core/progress.ts'; import { play } from './balance.mjs'; import { REALMS } from '../src/core/data.ts';
const N = +(process.argv[2] ?? 4), way = process.argv[3] ?? 'dodge', pol = process.argv[4] ?? 'auto';
for (let n = 1; n <= N; n++) { const s = P.fresh(); s.tally = n * 11; P.begin(s, 0); const log = []; let time = 0, lose = 0, guard = 0;
  while (!s.done && guard++ < 90) { const k = P.stop(s); let p; while ((p = P.pending(s))) P.learn(s, p.list[n % 3].id);
    // 配队:尽量凑齐五行
    let bs = 0; const own = s.owned.length < 3 ? [] : s.owned; for (const sw of Object.keys(s.swords)) for (const a of own) for (const b of own) for (const c of own) for (const x of Object.keys(s.baos)) for (const y of Object.keys(s.baos)) { if (a === b || b === c || a === c) continue; const t = { ...s, sword: sw, team: [a, b, c], bag: x === y ? [x] : [x, y] }, v = P.elements(t).length + (x !== y ? 0.5 : 0) + s.swords[sw] * 0.01; if (v > bs) { bs = v; Object.assign(s, { sword: sw, team: [a, b, c], bag: t.bag }); } }
    const r = play({ lv: s.lv, hpUp: s.hpUp, sword: s.sword, swordRank: s.swords[s.sword], baos: s.bag, baoRank: s.baos, team: s.team, mods: s.mods, arts: s.arts, waves: k.waves }, way, guard, pol); time += r.t; const lv = s.lv; P.settle(s, k, r.r ?? 'lose'); if (r.r === 'lose' || !r.r) lose++;
    log.push(`${k.kind}${k.kind === 'pet' || k.kind === 'boss' ? ':' + k.head : ''} ${lv}/${k.lv} ${r.r === 'lose' ? '败' : Math.round(r.hp * 100) + '%'} ${Math.round(r.t)}s`); if (r.r === 'lose' || !r.r) continue;
    if (k.prize === 'chest' || k.prize === 'sword') { const o = P.offer(s, k); if (o.length) P.take(s, o[0]); else s.phase = 'gate'; } else if (k.prize === 'spring') P.drink(s, k); else P.read(s, k);
    const g = P.gates(s); if (!g.length) { console.log(`#${n} ${REALMS[k.realm].name}: ` + log.splice(0).join(' | ')); if (s.done) break; P.begin(s, k.realm + 1); } else P.enter(s, g[(n + guard) % g.length]); }
  console.log(`#${n} 终:${s.lv}层 战${Math.round(time / 60)}分钟 败${lose} 灵兽${s.owned.length} 灵印${s.marks.length} 剑${Object.keys(s.swords).length} 宝${Object.keys(s.baos).length} 气血+${s.hpUp}`); }
