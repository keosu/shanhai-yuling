/** 全屏、横屏与装至桌面。浏览器只许在点按之后进全屏，故由头一次点按带入。 */
type Doc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void }; type El = HTMLElement & { webkitRequestFullscreen?: () => void };
interface Ask extends Event { prompt(): Promise<{ outcome: string }> }
const d = document as Doc, root = d.documentElement as El, mm = (m: string) => matchMedia(`(display-mode: ${m})`).matches;
let ask: Ask | null = null, heard = () => {};
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ask = e as Ask; heard(); }); addEventListener('appinstalled', () => { ask = null; heard(); });
for (const n of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(n, () => heard());
export const screenful = {
  /** 已装至桌面、以独立窗口打开 */
  get app() { return mm('fullscreen') && !d.fullscreenElement ? true : mm('standalone') || (navigator as { standalone?: boolean }).standalone === true; },
  get can() { return !!(root.requestFullscreen || root.webkitRequestFullscreen); }, get on() { return !!(d.fullscreenElement || d.webkitFullscreenElement); },
  /** 苹果手机的浏览器不许网页全屏，只能装到主屏幕 */
  get ios() { return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); },
  get installable() { return !!ask; },
  async enter() {
    if (this.on || !this.can || (this.app && mm('fullscreen'))) return; try { if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' }); else root.webkitRequestFullscreen!(); } catch { return; }
    await (screen.orientation as unknown as { lock?: (o: string) => Promise<void> })?.lock?.('landscape').catch(() => {}); await (navigator as unknown as { keyboard?: { lock?: (k: string[]) => Promise<void> } }).keyboard?.lock?.(['Escape']).catch(() => {}); // Esc 留给合卷用，长按才退出全屏
  },
  leave() { if (d.exitFullscreen && d.fullscreenElement) void d.exitFullscreen().catch(() => {}); else d.webkitExitFullscreen?.(); },
  async install() { const a = ask; if (!a) return false; ask = null; const r = await a.prompt().catch(() => null); heard(); return r?.outcome === 'accepted'; },
  set change(f: () => void) { heard = f; },
};
/** 离线缓存只在正式版启用 */
export const offline = () => { if (import.meta.env.PROD && 'serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {}); };
