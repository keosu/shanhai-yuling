/** 成长与存档。纯逻辑，存储由外部注入，可单独测试。 */
import type { ArtId } from './battle';

export const CAP = 10, BOSS_LV = 6;
const NUM = '零一二三四五六七八九十'; export const cn = (n: number) => NUM[n] ?? String(n);
export interface Art { id: ArtId; name: string; desc: string }
/** 炼气三、六、九层各悟一门，三择其一 */
export const ARTS: { lv: number; name: string; list: [Art, Art, Art] }[] = [
  { lv: 3, name: '初窥门径', list: [{ id: 'xu', name: '蓄灵', desc: '每场战斗首回合灵力加二' }, { id: 'sheng', name: '生生', desc: '借相生出手的灵兽，回复自身气血' }, { id: 'hou', name: '厚土', desc: '护灵只受四分之一伤害' }] },
  { lv: 6, name: '登堂入室', list: [{ id: 'feng', name: '锋芒', desc: '相克之伤由一倍半增至一又四分之三' }, { id: 'cang', name: '藏锋', desc: '未用的灵力留到下回合，至多两点' }, { id: 'gui', name: '归元', desc: '破势之时，全体灵兽回复一成' }] },
  { lv: 9, name: '炉火纯青', list: [{ id: 'liu', name: '流云', desc: '每回合首个本命技不耗灵力' }, { id: 'cheng', name: '乘胜', desc: '破势的增伤多延续一回合' }, { id: 'yu', name: '余烬', desc: '灼烧伤害加倍' }] },
];
export interface Save { v: 1; lv: number; xp: number; team: string[]; owned: string[]; marks: string[]; mods: Record<string, number>; arts: string[]; wins: Record<string, number>; night: boolean; mute: boolean; fast: boolean }
export const fresh = (): Save => ({ v: 1, lv: 1, xp: 0, team: ['lushu', 'wenyao', 'bifang'], owned: ['lushu', 'wenyao', 'bifang'], marks: [], mods: {}, arts: [], wins: {}, night: false, mute: false, fast: false });
/** 升到下一层所需修为 */
export const need = (lv: number) => 50 + 25 * lv;

export interface Gain { xp: number; from: number; to: number; joined: boolean; mark: string | null; first: boolean }
/** 结算一场战斗，直接改写存档 */
export function settle(s: Save, foe: string, foeLv: number, r: 'win' | 'lose' | 'sealed'): Gain {
  const g: Gain = { xp: 0, from: s.lv, to: s.lv, joined: false, mark: null, first: false }; if (r === 'lose') return g;
  let xp = foe === 'taotie' ? 200 + 30 * foeLv : 70 + 15 * foeLv; g.first = !s.wins[foe]; s.wins[foe] = (s.wins[foe] ?? 0) + 1;
  const mark = foe === 'taotie' ? 'lushu' : foe;
  if (r === 'sealed' && !s.owned.includes(foe)) { s.owned.push(foe); g.joined = true; xp = Math.round(xp / 2); }
  else if ((r === 'sealed' || foe === 'taotie') && !s.marks.includes(mark)) { s.marks.push(mark); g.mark = mark; if (r === 'sealed') xp = Math.round(xp / 2); }
  g.xp = s.lv >= CAP ? 0 : xp; s.xp += g.xp; while (s.lv < CAP && s.xp >= need(s.lv)) { s.xp -= need(s.lv); s.lv++; } if (s.lv >= CAP) s.xp = 0; g.to = s.lv; return g;
}
/** 尚未领悟的一重心法 */
export const pending = (s: Save) => ARTS.find((t) => s.lv >= t.lv && !t.list.some((a) => s.arts.includes(a.id))) ?? null;
export function learn(s: Save, id: string) { const t = ARTS.find((q) => q.list.some((a) => a.id === id)); if (!t || s.lv < t.lv) return false; s.arts = s.arts.filter((x) => !t.list.some((a) => a.id === x)); s.arts.push(id); return true; }
/** 对手的层数：山中灵兽与你同进退，饕餮初见为六层，再临为十层 */
export const foeLevel = (s: Save, foe: string) => (foe === 'taotie' ? (s.wins.taotie ? CAP : BOSS_LV) : foe === 'dangkang' && !s.wins.dangkang ? 1 : s.lv);
/** 上阵与换下；始终保持三只 */
export function swap(s: Save, out: number, id: string) { if (!s.owned.includes(id)) return; const i = s.team.indexOf(id); if (i >= 0) s.team[i] = s.team[out]; s.team[out] = id; }
export function goal(s: Save) {
  if (!s.owned.includes('dangkang')) return ['收服当康', '过石桥往草甸，以鹿蜀破其势，待气血低于四成时封灵'];
  if (!s.wins.taotie) return s.lv < BOSS_LV ? [`历练至炼气${cn(BOSS_LV)}层`, '南坡昼有毕方、夜有文鳐，草甸仍有当康出没'] : ['斩饕餮', '拾级而上，祭坛之上恶兽正眠'];
  const left = ['bifang', 'wenyao', 'dangkang'].filter((x) => !s.marks.includes(x)); if (left.length) return ['集齐灵印', `再度封灵可得灵印，尚缺${left.map((x) => ({ bifang: '毕方', wenyao: '文鳐', dangkang: '当康' })[x]).join('、')}`];
  return s.lv < CAP ? [`修至炼气${cn(CAP)}层`, '饕餮戾气复聚，已是十层修为'] : ['第一境圆满', '炼气大成，山海尚远'];
}

const KEY = 'shanhai-yuling';
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
/** 读档。内容不合法时逐项退回初始值，不让坏档卡住游戏 */
export function load(st: Store | null): Save {
  const d = fresh(); let j: Partial<Save>; try { j = JSON.parse(st?.getItem(KEY) ?? 'null'); } catch { return d; } if (!j || typeof j !== 'object' || j.v !== 1) return d;
  const ids = ['lushu', 'wenyao', 'bifang', 'dangkang'], list = (x: unknown, ok: string[]) => (Array.isArray(x) ? [...new Set(x)].filter((q): q is string => ok.includes(q)) : []), int = (x: unknown, lo: number, hi: number) => (typeof x === 'number' && Number.isFinite(x) ? Math.max(lo, Math.min(hi, Math.floor(x))) : lo);
  d.lv = int(j.lv, 1, CAP); d.xp = int(j.xp, 0, need(d.lv) - 1); d.owned = [...new Set([...d.owned, ...list(j.owned, ids)])]; const t = list(j.team, d.owned); if (t.length === 3) d.team = t; d.marks = list(j.marks, ids);
  for (const id of d.marks) { const m = j.mods?.[id]; if (m === 0 || m === 1) d.mods[id] = m; } for (const a of list(j.arts, ARTS.flatMap((x) => x.list.map((y) => y.id)))) learn(d, a);
  if (j.wins && typeof j.wins === 'object') for (const k of [...ids, 'taotie']) { const n = int(j.wins[k], 0, 9999); if (n) d.wins[k] = n; } d.night = j.night === true; d.mute = j.mute === true; d.fast = j.fast === true; return d;
}
/** 隐私模式下可能写不进去，返回是否成功 */
export const store = (st: Store | null, s: Save) => { try { st!.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } };
export const wipe = (st: Store | null) => { try { st!.removeItem(KEY); } catch { /* 无存档可清 */ } };
