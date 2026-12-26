/** 用三种打法各自对局,检查难度:乱打应当输,懂五行应当赢。 */
import { Battle, FOES } from '../src/core/battle.ts';
// 可选参数:气血 攻击 护体,用来试数值
const [hp0, atk0, ar0] = process.argv.slice(2).map(Number); if (hp0) Object.assign(FOES.taotie, { hp: hp0, atk: atk0, armor: ar0 });
const T = ['lushu', 'wenyao', 'bifang'];
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const clone = (b) => { const c = Object.create(Battle.prototype); Object.assign(c, structuredClone({ ...b })); return c; };
const acts = (b) => { const o = []; for (const i of [0, 1, 2]) { for (const g of [false, true]) if (!b.why(i, g)) o.push((x) => x.act(i, g)); if (b.canGuard(i)) o.push((x) => x.guard(i)); } if (!b.whySeal()) o.push((x) => x.seal()); return o; };
const value = (b) => b.over === 'win' || b.over === 'sealed' ? 1e4 - b.turn * 20 + b.units.reduce((s, u) => s + u.hp, 0) : b.over === 'lose' ? -1e4 : b.units.reduce((s, u) => s + (u.hp > 0 ? 45 + u.hp : 0), 0) * 1.1 - b.foe.hp - b.foe.armor * 14 + (b.foe.broken ? 45 : 0);
/** 枚举本回合全部出招组合 */
const lines = (b) => { const out = []; const go = (s) => { const e = clone(s); e.end(); out.push(e); if (!s.over) for (const a of acts(s)) { const n = clone(s); a(n); if (n.over) out.push(n); else go(n); } }; go(b); return out; };
const smart = (b) => lines(b).map((x) => [x.over ? value(x) : Math.max(...lines(x).map(value)), x]).reduce((m, o) => (o[0] > m[0] ? o : m))[1];
const casual = (b) => lines(b).map((x) => [value(x), x]).reduce((m, o) => (o[0] > m[0] ? o : m))[1];
const random = (b) => { const n = clone(b); for (let k = 0; k < 4 && !n.over; k++) { const a = acts(n); if (!a.length) break; a[Math.floor(rnd() * a.length)](n); } n.end(); return n; };
/** 只按固定顺序普攻,不看五行;六种顺序取平均 */
const ORD = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const mash = (b, k) => { const n = clone(b); for (const i of ORD[k % 6]) if (!n.over) n.act(i, false); n.end(); return n; };
const run = (team, foe, o, f, N) => { let win = 0, turns = 0, hp = 0, all = 0; for (let k = 0; k < N; k++) { let b = new Battle(team, foe, o); all = b.units.reduce((q, u) => q + u.max, 0); while (!b.over && b.turn < 40) b = f(b, k); if (b.over === 'win' || b.over === 'sealed') { win++; turns += b.turn; hp += b.units.reduce((q, u) => q + u.hp, 0); } } return `${((win / N) * 100).toFixed(0).padStart(3)}%${win ? ` ${(turns / win).toFixed(1)}回合 余${((hp / win / all) * 100).toFixed(0)}%` : ''}`; };
const WAYS = [['熟手', casual, 1], ['只按普攻', mash, 6], ['随机', random, 200]], D = ['dangkang', 'wenyao', 'bifang'], N = ['lushu', 'dangkang', 'bifang'];
const show = (title, team, foe, o = {}) => console.log(title.padEnd(16, '\u3000'), WAYS.map(([n, f, k]) => `${n} ${run(team, foe, o, f, k)}`).join('  |  '));
if (hp0) show('饕餮', T, 'taotie'); else {
  console.log('同层 深思  当康', run(T, 'dangkang', {}, smart, 1), ' 饕餮', run(T, 'taotie', {}, smart, 1));
  show('当康 一层', T, 'dangkang'); show('毕方 一层', T, 'bifang'); show('毕方 五层', T, 'bifang', { lv: 5, foeLv: 5 }); show('文鳐 原队', T, 'wenyao'); show('文鳐 带当康', N, 'wenyao'); show('文鳐 五层带当康', N, 'wenyao', { lv: 5, foeLv: 5 });
  for (const lv of [1, 3, 5, 6, 8, 10]) show(`${lv}层战六层饕餮`, T, 'taotie', { lv, foeLv: 6 });
  show('当康替鹿蜀 六层', D, 'taotie', { lv: 6, foeLv: 6 }); for (const a of [['xu'], ['sheng'], ['hou'], ['hou', 'feng'], ['hou', 'cang'], ['hou', 'gui']]) show(`六层 ${a.join('+')}`, T, 'taotie', { lv: 6, foeLv: 6, arts: a });
  show('十层战十层', T, 'taotie', { lv: 10, foeLv: 10 }); for (const a of ['liu', 'cheng', 'yu']) show(`十层 hou+feng+${a}`, T, 'taotie', { lv: 10, foeLv: 10, arts: ['hou', 'feng', a] });
}
