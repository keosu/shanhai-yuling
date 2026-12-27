/** 山海：十六域，每域几处营地、几处幽处。布置只由存档里的种子决定，同一种子必得同一布置。 */
import { FOES, KINDS, REALMS, type Kind } from './data.ts';
import { rng } from './noise.ts';
import type { Save } from './progress.ts';

export type Prize = 'chest' | 'sword' | 'spring' | 'stele';
/** 幽处所藏：宝匣、灵泉、灵芝、残简 */
export type Find = 'chest' | 'spring' | 'herb' | 'slip';
/** 一域的行迹。round 为妖气几度重聚；n 为云游第几程 */
export interface Land { look: string; seed: number; round: number; won: number[]; took: number[]; nook: number[]; fog: string; n: number; pos?: [number, number] }
export interface Camp { i: number; realm: number; step: number; look: string; kind: Kind; seed: number; lv: number; waves: { id: string; lv: number; echo?: boolean; q?: number }[][]; /** 名号所系之敌 */ head: string; prize: Prize }
export interface Region { id: string; name: string; realm: number; step: number; i: number }

export const REGIONS: Region[] = REALMS.flatMap((r, realm) => r.looks.map((l, step) => ({ id: l.id, name: l.name, realm, step, i: realm * 4 + step })));
const BY = new Map(REGIONS.map((r) => [r.id, r]));
export const region = (look: string) => BY.get(look) ?? REGIONS[0];
export const lookName = (id: string) => region(id).name;
export const PRIZE: Record<Kind, Prize> = { pet: 'spring', bao: 'chest', sword: 'sword', spring: 'spring', stele: 'stele', mobs: 'stele', boss: 'chest' };
/** 胜几处营地，山门便开 */
export const NEED = 2, NOOKS = 6;

export const land = (look: string, seed: number, n = 0): Land => ({ look, seed, round: 0, won: [], took: [], nook: [], fog: '', n });
/** 眼下所在的一域 */
export const here = (s: Save): Land => (s.roam ? s.roam : (s.lands[s.at] ??= land(s.at, seedOf(s, s.at))));
const seedOf = (s: Save, look: string) => 1 + ((s.seed * 7907 + region(look).i * 60013 + 17) % 999983);

/** 一域有哪几处营地。头一处离入口最近，恶兽总在最深处 */
export function kinds(l: Land, roam: boolean): Kind[] {
  const r = rng(l.seed * 53 + l.round * 977 + 3), of = <T,>(...x: T[]) => x[Math.floor(r() * x.length)], { realm, step } = region(l.look);
  if (roam) { const all: Kind[] = ['pet', 'bao', 'mobs', 'stele', 'spring', 'sword'], out: Kind[] = []; while (out.length < 3) out.push(all.splice(Math.floor(r() * all.length), 1)[0]); if (l.n % 3 === 2) out[2] = 'boss'; return out; }
  if (step === 0) return ['pet', 'sword', realm ? of<Kind>('mobs', 'spring', 'stele') : 'mobs'];
  if (step === 1) return [of<Kind>('mobs', 'stele'), 'pet', 'bao'];
  if (step === 2) { const k: Kind[] = [of<Kind>('bao', 'spring'), 'pet', of<Kind>('stele', 'mobs')]; if (r() < 0.6) k.push(of<Kind>('sword', 'mobs')); return k; }
  return [of<Kind>('mobs', 'stele'), of<Kind>('spring', 'bao'), 'boss'];
}
export function camp(s: Save, l: Land, i: number): Camp {
  const { realm, step } = region(l.look), R = REALMS[realm], kind = kinds(l, !!s.roam)[i], seed = 1 + ((l.seed * 17 + l.round * 1009 + i * 131) % 999983), r = rng(seed * 31 + 7), lv = s.roam ? Math.max(1, s.lv + Math.floor(l.n / 2)) : R.lv + step * 2 + Math.min(2, i);
  const of = (id: string, echo?: boolean) => (echo ? { id, lv, echo } : { id, lv }), m = R.mobs, any = () => m[Math.floor(r() * m.length)], old = realm === 3 && !s.roam; let w: Camp['waves'];
  if (kind === 'boss') w = [[of(R.boss)]];
  else if (kind === 'pet') w = [[of(R.pets[(step + l.round + l.n) % 3])]];
  else if (kind === 'sword') w = [[of('mob3'), of('mob3')], old ? [of('qiongqi', true)] : [of('mob3'), of(any()), of('mob3')]];
  else if (kind === 'stele') w = [[of('mob2'), of('mob2')], old ? [of('taotie', true)] : [of('mob2'), of(any()), of('mob2')]];
  else if (kind === 'spring') w = [[of('mob4'), of('mob0')], [of('mob4'), of('mob0'), of('mob4')]];
  else if (kind === 'bao') w = [[of('mob1'), of('mob1')], old ? [of('taowu', true)] : [of(any()), of('mob1'), of(any())]];
  else w = [[any(), any()], [any(), any(), any()]].map((x) => x.map((id) => of(id)));
  // 同伴未满三只时，对手也弱些
  if (s.team.length < 3) w = w.map((x) => x.map((e) => ({ ...e, q: s.team.length < 2 ? 0.55 : 0.78 })));
  const last = w[w.length - 1]; return { i, realm, step, look: l.look, kind, seed, lv, waves: w, head: last[Math.floor(last.length / 2)].id, prize: PRIZE[kind] };
}
export const camps = (s: Save, l = here(s)) => kinds(l, !!s.roam).map((_, i) => camp(s, l, i));
/** 幽处各藏什么。每域必有一匣，灵泉隔域才有 */
export function finds(l: Land, n: number): Find[] {
  const spring = region(l.look).step % 2 === 0, bag: Find[] = ['chest', 'slip', 'herb', spring ? 'spring' : 'herb', 'slip', 'herb', 'herb', 'herb'], out = bag.slice(0, n), r = rng(l.seed * 71 + 9);
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out;
}
/** 敌有名号：灵兽与恶兽 */
export const named = (k: Camp) => k.kind === 'pet' || k.kind === 'boss';
/** 灵光的颜色 */
export const hue = (k: Camp) => (named(k) ? FOES[k.head].el : { bao: 1, sword: 3, spring: 4, stele: 2, mobs: 0 }[k.kind as 'bao']);
export const title = (k: Camp) => (named(k) ? FOES[k.head].name : KINDS[k.kind].name);

/** 山门开了没有：早已走过的地方不再设限 */
export function opened(s: Save, l = here(s)) { if (s.roam) return l.won.length >= NEED; const { i, step } = region(l.look); if (i < s.reach) return true; return step === 3 ? l.won.some((c) => kinds(l, false)[c] === 'boss') || (i === 15 && s.done) : l.won.length >= NEED; }
/** 门后何处。云游三门任选；末域之后无门 */
export function gates(s: Save, l = here(s)): { look: string; seed: number }[] {
  if (s.roam) { const r = rng(l.seed ^ (l.n * 7919 + 101)), all = REGIONS.filter((x) => x.id !== l.look).map((x) => x.id), out: { look: string; seed: number }[] = []; while (out.length < 3) { const look = all[Math.floor(r() * all.length)]; if (out.every((o) => region(o.look).realm !== region(look).realm)) out.push({ look, seed: 1 + Math.floor(r() * 1e6) }); } return out; }
  const n = REGIONS[region(l.look).i + 1]; return n ? [{ look: n.id, seed: seedOf(s, n.id) }] : [];
}
/** 走进山门，或循图前往。营地尽清的旧地重游，妖气又聚 */
export function enter(s: Save, look: string, seed?: number) {
  s.fails = 0; if (s.roam) { s.roam = land(look, seed ?? 1, s.roam.n + 1); s.best = Math.max(s.best, s.roam.n + 1); return; }
  s.at = look; s.reach = Math.max(s.reach, region(look).i); const l = here(s), n = kinds(l, false).length; delete l.pos; if (l.took.length >= n) { l.round++; l.won = []; l.took = []; }
}
/** 去往四海云游，或自云游归来 */
export function wander(s: Save, on: boolean) { s.fails = 0; if (!on) { s.roam = null; delete here(s).pos; return; } const r = rng(s.seed * 31 + s.tally * 97 + 5); s.roam = land(REGIONS[Math.floor(r() * 16)].id, 1 + Math.floor(r() * 1e6)); s.best = Math.max(s.best, 1); }
