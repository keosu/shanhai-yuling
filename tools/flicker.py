"""手机闪烁检查：python tools/flicker.py [网址] [地图,地图]。按手机横屏（844×390、三倍屏）打开，镜头极慢平移，数一数忽明忽暗的像素占多少。
画面平稳移动时，相邻三帧亮度的二阶差近于零；某个像素差值超过 24 就算在闪。起步清晰度与最低清晰度各量一次，超过上限就报。约半分钟。"""
import sys, json
from playwright.sync_api import sync_playwright
url = next((a for a in sys.argv[1:] if '://' in a), 'http://localhost:5173/'); looks = next((a for a in sys.argv[1:] if '://' not in a), 'peach,plum').split(','); LIMIT = 0.8; bad = []
IDS = ['peach', 'bamboo', 'maple', 'lotus', 'snow', 'plum', 'ice', 'summit', 'coral', 'isle', 'wreck', 'whale', 'ink', 'ruin', 'ember', 'void']
RUN = """async ratio=>{const g=__g,v=g.view,W=844,H=390,cv=new OffscreenCanvas(W,H),c=cv.getContext('2d',{willReadFrequently:true}),p=g.pos,y0=v.yaw;v.lockRatio=true;v.ratio=ratio;v.resize();g.pause(true);c.imageSmoothingQuality='high';
 const step=async i=>{const a=y0+i*.0003;v.debugCam={p:[p.x+Math.sin(a)*17,p.y+6.2,p.z+Math.cos(a)*17],l:[p.x,p.y+2,p.z]};await g.sim(1/60);v.render(performance.now())};
 for(let i=0;i<4;i++)await step(0);let big=0,n=0,a,b;
 for(let i=0;i<40;i++){await step(i);c.drawImage(v.renderer.domElement,0,0,W,H);const d=c.getImageData(0,0,W,H).data,l=new Float32Array(W*H);for(let k=0;k<l.length;k++)l[k]=.3*d[k*4]+.59*d[k*4+1]+.11*d[k*4+2];if(a)for(let k=0;k<l.length;k++){if(Math.abs(l[k]-2*b[k]+a[k])>24)big++;n++}a=b;b=l}
 v.debugCam=null;return 100*big/n}"""
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='msedge', args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    for look in looks:
        save = dict(v=3, seed=7, lv=9, xp=0, hpUp=0, team=['lushu'], owned=['lushu'], at=look, reach=IDS.index(look), done=False, roam=None, tally=3, auto=False, mute=True, told=['how'], sword='qingshuang', swords=dict(qingshuang=1), baos=dict(jingping=1), bag=['jingping'])
        c = b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=3, has_touch=True, is_mobile=True); pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.add_init_script(f"if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('shanhai-yuling',{json.dumps(json.dumps(save))})}}"); pg.goto(url); pg.wait_for_function('window.__g && document.body.classList.contains("menu")', timeout=60000)
        first = pg.evaluate('__g.view.ratio'); pg.evaluate('void __g.start()'); pg.wait_for_timeout(4500)
        for r in (first, 1.25):
            x = pg.evaluate(RUN, r); print(look, f'清晰度 {r}：在闪的像素 {x:.2f}%', '好' if x <= LIMIT else f'超过 {LIMIT}%', errs, flush=True)
            if x > LIMIT or errs: bad.append(look)
        c.close()
    b.close()
print('全部通过' if not bad else f'不过：{bad}'); sys.exit(bool(bad))
