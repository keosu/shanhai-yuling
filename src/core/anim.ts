/** 随游戏时间推进的补间与等待。演出用 async/await 编排，慢动作与顿帧自动生效。 */
type Job = { t: number; d: number; f: ((k: number) => void) | null; e: (k: number) => number; done: () => void };
const jobs: Job[] = [];
export const ease = {
  lin: (k: number) => k, out: (k: number) => 1 - (1 - k) ** 3, in: (k: number) => k ** 3, io: (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2),
  /** 先回缩再冲出 */
  back: (k: number) => 2.7 * k ** 3 - 1.7 * k * k, over: (k: number) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
  arc: (k: number) => Math.sin(k * Math.PI),
};
export const tw = (d: number, f: (k: number) => void, e = ease.io) => new Promise<void>((done) => { f(e(0)); jobs.push({ t: 0, d, f, e, done }); });
export const wait = (d: number) => new Promise<void>((done) => { jobs.push({ t: 0, d, f: null, e: ease.lin, done }); });
/** pace 为战斗快慢，由起居中的节奏而定 */
export const clock = { scale: 1, hold: 0, pace: 1 };
/** 顿帧:s 秒内时间几乎停住 */
export const hitstop = (s: number) => { clock.hold = Math.max(clock.hold, s); };
export function stepAnim(raw: number) {
  let dt = raw * clock.scale * clock.pace;
  if (clock.hold > 0) { clock.hold -= raw; dt *= 0.04; }
  for (const j of jobs.slice()) { j.t += dt; const k = Math.min(1, j.t / j.d); j.f?.(j.e(k)); if (k >= 1) { jobs.splice(jobs.indexOf(j), 1); j.done(); } }
  return dt;
}
