/** 旅程：当前这一关是什么、下一步有哪几扇山门。只依赖存档，同一存档必得同一结果。 */
import { FOES, KINDS, PETS, REALMS, type Kind } from './data.ts';
import { rng } from './noise.ts';
import type { Save } from './progress.ts';

export interface At { realm: number; step: number; look: string; kind: Kind; seed: number; pet?: string }
export interface Stop extends At { lv: number; waves: { id: string; lv: number; echo?: boolean; q?: number }[][]; /** 名号所系之敌 */ head: string; prize: Prize }
export type Prize = 'chest' | 'sword' | 'spring' | 'stele';
export const STEPS = 6, LV = [0, 2, 4, 5, 7, 9];
export const PRIZE: Record<Kind, Prize> = { open: 'chest', pet: 'spring', bao: 'chest', sword: 'sword', spring: 'spring', stele: 'stele', mobs: 'stele', boss: 'chest' };

/** 第几层的对手。云游随你同进退 */
export const lvAt = (s: Save, a: At) => (s.roam ? Math.max(1, s.lv + Math.floor(a.step / 3)) : REALMS[a.realm].lv + LV[a.step]);
export function stop(s: Save, a: At = s.at): Stop {
  const R = REALMS[a.realm], lv = lvAt(s, a), r = rng(a.seed * 31 + 7), of = (id: string, echo?: boolean) => (echo ? { id, lv, echo } : { id, lv }), m = R.mobs, any = () => m[Math.floor(r() * m.length)]; let w: { id: string; lv: number; echo?: boolean }[][];
  const old = a.realm === 3 && !s.roam;
  if (a.kind === 'boss') w = [[of(R.boss)]];
  else if (a.kind === 'open' || a.kind === 'pet') w = [[of(a.pet ?? R.pets[0])]];
  else if (a.kind === 'sword') w = [[of('mob3'), of('mob3')], old ? [of('qiongqi', true)] : [of('mob3'), of(any()), of('mob3')]];
  else if (a.kind === 'stele') w = [[of('mob2'), of('mob2')], old ? [of('taotie', true)] : [of('mob2'), of(any()), of('mob2')]];
  else if (a.kind === 'spring') w = [[of('mob4'), of('mob0')], [of('mob4'), of('mob0'), of('mob4')]];
  else if (a.kind === 'bao') w = [[of('mob1'), of('mob1')], old ? [of('taowu', true)] : [of(any()), of('mob1'), of(any())]];
  else w = [[any(), any()], [any(), any(), any()], [any(), any(), any(), any()]].map((x) => x.map((id) => of(id)));
  // 同伴未满三只时，对手也弱些
  if (s.team.length < 3) w = w.map((x) => x.map((e) => ({ ...e, q: s.team.length < 2 ? 0.55 : 0.78 })));
  const last = w[w.length - 1]; return { ...a, lv, waves: w, head: last[Math.floor(last.length / 2)].id, prize: PRIZE[a.kind] };
}
/** 门内灵光的颜色 */
export const hue = (k: Stop) => (k.kind === 'pet' || k.kind === 'boss' || k.kind === 'open' ? FOES[k.head].el : { bao: 1, sword: 3, spring: 4, stele: 2, mobs: 0 }[k.kind]);
export const lookName = (id: string) => REALMS.flatMap((r) => r.looks).find((l) => l.id === id)?.name ?? '';
export const label = (k: Stop) => `${lookName(k.look)} · ${k.kind === 'pet' || k.kind === 'boss' || k.kind === 'open' ? FOES[k.head].name : KINDS[k.kind].name}`;

/** 下一步可去之处 */
export function gates(s: Save): Stop[] {
  const a = s.at, r = rng(a.seed ^ (a.step * 7919 + 101)), next = a.step + 1, pick = <T,>(l: T[]) => l.splice(Math.floor(r() * l.length), 1)[0], seed = () => 1 + Math.floor(r() * 1e6);
  const looks = (realm: number) => { const l = REALMS[realm].looks.map((x) => x.id).filter((x) => x !== a.look); return l; };
  if (s.roam) {
    const all: Stop[] = [], kinds: Kind[] = ['pet', 'bao', 'mobs', 'stele', 'spring', 'sword'], realms = [0, 1, 2, 3], boss = next % 5 === 0;
    for (let i = 0; i < 3; i++) { const realm = pick(realms), ls = looks(realm), kind = boss ? 'boss' : pick(kinds); all.push(stop(s, { realm, step: next, look: pick(ls), kind, seed: seed(), pet: kind === 'pet' ? pick([...REALMS[realm].pets]) : undefined })); } return all;
  }
  if (next >= STEPS) return []; const R = REALMS[a.realm], ls = looks(a.realm), mk = (kind: Kind, pet?: string): Stop => { if (!ls.length) ls.push(...looks(a.realm)); let realm = a.realm, look = pick(ls); if (kind !== 'boss' && r() < 0.12) { realm = Math.floor(r() * (s.top + 1)); look = pick(looks(realm)); } return stop(s, { realm: a.realm, step: next, look, kind, seed: seed(), pet }); };
  if (next === STEPS - 1) return [mk('boss')];
  const left = R.pets.filter((p) => !s.owned.includes(p)), pets = left.length ? left : [...R.pets], out: Stop[] = [], rest: Kind[] = ['spring', 'stele', 'bao', 'mobs'], n = r() < 0.25 ? 2 : 3;
  // 尚有未收的灵兽时必有一门是它；剑冢每境至多一次，第一程必有
  if (left.length || r() < 0.35) out.push(mk('pet', pick(pets)));
  if (!s.trail.includes('sword') && (next === 1 || r() < 0.55)) out.push(mk('sword'));
  while (out.length < n) { const fresh = rest.filter((k) => s.trail[s.trail.length - 1] !== k), k = pick(fresh.length ? fresh : rest); rest.splice(rest.indexOf(k), 1); out.push(mk(k)); }
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out;
}
/** 走进山门 */
export function enter(s: Save, a: At) { s.trail.push(a.kind); s.at = { realm: a.realm, step: a.step, look: a.look, kind: a.kind, seed: a.seed, ...(a.pet ? { pet: a.pet } : {}) }; s.phase = 'fight'; }
/** 从某一境的入口重新开始 */
export function begin(s: Save, realm: number, roam = false) {
  s.roam = roam; s.trail = ['open']; s.phase = 'fight'; const R = REALMS[realm], seed = 1 + ((s.tally * 7907 + realm * 131 + 17) % 999983); s.top = Math.max(s.top, realm); const left = R.pets.filter((p) => !s.owned.includes(p));
  s.at = roam ? { realm, step: 0, look: R.looks[seed % 4].id, kind: 'pet', seed, pet: R.pets[seed % 3] } : { realm, step: 0, look: R.looks[0].id, kind: 'open', seed, pet: left[0] ?? R.pets[seed % 3] };
}
/** 本境已毕，往下一境；混沌之后开放云游 */
export const nextRealm = (s: Save) => (s.at.realm + 1 < REALMS.length ? s.at.realm + 1 : -1);
export const petEl = (id: string) => PETS[id].el;
