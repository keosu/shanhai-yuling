"""离线与安装：python tools/offline.py [网址]。对打好的包（npm run build 后 npx vite preview --port 4173）检查清单、图标、离线缓存、断网重开、全屏请求。约二十秒。"""
import sys, json, time
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'; bad = []
def ok(name, v, note=''):
    print('✔' if v else '✖', name, note); v or bad.append(name)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']); c = b.new_context(viewport={'width': 1100, 'height': 620}); pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); up = 'window.__g && document.body.classList.contains("menu")'
    pg.goto(url); pg.wait_for_function(up, timeout=60000); m = pg.evaluate("fetch(document.querySelector('link[rel=manifest]').href).then(r=>r.json())"); ok('清单', m['display'] == 'fullscreen' and m['orientation'] == 'landscape' and m['name'] == '山海御灵')
    for i in m['icons'] + [dict(src='icons/apple-180.png', sizes='180x180')]: ok('图标 ' + i['src'], pg.evaluate("([s,z])=>new Promise(d=>{const i=new Image;i.onload=()=>d(i.width+'x'+i.height===z);i.onerror=()=>d(false);i.src=s})", [i['src'], i['sizes']]))
    pg.evaluate('navigator.serviceWorker.ready'); pg.wait_for_function("caches.keys().then(async k=>k.length===1&&(await(await caches.open(k[0])).keys()).length>5)", timeout=20000); n = pg.evaluate("caches.open('x').then(()=>caches.delete('x')).then(()=>caches.keys()).then(async k=>[k,(await(await caches.open(k[0])).keys()).map(r=>new URL(r.url).pathname)])"); ok('离线缓存', len(n[0]) == 1, f'{n[0][0]} 共 {len(n[1])} 件')
    cdp = c.new_cdp_session(pg); e = cdp.send('Page.getInstallabilityErrors')['installabilityErrors']; e = [x for x in e if x['errorId'] != 'in-incognito']; ok('可安装', not e, str(e) if e else '')
    lost = []; pg.on('requestfailed', lambda r: lost.append(r.url)); c.set_offline(True); t = time.time(); pg.reload()
    try: pg.wait_for_function(up, timeout=20000)
    except Exception: ok('断网重开', False, str(lost[:4])); b.close(); sys.exit(1)
    ok('断网重开', pg.evaluate("fetch('./none-'+Date.now()).then(()=>false,()=>true)"), f'{time.time() - t:.1f}s'); pg.evaluate("document.fonts.load('20px \"Yuling Kai\"','山')"); ok('断网字体', pg.evaluate("document.fonts.check('20px \"Yuling Kai\"','山')")); c.set_offline(False)
    pg.evaluate("Element.prototype.requestFullscreen=function(){window.__fs=1;return Promise.resolve()}"); pg.click('#menu .go'); pg.wait_for_timeout(300); ok('入山即请求全屏', pg.evaluate('window.__fs===1')); ok('无报错', not errs, str(errs[:3]) if errs else ''); b.close()
sys.exit(1 if bad else 0)
