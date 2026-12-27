/** 成长与存档。纯逻辑，存储由外部注入，可单独测试。 */
import { ARTS, BAO, FOES, KINDS, PETS, REALMS, SWORDS, cn, type Kind } from './data.ts';
import { begin, enter, gates, stop, type At, type Stop } from './journey.ts';
import { rng } from './noise.ts';

export const CAP = 40, RANK = 5;
/** phase：这一关走到哪一步。先战、再取所得、再择山门 */
export interface Save {
  v: 2; lv: number; xp: number; hpUp: number; team: string[]; owned: string[]; marks: string[]; mods: Record<string, number>; arts: string[]; swords: Record<string, number>; sword: string; baos: Record<string, number>; bag: string[];
  wins: Record<string, number>; at: At; phase: 'fight' | 'find' | 'gate'; trail: Kind[]; top: number; done: boolean; roam: boolean; best: number; tally: number; auto: boolean; mute: boolean; fast: boolean; told: string[]; /** 这一关已败过几回，再战便有护持 */ fails: number;
}
export function fresh(): Save {
  const s: Save = { v: 2, lv: 1, xp: 0, hpUp: 0, team: ['lushu'], owned: ['lushu'], marks: [], mods: {}, arts: [], swords: { qingshuang: 1 }, sword: 'qingshuang', baos: { jingping: 1 }, bag: ['jingping'], wins: {}, at: { realm: 0, step: 0, look: 'peach', kind: 'open', seed: 1 }, phase: 'fight', trail: ['open'], top: 0, done: false, roam: false, best: 0, tally: 0, auto: false, mute: false, fast: false, told: [], fails: 0 };
  begin(s, 0); return s;
}
export const need = (lv: number) => 40 + 22 * lv;
export const stageOf = (lv: number) => { const i = Math.min(3, Math.floor((lv - 1) / 10)); return `${REALMS[i].stage}${cn(lv - i * 10)}层`; };
/** 气血、攻击的外显数值 */
export const hpOf = (s: Save) => Math.round(100 * (1 + 0.1 * (s.lv - 1)) * (1 + s.hpUp * 0.06)); export const atkOf = (s: Save) => Math.round(10 * (1 + 0.1 * (s.lv - 1)) * 10) / 10;

export interface Gain { xp: number; from: number; to: number; joined: string | null; mark: string | null; first: boolean }
function learnXp(s: Save, n: number, g: Gain) { g.xp += s.lv >= CAP ? 0 : Math.round(n); s.xp += g.xp; while (s.lv < CAP && s.xp >= need(s.lv)) { s.xp -= need(s.lv); s.lv++; } if (s.lv >= CAP) s.xp = 0; g.to = s.lv; }
const none = (s: Save): Gain => ({ xp: 0, from: s.lv, to: s.lv, joined: null, mark: null, first: false });
const imprint = (s: Save, id: string, g: Gain) => { if (id in PETS && !s.marks.includes(id)) { s.marks.push(id); s.mods[id] = 1; g.mark = id; } };
/** 结算一战 */
export function settle(s: Save, k: Stop, r: 'win' | 'seal' | 'lose'): Gain {
  const g = none(s); s.tally++; if (r === 'lose') { s.fails = Math.min(3, s.fails + 1); learnXp(s, need(k.lv) * 0.3, g); return g; } s.fails = 0; g.first = !s.wins[k.head]; s.wins[k.head] = (s.wins[k.head] ?? 0) + 1; s.phase = 'find';
  if (r === 'seal') { if (!s.owned.includes(k.head)) { s.owned.push(k.head); g.joined = k.head; if (s.team.length < 3) s.team.push(k.head); } else imprint(s, k.head, g); }
  if (k.kind === 'boss') { const id = [['lushu', 'dangkang'], ['wenyao', 'bo'], ['bifang', 'jiao'], ['tiangou', 'fuzhu']][k.realm].concat(s.owned).find((x) => !s.marks.includes(x)); if (id) imprint(s, id, g); if (k.realm === 3 && !s.roam) s.done = true; }
  if (s.roam) s.best = Math.max(s.best, k.step + 1); learnXp(s, need(k.lv) * (k.kind === 'boss' ? 2.2 : k.kind === 'mobs' ? 1.7 : 1.35), g); return g;
}
/** 所得之物的候选：宝匣两件，剑冢一柄。都有了就升品 */
export function offer(s: Save, k: Stop): { type: 'bao' | 'sword'; id: string; rank: number }[] {
  const r = rng(k.seed * 13 + 5), all = Object.keys(k.prize === 'sword' ? SWORDS : BAO), had: Record<string, number> = k.prize === 'sword' ? s.swords : s.baos, type = k.prize === 'sword' ? ('sword' as const) : ('bao' as const), n = 2;
  const els = new Set(s.team.map((x) => PETS[x].el).concat(SWORDS[s.sword].el, s.bag.map((b) => BAO[b].skill.el))), el = (id: string) => (type === 'sword' ? SWORDS[id].el : BAO[id].skill.el);
  // 先给未有的，且优先补队伍所缺的五行
  const w = (id: string) => (had[id] ? 0 : 10) + (els.has(el(id)) ? 0 : 3) + r() * 4 - (had[id] ?? 0), list = all.filter((id) => (had[id] ?? 0) < RANK).map((id) => [w(id), id] as const).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  return list.slice(0, n).map((id) => ({ type, id, rank: (had[id] ?? 0) + 1 }));
}
export function take(s: Save, o: { type: 'bao' | 'sword'; id: string }) { const m = o.type === 'sword' ? s.swords : s.baos, isNew = !m[o.id]; m[o.id] = Math.min(RANK, (m[o.id] ?? 0) + 1); if (o.type === 'bao' && isNew && s.bag.length < 2) s.bag.push(o.id); s.phase = 'gate'; return isNew; }
/** 护持：败一回，气血厚两成四，敌势弱一成 */
export const mercy = (s: Save) => ({ hpUp: s.hpUp + s.fails * 4, q: 1 - s.fails * 0.1 });
export function drink(s: Save, k: Stop) { const n = k.kind === 'spring' ? 2 : 1; s.hpUp += n; s.phase = 'gate'; return n; }
export function read(s: Save, k: Stop): Gain { const g = none(s); learnXp(s, need(k.lv) * (k.kind === 'stele' ? 1.1 : 0.5), g); s.phase = 'gate'; return g; }

/** 尚未领悟的一重心法 */
export const pending = (s: Save) => ARTS.find((t) => s.lv >= t.lv && !t.list.some((a) => s.arts.includes(a.id))) ?? null;
export function learn(s: Save, id: string) { const t = ARTS.find((q) => q.list.some((a) => a.id === id)); if (!t || s.lv < t.lv) return false; s.arts = s.arts.filter((x) => !t.list.some((a) => a.id === x)); s.arts.push(id); return true; }
/** 上阵与换下；out 为位置，位置空着就补上 */
export function swap(s: Save, out: number, id: string) { if (!s.owned.includes(id)) return; if (out >= s.team.length) { if (!s.team.includes(id) && s.team.length < 3) s.team.push(id); return; } const i = s.team.indexOf(id); if (i >= 0) s.team[i] = s.team[out]; s.team[out] = id; }
/** 佩带法宝：至多两件，满了换下较早的 */
export function wear(s: Save, id: string) { if (!s.baos[id]) return; const i = s.bag.indexOf(id); if (i >= 0) { if (s.bag.length > 1) s.bag.splice(i, 1); return; } s.bag.push(id); if (s.bag.length > 2) s.bag.shift(); }
/** 队伍现有的五行，凑齐才能轮转 */
export const elements = (s: Save) => { const e = new Set<number>([SWORDS[s.sword].el, ...s.bag.map((b) => BAO[b].skill.el), ...s.team.map((t) => PETS[t].el)]); return [0, 1, 2, 3, 4].filter((x) => e.has(x)); };
export function goal(s: Save, k: Stop): [string, string] {
  const where = s.roam ? `云游第${cn(k.step + 1)}程` : `${REALMS[k.realm].name}第${cn(k.step + 1)}程`;
  if (s.phase === 'fight') return [where, k.kind === 'boss' ? `${FOES[k.head].name}在前，走近便战` : FOES[k.head].mob || k.waves.length > 1 ? '前方有精怪盘踞，走近便战' : `前方有${FOES[k.head].name}出没，走近便战`];
  if (s.phase === 'find') return [where, { chest: '宝匣已现，走近开启', sword: '剑鸣于石，走近拔取', spring: '灵泉涌动，走近饮之', stele: '古碑有字，走近观之' }[k.prize]]; return [where, k.kind === 'boss' && !s.roam ? '山门已开，前路是新的一境' : '山门已开，择一而入'];
}

const KEY = 'shanhai-yuling';
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
/** 读档。内容不合法时逐项退回初始值，不让坏档卡住游戏；第一版存档带着灵兽、灵印、层数过来 */
export function load(st: Store | null): Save {
  const d = fresh(); let j: Record<string, unknown>; try { j = JSON.parse(st?.getItem(KEY) ?? 'null'); } catch { return d; } if (!j || typeof j !== 'object' || (j.v !== 1 && j.v !== 2)) return d;
  const has = (o: object, k: unknown): k is string => typeof k === 'string' && Object.hasOwn(o, k), list = (x: unknown, ok: object) => (Array.isArray(x) ? [...new Set(x)].filter((q): q is string => has(ok, q)) : []), int = (x: unknown, lo: number, hi: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.max(lo, Math.min(hi, Math.floor(x))) : lo), obj = (x: unknown) => (x && typeof x === 'object' ? (x as Record<string, unknown>) : {});
  d.lv = int(j.lv, 1, CAP); d.xp = int(j.xp, 0, need(d.lv) - 1); d.owned = [...new Set([...d.owned, ...list(j.owned, PETS)])]; const t = list(j.team, PETS).filter((x) => d.owned.includes(x)); if (t.length) d.team = t.slice(0, 3); d.marks = list(j.marks, PETS);
  for (const id of d.marks) { const m = obj(j.mods)[id]; d.mods[id] = j.v === 1 ? (m === 1 ? 2 : 1) : m === 2 ? 2 : 1; } for (const k of Object.keys(FOES)) { const n = int(obj(j.wins)[k], 0, 99999); if (n) d.wins[k] = n; } d.mute = j.mute === true; d.fast = j.fast === true; if (j.v === 1) return d;
  for (const a of Array.isArray(j.arts) ? j.arts : []) if (typeof a === 'string') learn(d, a); d.hpUp = int(j.hpUp, 0, 200); const ranks = (x: unknown, ok: object, base: Record<string, number>) => { for (const k of Object.keys(ok)) { const n = int(obj(x)[k], 0, RANK); if (n) base[k] = n; } }; ranks(j.swords, SWORDS, d.swords); ranks(j.baos, BAO, d.baos);
  if (has(d.swords, j.sword)) d.sword = j.sword; const bag = list(j.bag, d.baos).slice(0, 2); if (bag.length) d.bag = bag; d.done = j.done === true; d.top = int(j.top, 0, REALMS.length - 1); d.best = int(j.best, 0, 99999); d.tally = int(j.tally, 0, 9999999); d.auto = j.auto === true; d.fails = int(j.fails, 0, 3); d.told = Array.isArray(j.told) ? j.told.filter((x): x is string => typeof x === 'string').slice(0, 40) : [];
  const a = obj(j.at), realm = int(a.realm, 0, REALMS.length - 1), look = REALMS.flatMap((r) => r.looks).find((l) => l.id === a.look), ok = look && has(KINDS, a.kind) && typeof a.seed === 'number' && Number.isFinite(a.seed) && (j.phase === 'fight' || j.phase === 'find' || j.phase === 'gate'); d.roam = j.roam === true && d.done;
  if (ok) { d.at = { realm, step: int(a.step, 0, d.roam ? 9999 : 5), look: look.id, kind: a.kind as Kind, seed: int(a.seed, 1, 1e9) }; if (has(PETS, a.pet)) d.at.pet = a.pet; d.phase = j.phase as Save['phase']; d.trail = (Array.isArray(j.trail) ? j.trail : []).filter((x): x is Kind => has(KINDS, x)).slice(-60); d.top = Math.max(d.top, realm); } else begin(d, d.top); return d;
}
/** 隐私模式下可能写不进去，返回是否成功 */
export const store = (st: Store | null, s: Save) => { try { st!.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } };
export const wipe = (st: Store | null) => { try { st!.removeItem(KEY); } catch { /* 无存档可清 */ } };
export { begin, enter, gates, stop };
