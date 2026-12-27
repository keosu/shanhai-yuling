/** 成长与存档。纯逻辑，存储由外部注入，可单独测试。 */
import { ARTS, BAO, FOES, PETS, REALMS, SLIPS, SWORDS, cn } from './data.ts';
import { NEED, REGIONS, camp, camps, enter, finds, gates, here, kinds, lookName, opened, region, title, wander, type Camp, type Find, type Land } from './journey.ts';
import { rng } from './noise.ts';

export const CAP = 40, RANK = 5;
/** 战斗快慢三档，乘在交手时的光阴上 */
export const PACES: [string, number][] = [['慢', 0.72], ['适中', 0.86], ['快', 1.05]];
export interface Save {
  v: 3; seed: number; lv: number; xp: number; hpUp: number; team: string[]; owned: string[]; marks: string[]; mods: Record<string, number>; arts: string[]; swords: Record<string, number>; sword: string; baos: Record<string, number>; bag: string[]; wins: Record<string, number>;
  /** 所在之域 */ at: string; lands: Record<string, Land>; /** 最远到过第几域 */ reach: number; done: boolean; /** 云游中的一域 */ roam: Land | null; best: number; /** 拾得的残简，如 peach0 */ slips: string[];
  tally: number; auto: boolean; mute: boolean; pace: number; full: boolean; told: string[]; /** 连败几回，再战便有护持 */ fails: number;
}
export const fresh = (seed = 1): Save => ({ v: 3, seed, lv: 1, xp: 0, hpUp: 0, team: ['lushu'], owned: ['lushu'], marks: [], mods: {}, arts: [], swords: { qingshuang: 1 }, sword: 'qingshuang', baos: { jingping: 1 }, bag: ['jingping'], wins: {}, at: 'peach', lands: {}, reach: 0, done: false, roam: null, best: 0, slips: [], tally: 0, auto: false, mute: false, pace: 1, full: true, told: [], fails: 0 });
/** 还没走过一步 */
export const isNew = (s: Save) => s.tally === 0 && s.lv === 1 && !Object.values(s.lands).some((l) => l.nook.length);
export const need = (lv: number) => 40 + 22 * lv;
export const stageOf = (lv: number) => `${lv}级`;
/** 修仙的说法，只在自己的等级旁作点缀 */
export const phaseOf = (lv: number) => `${REALMS[Math.min(3, Math.floor((lv - 1) / 10))].stage}期`;
/** 某章某图 */
export const placeOf = (look: string) => { const r = region(look); return `第${cn(r.realm + 1)}章 ${REALMS[r.realm].name} · ${r.name}`; };
/** 气血、攻击的外显数值 */
export const hpOf = (s: Save) => Math.round(100 * (1 + 0.1 * (s.lv - 1)) * (1 + s.hpUp * 0.06)); export const atkOf = (s: Save) => Math.round(10 * (1 + 0.1 * (s.lv - 1)) * 10) / 10;

export interface Gain { xp: number; from: number; to: number; joined: string | null; mark: string | null; first: boolean }
/** 修为随对手层数而来：越级者多得，恃强者少得 */
function learnXp(s: Save, lv: number, k: number, g: Gain) { const n = need(lv) * k * Math.max(0.12, Math.min(1.7, 1 - 0.24 * (s.lv - lv))); if (s.lv < CAP) { g.xp += Math.round(n); s.xp += Math.round(n); } while (s.lv < CAP && s.xp >= need(s.lv)) { s.xp -= need(s.lv); s.lv++; } if (s.lv >= CAP) s.xp = 0; g.to = s.lv; }
const none = (s: Save): Gain => ({ xp: 0, from: s.lv, to: s.lv, joined: null, mark: null, first: false });
const imprint = (s: Save, id: string, g: Gain) => { if (id in PETS && !s.marks.includes(id)) { s.marks.push(id); s.mods[id] = 1; g.mark = id; } };
/** 结算一战 */
export function settle(s: Save, k: Camp, r: 'win' | 'seal' | 'lose'): Gain {
  const g = none(s); s.tally++; if (r === 'lose') { s.fails = Math.min(3, s.fails + 1); learnXp(s, k.lv, 0.2, g); return g; } s.fails = 0; g.first = !s.wins[k.head]; s.wins[k.head] = (s.wins[k.head] ?? 0) + 1; const l = here(s); if (!l.won.includes(k.i)) l.won.push(k.i);
  if (r === 'seal') { if (!s.owned.includes(k.head)) { s.owned.push(k.head); g.joined = k.head; if (s.team.length < 3) s.team.push(k.head); } else imprint(s, k.head, g); }
  if (k.kind === 'boss') { const id = [['lushu', 'dangkang'], ['wenyao', 'bo'], ['bifang', 'jiao'], ['tiangou', 'fuzhu']][k.realm].concat(s.owned).find((x) => !s.marks.includes(x)); if (id) imprint(s, id, g); if (k.realm === 3 && !s.roam) s.done = true; }
  learnXp(s, k.lv, k.kind === 'boss' ? 1.7 : k.kind === 'mobs' ? 1.15 : 0.95, g); return g;
}
/** 所得之物的候选：宝匣两件，剑冢一柄。都有了就升品 */
export function offer(s: Save, k: { seed: number; prize: Camp['prize'] }): { type: 'bao' | 'sword'; id: string; rank: number }[] {
  const r = rng(k.seed * 13 + 5), all = Object.keys(k.prize === 'sword' ? SWORDS : BAO), had: Record<string, number> = k.prize === 'sword' ? s.swords : s.baos, type = k.prize === 'sword' ? ('sword' as const) : ('bao' as const), n = 2;
  const els = new Set(s.team.map((x) => PETS[x].el).concat(SWORDS[s.sword].el, s.bag.map((b) => BAO[b].skill.el))), el = (id: string) => (type === 'sword' ? SWORDS[id].el : BAO[id].skill.el);
  // 先给未有的，且优先补队伍所缺的五行
  const w = (id: string) => (had[id] ? 0 : 10) + (els.has(el(id)) ? 0 : 3) + r() * 4 - (had[id] ?? 0), list = all.filter((id) => (had[id] ?? 0) < RANK).map((id) => [w(id), id] as const).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  return list.slice(0, n).map((id) => ({ type, id, rank: (had[id] ?? 0) + 1 }));
}
export function take(s: Save, o: { type: 'bao' | 'sword'; id: string }) { const m = o.type === 'sword' ? s.swords : s.baos, first = !m[o.id]; m[o.id] = Math.min(RANK, (m[o.id] ?? 0) + 1); if (o.type === 'bao' && first && s.bag.length < 2) s.bag.push(o.id); return first; }
/** 这处营地的所得已取 */
export function taken(s: Save, k: Camp) { const l = here(s); if (!l.took.includes(k.i)) l.took.push(k.i); }
/** 护持：败一回，气血厚两成四，敌势弱一成 */
export const mercy = (s: Save) => ({ hpUp: s.hpUp + s.fails * 4, q: 1 - s.fails * 0.1 });
export function drink(s: Save, n: number) { s.hpUp += n; return n; }
export function read(s: Save, lv: number, k: number): Gain { const g = none(s); learnXp(s, lv, k, g); return g; }
/** 拾取幽处之物。残简先给本域未得的 */
export function glean(s: Save, j: number, f: Find): { gain: Gain; slip?: string } {
  const l = here(s), lv = s.roam ? s.lv : REALMS[region(l.look).realm].lv + region(l.look).step * 2; if (!l.nook.includes(j)) l.nook.push(j); if (f === 'spring') { drink(s, 1); return { gain: none(s) }; } if (f === 'chest') return { gain: none(s) };
  let slip: string | undefined; if (f === 'slip') { const own = [0, 1].map((i) => `${l.look}${i}`), all = Object.keys(SLIPS).flatMap((k) => [`${k}0`, `${k}1`]); slip = own.find((x) => !s.slips.includes(x)) ?? (s.roam ? all.find((x) => !s.slips.includes(x)) : undefined); if (slip) s.slips.push(slip); } return { gain: read(s, lv, f === 'herb' ? 0.22 : 0.3), slip };
}

/** 尚未领悟的一重心法 */
export const pending = (s: Save) => ARTS.find((t) => s.lv >= t.lv && !t.list.some((a) => s.arts.includes(a.id))) ?? null;
export function learn(s: Save, id: string) { const t = ARTS.find((q) => q.list.some((a) => a.id === id)); if (!t || s.lv < t.lv) return false; s.arts = s.arts.filter((x) => !t.list.some((a) => a.id === x)); s.arts.push(id); return true; }
/** 上阵与换下；out 为位置，位置空着就补上 */
export function swap(s: Save, out: number, id: string) { if (!s.owned.includes(id)) return; if (out >= s.team.length) { if (!s.team.includes(id) && s.team.length < 3) s.team.push(id); return; } const i = s.team.indexOf(id); if (i >= 0) s.team[i] = s.team[out]; s.team[out] = id; }
/** 佩带法宝：至多两件，满了换下较早的 */
export function wear(s: Save, id: string) { if (!s.baos[id]) return; const i = s.bag.indexOf(id); if (i >= 0) { if (s.bag.length > 1) s.bag.splice(i, 1); return; } s.bag.push(id); if (s.bag.length > 2) s.bag.shift(); }
/** 队伍现有的五行，凑齐才能轮转 */
export const elements = (s: Save) => { const e = new Set<number>([SWORDS[s.sword].el, ...s.bag.map((b) => BAO[b].skill.el), ...s.team.map((t) => PETS[t].el)]); return [0, 1, 2, 3, 4].filter((x) => e.has(x)); };
/** 题签下的一句：眼下该做什么 */
export function quest(s: Save): [string, string] {
  const l = here(s), ks = kinds(l, !!s.roam), left = ks.length - l.won.length, r = region(l.look), next = gates(s)[0], where = s.roam ? `无尽模式 · 第 ${l.n + 1} 张` : placeOf(l.look), due = l.won.find((i) => !l.took.includes(i));
  if (due !== undefined) return [where, '打赢了，奖励就在旁边']; if (!opened(s)) { if (!s.roam && r.step === 3) return [where, `打败${FOES[REALMS[r.realm].boss].name}，才能去下一章`]; return [where, `再打赢 ${NEED - l.won.length} 处营地，传送门就会打开`]; }
  const more = left ? `，这里还有 ${left} 处营地` : ''; if (s.roam) return [where, `传送门已打开，任选一个${more}`]; return [where, next ? `传送门已打开，可去${lookName(next.look)}${more}` : s.done ? `已经通关${more || '，可以去玩无尽模式'}` : '已到最后一张地图']; 
}

const KEY = 'shanhai-yuling';
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
/** 读档。内容不合法时逐项退回初始值，不让坏档卡住游戏；前两版的修为与所得都带过来 */
export function load(st: Store | null, seed = 1): Save {
  const d = fresh(seed); let j: Record<string, unknown>; try { j = JSON.parse(st?.getItem(KEY) ?? 'null'); } catch { return d; } if (!j || typeof j !== 'object' || (j.v !== 1 && j.v !== 2 && j.v !== 3)) return d;
  const has = (o: object, k: unknown): k is string => typeof k === 'string' && Object.hasOwn(o, k), list = (x: unknown, ok: object) => (Array.isArray(x) ? [...new Set(x)].filter((q): q is string => has(ok, q)) : []), int = (x: unknown, lo: number, hi: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.max(lo, Math.min(hi, Math.floor(x))) : lo), obj = (x: unknown) => (x && typeof x === 'object' ? (x as Record<string, unknown>) : {}), nums = (x: unknown, n: number) => (Array.isArray(x) ? [...new Set(x)].filter((q): q is number => Number.isInteger(q) && q >= 0 && q < n) : []);
  d.lv = int(j.lv, 1, CAP); d.xp = int(j.xp, 0, need(d.lv) - 1); d.owned = [...new Set([...d.owned, ...list(j.owned, PETS)])]; const t = list(j.team, PETS).filter((x) => d.owned.includes(x)); if (t.length) d.team = t.slice(0, 3); d.marks = list(j.marks, PETS);
  for (const id of d.marks) { const m = obj(j.mods)[id]; d.mods[id] = j.v === 1 ? (m === 1 ? 2 : 1) : m === 2 ? 2 : 1; } for (const k of Object.keys(FOES)) { const n = int(obj(j.wins)[k], 0, 99999); if (n) d.wins[k] = n; } d.mute = j.mute === true; if (j.v === 1) return d;
  for (const a of Array.isArray(j.arts) ? j.arts : []) if (typeof a === 'string') learn(d, a); d.hpUp = int(j.hpUp, 0, 200); const ranks = (x: unknown, ok: object, base: Record<string, number>) => { for (const k of Object.keys(ok)) { const n = int(obj(x)[k], 0, RANK); if (n) base[k] = n; } }; ranks(j.swords, SWORDS, d.swords); ranks(j.baos, BAO, d.baos);
  if (has(d.swords, j.sword)) d.sword = j.sword; const bag = list(j.bag, d.baos).slice(0, 2); if (bag.length) d.bag = bag; d.done = j.done === true; d.best = int(j.best, 0, 99999); d.tally = int(j.tally, 0, 9999999); d.auto = j.auto === true; d.fails = int(j.fails, 0, 3); d.told = Array.isArray(j.told) ? j.told.filter((x): x is string => typeof x === 'string').slice(0, 60) : [];
  if (j.v === 2) { // 旧档一境六程，折作四域；旧时提点说的是旧玩法，重说一遍
    const a = obj(j.at), top = int(j.top, 0, 3), step = int(a.realm, 0, 3) === top ? Math.min(3, Math.floor((int(a.step, 0, 5) * 4) / 6)) : 3; d.reach = d.done ? 15 : top * 4 + step; d.at = REGIONS[d.reach].id; d.told = d.told.filter((x) => x.startsWith('!')); return d;
  }
  d.seed = int(j.seed, 1, 1e9); d.reach = d.done ? 15 : int(j.reach, 0, 15); d.pace = [0, 1, 2].includes(j.pace as number) ? (j.pace as number) : 1; d.full = j.full !== false; d.slips = Array.isArray(j.slips) ? [...new Set(j.slips)].filter((x): x is string => typeof x === 'string' && /^[a-z]+[01]$/.test(x) && has(SLIPS, x.slice(0, -1))) : [];
  const read1 = (x: unknown, roam: boolean): Land | null => { const o = obj(x); if (!REGIONS.some((r) => r.id === o.look) || typeof o.seed !== 'number') return null; const l: Land = { look: o.look as string, seed: int(o.seed, 1, 1e9), round: int(o.round, 0, 99999), won: [], took: [], nook: nums(o.nook, 12), fog: typeof o.fog === 'string' && /^[0-9a-f]{256}$/.test(o.fog) ? o.fog : '', n: int(o.n, 0, 99999) }, n = kinds(l, roam).length; l.won = nums(o.won, n); l.took = nums(o.took, n).filter((i) => l.won.includes(i)); const p = o.pos; if (Array.isArray(p) && p.length === 2 && p.every((q) => typeof q === 'number' && Math.abs(q) < 200)) l.pos = [p[0], p[1]]; return l; };
  for (const r of REGIONS) { const l = read1(obj(j.lands)[r.id], false); if (l && l.look === r.id) d.lands[r.id] = l; } if (d.done) d.roam = read1(j.roam, true); const at = REGIONS.find((r) => r.id === j.at); d.at = at && at.i <= d.reach ? at.id : REGIONS[d.reach].id; return d;
}
/** 隐私模式下可能写不进去，返回是否成功 */
export const store = (st: Store | null, s: Save) => { try { st!.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } };
export const wipe = (st: Store | null) => { try { st!.removeItem(KEY); } catch { /* 无存档可清 */ } };
export { camp, camps, enter, finds, gates, here, opened, region, title, wander };
