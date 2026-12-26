"""帧率与三角形数(1080p,原始分辨率)。需单独运行,别和其他浏览器抢显卡。"""
from playwright.sync_api import sync_playwright
M = """()=>new Promise(r=>{const i=__g.view.renderer.info;i.autoReset=false;i.reset();const f0=__g.view.frame,t=performance.now();setTimeout(()=>{const n=__g.view.frame-f0,ms=performance.now()-t;i.autoReset=true;r(`${(n/ms*1000).toFixed(1)} fps  ${(i.render.triangles/n/1e6).toFixed(2)}M 三角形  ${Math.round(i.render.calls/n)} 次绘制  分辨率比例 ${__g.view.renderer.getPixelRatio().toFixed(2)}`)},3000)})"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync'])
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true'); pg.wait_for_timeout(800)
    for n, js in [('昼', '__g.setNight(0)'), ('夜', '__g.setNight(1)'), ('昼-关泛光', '__g.setNight(0);__g.view.bloom.enabled=false'), ('昼-自适应', '__g.view.bloom.enabled=true;__g.view.lockRatio=false')]:
        pg.evaluate(js); pg.wait_for_timeout(7000 if '自适应' in n else 300); print(n, pg.evaluate(M))
    b.close()
