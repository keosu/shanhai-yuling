"""连战泄漏检查:python tools/soak.py [秒数=50]。同一页面反复与饕餮开战至落败,逐场打印几何体、贴图、着色器、JS 堆与浏览器进程内存。"""
import sys, time, subprocess, json
from playwright.sync_api import sync_playwright
budget = float(sys.argv[1]) if len(sys.argv) > 1 else 50
STEP = """async()=>{let i=0; while(i<1500&&__g.ui.locked&&!document.querySelector('.result')){ await __g.sim(1/30); i+=2; }}"""
PICK = """(turn)=>{const b=__g.battle; if(b.turn<=2) for(const [i,k] of [[1,1],[0,1],[2,1],[1,0],[0,0],[2,0]]) if(!b.why(i,!!k)) return `.unit:nth-child(${i+1}) .sk:nth-child(${k+1})`; return '.end'}"""
def mem(ids):
    o = subprocess.run(['powershell', '-NoProfile', '-Command', f"Get-Process -Id {','.join(map(str, ids))} -ErrorAction SilentlyContinue | Select-Object Id,PrivateMemorySize64 | ConvertTo-Json"], capture_output=True, text=True).stdout
    r = json.loads(o or '[]'); return {d['Id']: d['PrivateMemorySize64'] / 1048576 for d in (r if isinstance(r, list) else [r])}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-precise-memory-info', '--js-flags=--expose-gc'])
    pg = b.new_page(viewport={'width': 1600, 'height': 900}); err = []; pg.on('pageerror', lambda e: err.append(str(e)[:200])); pg.on('crash', lambda *_: err.append('CRASH'))
    pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true;__g.pause(true)'); cdp = b.new_browser_cdp_session()
    pg.evaluate('async()=>{__g.pos.set(7,__g.L.groundH(7,-20.5),-20.5);await __g.sim(1)}')
    def row(n):
        pg.evaluate('gc()'); r = pg.evaluate('(()=>{const i=__g.view.renderer.info;return [i.memory.geometries,i.memory.textures,i.programs.length,Math.round(performance.memory.usedJSHeapSize/1048576),__g.view.scene.children.length]})()')
        ps = cdp.send('SystemInfo.getProcessInfo')['processInfo']; m = mem([q['id'] for q in ps]); t = {k: sum(m.get(q['id'], 0) for q in ps if q['type'] == k) for k in ('GPU', 'renderer')}
        print(f"场次{n}: 几何体 {r[0]} 贴图 {r[1]} 着色器 {r[2]} 场景物体 {r[4]} JS堆 {r[3]}MB 显卡进程 {t['GPU']:.0f}MB 页面进程 {t['renderer']:.0f}MB", flush=True)
    row(0); t0 = time.time(); n = 0; last = 0
    while time.time() - t0 + last < budget and not err:
        s = time.time(); pg.evaluate("()=>{void __g.fight('taotie')}"); pg.wait_for_timeout(50); pg.evaluate(STEP)
        for _ in range(60):
            if pg.locator('.result').count(): break
            pg.click('#battle ' + pg.evaluate(PICK), timeout=3000); pg.evaluate(STEP)
        pg.wait_for_timeout(300); pg.click('.result button'); pg.evaluate('__g.sim(2)'); n += 1; row(n); last = time.time() - s
    print('报错', err); b.close()
