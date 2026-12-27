"""真人式试玩：python tools/play.py [网址] [截图目录]。新存档、真实时间、只用键盘与鼠标，不碰内部接口（仅读状态），从开场打过第一关、取宝、入门、到第二关。约一分钟。"""
import sys, os, time, tempfile
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:5173/'; out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(tempfile.gettempdir(), 'shots')
ST = """()=>{const g=__g,s=g.save,F=g.world.site,o=g.duel?null:s.phase==='fight'?F.field:s.phase==='find'?F.find:(a=>a&&F.gates[a.i])(g.ahead[0]),p=o&&g.view.camera.position.clone().set(o.x,g.L.groundH(o.x,o.z)+(s.phase==='gate'?1:0),o.z).project(g.view.camera);const d=g.duel,z=d&&d.zones.some(z=>!z.soft&&z.t<.3&&Math.hypot(z.x-d.hero.x,z.z-d.hero.z)<z.r+.4);return {mode:g.mode,phase:s.phase,step:s.at.step,x:p&&(p.x+1)/2*innerWidth,y:p&&(1-p.y)/2*innerHeight,go:g.route.length,danger:!!z,can:d?d.slots.map((_,i)=>d.can(i)):[],seal:d?d.sealable():-1,over:d&&d.over,btn:!!document.querySelector('.result:not(.out) .btn'),opt:[...document.querySelectorAll('.opts .btn')].some(b=>!b.closest('.out')),way:document.querySelector('#way').classList.contains('on'),book:g.book.isOpen,fps:g.view.frame}}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']); pg = b.new_page(viewport={'width': 1366, 'height': 768}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' and 'favicon' not in m.text else None); pg.on('requestfailed', lambda r: errs.append('请求失败 ' + r.url))
    t0 = time.time(); pg.goto(url); pg.wait_for_function('window.__g', timeout=60000); print(f'载入 {time.time() - t0:.1f}s'); log = []; key = ''; shot = 0; f0 = pg.evaluate('__g.view.frame'); t1 = time.time()
    while time.time() - t0 < 85 and not errs:
        s = pg.evaluate(ST); k = f"{s['step']}-{s['phase']}-{s['mode']}"
        if k != key: key = k; log.append(f'{time.time() - t0:.0f}s {k}'); pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(out, f'play{shot}.jpg'), type='jpeg'); shot += 1
        if s['step'] >= 1 and s['phase'] == 'fight' and s['mode'] == 'fight': break
        if s['opt'] or s['btn']:
            pg.wait_for_timeout(700)
            try: pg.locator('.opts .btn' if s['opt'] else '.result .btn').first.click(timeout=1500)
            except Exception: pass  # 卷轴恰好在收
            pg.wait_for_timeout(500)
        elif s['book']: pg.keyboard.press('Escape')
        elif s['mode'] == 'fight':
            if s['seal'] >= 0: pg.keyboard.press('f')
            elif s['danger']: pg.keyboard.press('Space')
            else:
                for i, c in enumerate(s['can']):
                    if c: pg.keyboard.press(['1', '2', '3', 'q', 'e', 'r'][i] if len(s['can']) == 6 else pg.evaluate("i=>{const q=__g.duel.slots;return q[i].pet<0?String(i+1):'qer'[q[i].pet]}", i)); break
        elif s['mode'] == 'walk' and not s['go'] and s['way']: pg.locator('#way').click(timeout=1500, force=True)
        elif s['mode'] == 'walk' and not s['go'] and s['x'] is not None: pg.mouse.click(min(1300, max(60, s['x'])), min(640, max(150, s['y'])))
        pg.wait_for_timeout(180)
    n = pg.evaluate('__g.view.frame') - f0; pg.wait_for_timeout(600); pg.screenshot(path=os.path.join(out, f'play{shot}.jpg'), type='jpeg'); ok = pg.evaluate('__g.save.at.step') >= 1; print(' → '.join(log)); print('到达第二关' if ok else '未到第二关', f'平均 {n / (time.time() - t1):.0f} 帧/秒', '截图', shot + 1, '报错', errs[:4]); b.close(); sys.exit(0 if ok and not errs else 1)
