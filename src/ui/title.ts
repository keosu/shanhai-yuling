/** 门面：场景之上题名，四枚竹简悬在绳上。 */
import { cn, REALMS } from '../core/data';
import { here, lookName, region } from '../core/journey';
import { isNew, stageOf, type Save } from '../core/progress';
import { sfx } from '../fx/audio';
import { h } from './dom';
import { screenful } from './screen';

export interface Doors { go(): void; how(): void; set(): void; install(): void }
export class Title {
  root = h('div', 'off'); private nav = h('nav'); private foot = h('footer');
  constructor(private s: Save, private on: Doors) { this.root.id = 'menu'; this.root.append(h('i', 'wash'), h('header', '', '<h1>山海御灵</h1><em>御灵</em><p>一剑一葫芦<br>行遍十六域山海</p>'), this.nav, this.foot); document.body.append(this.root); screenful.change = () => this.draw(); }
  get open() { return !this.root.classList.contains('off'); }
  private draw() {
    const s = this.s, first = isNew(s), l = here(s), r = region(l.look), rows: [string, string, () => void][] = [[first ? '入山' : '续行', 'go', this.on.go], ['玩法', '', this.on.how], ['起居', '', this.on.set]]; if (screenful.installable || (screenful.ios && !screenful.app)) rows.push(['装至桌面', 'sm', this.on.install]);
    this.nav.replaceChildren(h('i', 'cord'), ...rows.map(([t, c, f], i) => { const b = h('button', c, `<i></i><span>${t}</span><b></b>`); b.style.setProperty('--n', String(i)); b.onclick = () => { sfx.click(); f(); }; return b; }));
    this.foot.innerHTML = first ? '<b>初入山海</b>收灵兽为友，斩恶兽安山海' : `<b>${stageOf(s.lv)}</b>${s.roam ? `云游第${cn(l.n + 1)}程` : `${REALMS[r.realm].name} · ${lookName(l.look)}`}　灵兽${cn(s.owned.length)}种　残简${s.slips.length ? cn(s.slips.length) : '未得'}${s.slips.length ? '枚' : ''}`;
  }
  show() { this.draw(); this.root.classList.remove('off'); document.body.classList.add('menu'); (this.nav.querySelector('.go') as HTMLElement).focus({ preventScroll: true }); }
  hide() { this.root.classList.add('off'); document.body.classList.remove('menu'); }
}
/** 开篇三句。点按可跳过 */
export function prologue() {
  return new Promise<void>((done) => {
    const e = h('div', '', ['山海之间，灵兽失其所，恶兽乱其序。', '你携一剑、一葫芦，自招摇山起行：', '收灵兽为友，斩四境恶兽，还天地清明。'].map((t, i) => `<p style="--n:${i}">${t}</p>`).join('') + '<small>轻触续行</small>'); e.id = 'prologue'; let end = false;
    const go = () => { if (end) return; end = true; removeEventListener('keydown', go); e.classList.add('out'); setTimeout(() => e.remove(), 700); done(); }; e.onclick = go; addEventListener('keydown', go); document.body.append(e); setTimeout(go, 9000);
  });
}
