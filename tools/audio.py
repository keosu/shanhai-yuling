"""逐个触发音效,核对有声且不削波:python tools/audio.py"""
from playwright.sync_api import sync_playwright
CALLS = {'note':'0','sheng':'1','ke':'0','whoosh':'','hit':'1','boom':'','metal':'','water':'','fire':'','vine':'','rock':'','roar':'','squeal':'','suck':'','sword':'','shatter':'','bell':'','heal':'','win':'','lose':'','click':'','grass':'','stone':'','splash':''}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--autoplay-policy=no-user-gesture-required']); pg = b.new_page(viewport={'width': 640, 'height': 360})
    pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.pause(true)'); pg.keyboard.press('x'); pg.wait_for_timeout(300)
    r = pg.evaluate("""async(c)=>{const o={};for(const [k,a] of Object.entries(c)){ __g.sfx[k](...(a===''?[]:[+a])); let m=0; for(let i=0;i<14;i++){ await new Promise(r=>setTimeout(r,30)); m=Math.max(m,__g.level()); } o[k]=+m.toFixed(3); await new Promise(r=>setTimeout(r,250)); } return o}""", CALLS)
    print(r); print('silent:', [k for k, v in r.items() if v < 0.004], 'clipping:', [k for k, v in r.items() if v > 1]); b.close()
