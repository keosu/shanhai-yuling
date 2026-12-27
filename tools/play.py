"""真人式试玩：python tools/play.py [网址] [截图目录] [秒数=85]。新存档、真实时间、只用键盘与鼠标，不碰内部接口（仅读状态）：点开始游戏、看开场白、走到头一处营地、打赢、取所得，再按 M 循图去第二处。约一分半。"""
import sys, os, time, tempfile
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:5173/'; out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(tempfile.gettempdir(), 'shots'); most = float(sys.argv[3]) if len(sys.argv) > 3 else 85; os.makedirs(out, exist_ok=True)
ST = """()=>{const g=__g,s=g.save,o=g.goal,p=o&&g.view.camera.position.clone().set(o.x,g.L.groundH(o.x,o.z)+.3,o.z).project(g.view.camera),d=g.duel,z=d&&d.zones.some(z=>!z.soft&&z.t<.3&&Math.hypot(z.x-d.hero.x,z.z-d.hero.z)<z.r+.4);return {mode:g.mode,won:g.land?g.land.won.length:0,took:g.land?g.land.took.length:0,see:!!p&&p.z<1&&Math.abs(p.x)<.9&&Math.abs(p.y)<.75,x:p&&(p.x+1)/2*innerWidth,y:p&&(1-p.y)/2*innerHeight,go:g.route.length,danger:!!z,can:d?d.slots.map((_,i)=>d.can(i)):[],pets:d?d.slots.map(s=>s.pet):[],seal:d?d.sealable():-1,btn:!!document.querySelector('.result:not(.out) .btn'),opt:[...document.querySelectorAll('.opts .btn')].some(b=>!b.closest('.out')),pro:!!document.querySelector('#prologue:not(.out)'),way:document.querySelector('#way').classList.contains('on'),book:g.book.isOpen}}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']); pg = b.new_page(viewport={'width': 1366, 'height': 768}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'favicon' not in m.text else None); pg.on('requestfailed', lambda r: errs.append('请求失败 ' + r.url))
    t0 = time.time(); pg.goto(url); pg.wait_for_function('window.__g && document.body.classList.contains("menu")', timeout=60000); print(f'载入 {time.time() - t0:.1f}s'); log = []; key = ''; n = 0; f0 = pg.evaluate('__g.view.frame'); t1 = time.time(); mapped = 0; ok = False
    def shot():
        global n; pg.screenshot(path=os.path.join(out, f'play{n}.jpg'), type='jpeg'); n += 1
    pg.wait_for_timeout(1200); shot(); pg.locator('#menu .go').click()
    while time.time() - t0 < most and not errs:
        s = pg.evaluate(ST); k = f"{s['mode']} 胜{s['won']} 取{s['took']}" + (' 开篇' if s['pro'] else '') + (' 卷' if s['book'] else '')
        if k != key: key = k; log.append(f'{time.time() - t0:.0f}s {k}'); pg.wait_for_timeout(300); shot()
        if mapped == 2 and s['mode'] == 'fight': ok = True; break
        if s['pro']: pg.wait_for_timeout(1500); pg.mouse.click(683, 384)
        elif s['opt'] or s['btn']:
            pg.wait_for_timeout(700)
            try: pg.locator('.opts .btn' if s['opt'] else '.result .btn').first.click(timeout=1500)
            except Exception: pass  # 卷轴恰好在收
            pg.wait_for_timeout(500)
        elif s['book'] and mapped == 1:  # 图上点第二处营地
            pg.wait_for_timeout(900); shot(); q = pg.locator('.chart .mk.camp:not(.done)').first
            
            try: q.click(timeout=2500); mapped = 2; pg.wait_for_timeout(600)
            except Exception: errs.append('图上点不到营地')
        elif s['book']: pg.keyboard.press('Escape')
        elif s['mode'] == 'fight':
            if s['seal'] >= 0: pg.keyboard.press('f')
            elif s['danger']: pg.keyboard.press('Space')
            else:
                for i, c in enumerate(s['can']):
                    if c: q = s['pets']; pg.keyboard.press(str(i + 1) if q[i] < 0 else 'qer'[sum(1 for x in q[:i] if x >= 0)]); break
        elif s['mode'] == 'walk' and s['took'] and not mapped: pg.keyboard.press('m'); mapped = 1
        elif s['mode'] == 'walk' and not s['go'] and s['way']: pg.locator('#way').click(timeout=1500, force=True)
        elif s['mode'] == 'walk' and not s['go'] and s['see']: pg.mouse.click(s['x'], s['y'])
        pg.wait_for_timeout(180)
    fps = (pg.evaluate('__g.view.frame') - f0) / (time.time() - t1); pg.wait_for_timeout(600); shot(); print(' → '.join(log)); print('走完' if ok else '未走完', f'平均 {fps:.0f} 帧/秒', '截图', n, '报错', errs[:4]); b.close(); sys.exit(0 if ok and not errs else 1)
