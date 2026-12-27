"""帧率、三角形、绘制次数（1080p，原始分辨率）。python tools/perf.py [景 …]。需单独运行，别和其他浏览器抢显卡。约一分钟。"""
import sys, json
from playwright.sync_api import sync_playwright
LOOK = dict(peach=(0, 'open'), lotus=(0, 'boss'), snow=(1, 'pet'), isles=(2, 'pet'), coral=(2, 'pet'), void=(3, 'boss')); want = sys.argv[1:] or ['peach', 'snow', 'coral', 'void']
M = """(ms)=>new Promise(r=>{const g=__g,i=g.view.renderer.info;i.autoReset=false;i.reset();const f0=g.view.frame,t=performance.now();let last=t,worst=0,on=true;const w=()=>{const n=performance.now();worst=Math.max(worst,n-last);last=n;on&&requestAnimationFrame(w)};requestAnimationFrame(w);setTimeout(()=>{on=false;const n=g.view.frame-f0,s=performance.now()-t;i.autoReset=true;r(`${(n/s*1000).toFixed(0)} 帧/秒  最长一帧 ${worst.toFixed(0)}ms  ${(i.render.triangles/n/1e6).toFixed(2)}M 三角形  ${Math.round(i.render.calls/n)} 次绘制  分辨率比例 ${g.view.renderer.getPixelRatio().toFixed(2)}`)},ms)})"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync']); pg = b.new_page(viewport={'width': 1920, 'height': 1080}); pg.goto('http://localhost:5173/index.html?blank')
    for look in want:
        r, kind = LOOK[look]; lv = 1 + r * 10; s = dict(v=2, lv=lv + 8, xp=0, hpUp=60, team=['bifang', 'jiuwei', 'fuzhu'], owned=['lushu', 'bifang', 'jiuwei', 'fuzhu'], marks=[], mods={}, arts=['xu'], swords=dict(chixiao=2), sword='chixiao', baos=dict(fantian=2, linglong=1), bag=['fantian', 'linglong'], wins={}, phase='fight', trail=['open'], top=3, done=True, roam=False, best=0, tally=3, auto=True, mute=True, told=['seal', 'red', 'walk', 'cast', 'link', 'ke', 'wheel'], at=dict(realm=r, step=5 if kind == 'boss' else 2, look=look, kind=kind, seed=5))
        pg.evaluate("s=>{localStorage.setItem('shanhai-yuling',s);window.__g=undefined}", json.dumps(s)); pg.reload(); pg.wait_for_function('window.__g', timeout=60000); pg.wait_for_timeout(1500); pg.evaluate('__g.view.lockRatio=true'); print(look, '探索', pg.evaluate(M, 2500), flush=True)
        pg.evaluate("async()=>{const g=__g,f=g.world.site.field;g.pause(true);g.go(f.x,f.z);for(let i=0;i<120&&!g.duel;i++)await g.sim(.12);await g.sim(1);g.pause(false)}"); print(look, '交战', pg.evaluate(M, 5000), flush=True)
    b.close()
