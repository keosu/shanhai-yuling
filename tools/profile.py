"""逐项关闭,看每帧时间花在哪。需单独运行。"""
from playwright.sync_api import sync_playwright
M = "()=>new Promise(r=>{const f0=__g.view.frame,t=performance.now();setTimeout(()=>r((performance.now()-t)/(__g.view.frame-f0)),1800)})"
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync'])
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true'); pg.wait_for_timeout(800)
    print(pg.evaluate("""()=>{const o={};__g.view.scene.traverse(m=>{if(!m.isMesh)return;const g=m.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3*(m.isInstancedMesh?m.count:g.instanceCount&&isFinite(g.instanceCount)?g.instanceCount:1);const mt=[].concat(m.material)[0],k=String(mt.customProgramCacheKey?.()||'');const key=(!k||k.length>11?mt.type:k)+(m.castShadow?'+影':'');o[key]=(o[key]||0)+n});return Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,v])=>k+': '+(v/1000).toFixed(0)+'k').join('\\n')}"""))
    base = pg.evaluate(M); print('基准 %.1f ms' % base)
    vis = lambda key, v: "()=>__g.view.scene.traverse(m=>{if(m.isMesh&&!Array.isArray(m.material)&&m.material.customProgramCacheKey()==='%s')m.visible=%s})" % (key, v)
    T = [('草', vis('grass', 'false'), vis('grass', 'true')), ('树叶', vis('leaf', 'false'), vis('leaf', 'true')), ('地形', vis('terrain', 'false'), vis('terrain', 'true')),
         ('阴影', '()=>{__g.view.sun.castShadow=false}', '()=>{__g.view.sun.castShadow=true}'), ('抗锯齿4x→2x', '()=>{for(const t of [__g.view.composer.renderTarget1,__g.view.composer.renderTarget2]){t.samples=2;t.dispose()}}', '()=>{for(const t of [__g.view.composer.renderTarget1,__g.view.composer.renderTarget2]){t.samples=4;t.dispose()}}')]
    for n, off, on in T:
        pg.evaluate(off); pg.wait_for_timeout(250); v = pg.evaluate(M); pg.evaluate(on); pg.wait_for_timeout(150); print('去掉 %s: %.1f ms (省 %.1f)' % (n, v, base - v))
    b.close()
