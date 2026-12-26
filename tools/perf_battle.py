"""战斗中的实时帧率与最长一帧(1080p 原始分辨率)。须单独运行。python tools/perf_battle.py [dangkang|taotie]"""
import sys
from playwright.sync_api import sync_playwright
REC = """async(p)=>{ let last=performance.now(),max=0,n=0,t0=last,over=0,on=true; const f=()=>{const t=performance.now(),d=t-last; last=t; n++; max=Math.max(max,d); if(d>40) over++; if(on) requestAnimationFrame(f)}; requestAnimationFrame(f); await p(); on=false; const s=(performance.now()-t0)/1000; return `${(n/s).toFixed(1)} fps, 最长一帧 ${max.toFixed(0)} ms, 超过 40ms 的帧 ${over}/${n}, 历时 ${s.toFixed(1)}s`; }"""
WAIT = "async()=>{ while(__g.ui.locked) await new Promise(r=>setTimeout(r,30)); }"
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1920, 'height': 1080}); pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true'); pg.wait_for_timeout(1500)
    foe = sys.argv[1] if len(sys.argv) > 1 else 'taotie'
    print('开场   ', pg.evaluate(f"()=>({REC})(async()=>{{__g.fight('{foe}'); await ({WAIT})()}})"))
    print('待机   ', pg.evaluate(f"()=>({REC})(()=>new Promise(r=>setTimeout(r,2000)))"))
    for n, u, big in [('夜飞', 1, 'true'), ('青藤', 0, 'false'), ('讹火', 2, 'true'), ('水箭', 1, 'false'), ('如谣', 0, 'true'), ('火羽', 2, 'false')]:
        pg.evaluate("()=>{const b=__g.battle;b.sp=5;b.foe.hp=b.foe.max;b.units.forEach(u=>{u.hp=100;u.cd=0;u.acted=false})}")
        print(n, '  ', pg.evaluate(f"()=>({REC})(async()=>{{__g.act({{t:'act',u:{u},big:{big}}}); await ({WAIT})()}})"))
    print('敌方回合', pg.evaluate(f"()=>({REC})(async()=>{{__g.act({{t:'end'}}); await ({WAIT})()}})")); b.close()
