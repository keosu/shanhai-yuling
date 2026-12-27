"""十六景实拍：python tools/looks.py [a|b|全] [输出目录]。每景拍一张初到、一张交战，兼查报错、绘制次数。需开发服务器在 5173。"""
import sys, os, json, tempfile, time
from playwright.sync_api import sync_playwright
half = sys.argv[1] if len(sys.argv) > 1 else '全'; out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(tempfile.gettempdir(), 'shots')
ALL = [(0, 'peach', 'open', 'dangkang'), (0, 'bamboo', 'mobs', None), (0, 'autumn', 'pet', 'bifang'), (0, 'lotus', 'boss', None), (1, 'snow', 'pet', 'jiuwei'), (1, 'plum', 'mobs', None), (1, 'ice', 'pet', 'bo'), (1, 'gold', 'boss', None), (2, 'coral', 'pet', 'fuzhu'), (2, 'isles', 'pet', 'tiangou'), (2, 'wreck', 'mobs', None), (2, 'whale', 'boss', None), (3, 'ink', 'pet', 'lushu'), (3, 'lava', 'bao', None), (3, 'void', 'boss', None), (3, 'stars', 'pet', 'wenyao')]
SAVE = dict(v=2, lv=20, xp=0, hpUp=6, team=['bifang', 'jiuwei', 'fuzhu'], owned=['lushu', 'bifang', 'jiuwei', 'fuzhu'], marks=[], mods={}, arts=['xu', 'feng'], swords=dict(qingshuang=2, chixiao=2, juque=1), sword='chixiao', baos=dict(jingping=1, fantian=2, linglong=1), bag=['fantian', 'linglong'], wins={}, phase='fight', trail=['open'], top=3, done=True, roam=False, best=0, tally=3, auto=False, mute=True, told=['seal', 'red', 'walk', 'cast', 'link', 'ke', 'wheel'], fails=0)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']); pg = b.new_page(viewport={'width': 1120, 'height': 630}); errs = []; t0 = time.time()
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' and '404' not in m.text else None)
    pg.goto('http://localhost:5173/index.html?blank'); names = pg.evaluate("(async()=>{const {REALMS}=await import('/src/core/data.ts');return REALMS.map(r=>[r.looks.map(l=>l.id),r.lv])})()")
    todo = [(r, names[r][0][i % 4], k, q) for i, (r, _, k, q) in enumerate(ALL)]; todo = todo[:8] if half == 'a' else todo[8:] if half == 'b' else todo
    for r, look, kind, pet in todo:  # 每景重新载入，互不沾染
        lv = names[r][1]; s = SAVE | dict(lv=lv + 5, at=dict(realm=r, step=5 if kind == 'boss' else 2, look=look, kind=kind, seed=7 + lv) | ({'pet': pet} if pet else {}))
        pg.evaluate("s=>{localStorage.setItem('shanhai-yuling',s);window.__g=undefined}", json.dumps(s)); pg.reload(); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('(async()=>{__g.pause(true);await __g.sim(1.2)})()'); pg.wait_for_timeout(700); pg.screenshot(path=os.path.join(out, f'L_{r}{look}_0.jpg'), type='jpeg', quality=86)
        n = pg.evaluate("async()=>{const g=__g,f=g.world.site.field; g.go(f.x,f.z); for(let i=0;i<120&&!g.duel;i++) await g.sim(.12); if(!g.duel) return '未开战'; await g.sim(1.6); g.duel.sp=6; g.duel.cast(0); await g.sim(.95); const i=g.view.renderer.info; i.autoReset=false; i.reset(); g.view.render(performance.now()); const c=[i.render.calls,(i.render.triangles/1e6).toFixed(2)+'M']; i.autoReset=true; return c}"); pg.wait_for_timeout(120); pg.screenshot(path=os.path.join(out, f'L_{r}{look}_1.jpg'), type='jpeg', quality=86)
        if n == '未开战': errs.append(f'{look} 未开战')
        print(r, look, kind, n, f'{time.time() - t0:.0f}s', errs[-1:], flush=True)
    b.close(); print('报错', errs[:4]); sys.exit(1 if errs else 0)
