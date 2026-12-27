/** 开始菜单：场景之上题名，几块木牌串在绳上。用词要一眼就懂。 */
import { here } from '../core/journey';
import { isNew, placeOf, stageOf, type Save } from '../core/progress';
import { sfx } from '../fx/audio';
import { h } from './dom';
import { screenful } from './screen';

export interface Doors { go(): void; how(): void; set(): void; install(): void }
export class Title {
  root = h('div', 'off'); private nav = h('nav'); private foot = h('footer');
  constructor(private s: Save, private on: Doors) { this.root.id = 'menu'; this.root.append(h('i', 'wash'), h('header', '', '<h1>山海御灵</h1><em>御灵</em><p>一剑一葫芦<br>走遍山海间</p>'), this.nav, this.foot); document.body.append(this.root); screenful.change = () => this.draw(); }
  get open() { return !this.root.classList.contains('off'); }
  private draw() {
    const s = this.s, first = isNew(s), l = here(s), rows: [string, string, () => void][] = [[first ? '开始游戏' : '继续游戏', 'go', this.on.go], ['玩法说明', '', this.on.how], ['设置', '', this.on.set]]; if (screenful.installable || (screenful.ios && !screenful.app)) rows.push(['安装到桌面', '', this.on.install]);
    this.nav.replaceChildren(h('i', 'cord'), ...rows.map(([t, c, f], i) => { const b = h('button', c, `<i></i><span>${t}</span><b></b>`); b.style.setProperty('--n', String(i)); b.onclick = () => { sfx.click(); f(); }; return b; }));
    this.foot.innerHTML = first ? '收服灵兽，打败恶兽，探索十六张山海地图' : `<b>${stageOf(s.lv)}</b>${s.roam ? `无尽模式 · 第 ${l.n + 1} 张` : placeOf(l.look)}　灵兽 ${s.owned.length} 种`;
  }
  show() { this.draw(); this.root.classList.remove('off'); document.body.classList.add('menu'); (this.nav.querySelector('.go') as HTMLElement).focus({ preventScroll: true }); }
  hide() { this.root.classList.add('off'); document.body.classList.remove('menu'); }
}
/** 开篇三句，点一下便跳过 */
export function prologue() {
  return new Promise<void>((done) => {
    const e = h('div', '', ['山海之间，恶兽作乱，灵兽四散。', '你带上一把飞剑、一只葫芦，从招摇山出发，', '收服灵兽，打败四头恶兽，让山海重归太平。'].map((t, i) => `<p style="--n:${i}">${t}</p>`).join('') + '<small>点一下跳过</small>'); e.id = 'prologue'; let end = false;
    const go = () => { if (end) return; end = true; removeEventListener('keydown', go); e.classList.add('out'); setTimeout(() => e.remove(), 700); done(); }; e.onclick = go; addEventListener('keydown', go); document.body.append(e); setTimeout(go, 9000);
  });
}
