"""样张截图:python tools/shot.py <输出目录> <场景名...>。可多进程并行,各开各的浏览器。"""
import sys
from playwright.sync_api import sync_playwright
out, names = sys.argv[1], sys.argv[2:]
PAV, GATE = ([-1, 3.4, 13], [-11, 3.2, 0]), ([2.5, 3.4, 4.5], [5.2, 4.0, -8])
# 名称: (昼夜, 镜头, 主角位置, 先走向)
S = {'start': (0, None, None, None), 'night': (1, None, None, None), 'pav': (0, PAV, None, None), 'gatenight': (1, GATE, None, None),
     'hero': (0, ([4.5, 2.9, 19.6], [3.2, 2.45, 22.5]), None, None), 'altar': (0, ([6, 11, -14], [6, 4, -31]), None, None), 'meadow': (0, None, (13, 1.5), None),
     'wide': (0, ([14, 13, 32], [-2, 5, -12]), None, None), 'sky': (0, ([3, 6, 20], [-14, 14, -40]), None, None),
     'run': (0, None, (3.5, 24), (9, 18)), 'wade': (0, ([1.5, 2.6, 13.2], [-3.4, .8, 9.6]), (-1.2, 12.6), (-6, 8.8)), 'grass': (0, ([11.5, 4.2, 22.5], [7.8, 1, 18.6]), (4.5, 21.5), (9.5, 17.5)),
     'occl': (0, None, (-10.5, 17.5), None), 'stairs': (0, None, (7, -9.5), (7.4, -16))}
LINE="()=>{const L=__g.L,B={...__g.beasts,lushu:__g.mine.lushu};__g.pal.set(null,__g.pos,0);B.bifang.show(true);B.lushu.show(true);[['lushu',12.6,-1.2,.5],['bifang',14.6,-.8,.25],['dangkang',16.8,-.8,-.3],['taotie',15.6,-6.5,0]].forEach(([n,x,z,y])=>{B[n].place(__g.pos.clone().set(x,L.groundH(x,z),z),y)})}"
S['line']=(0,([15.2,3.4,6.2],[15.2,1.7,-4]),(3,20),None); S['line2']=(0,([12.2,2.2,3.4],[13.6,1.2,-1]),(3,20),None); S['line3']=(0,([18.6,2.0,3.2],[16.6,.9,-1.2]),(3,20),None); S['tao']=(0,([12.5,4.2,1.6],[15.6,2.4,-6.5]),(3,20),None)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1600, 'height': 900})
    pg.on('console', lambda m: print('[%s]' % m.type, m.text[:500]) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('[pageerror]', str(e)[:600]))
    pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true;__g.pause(true)'); pg.add_style_tag(content='#hint{display:none}')
    if any(n in ('line','line2','line3','tao') for n in names): pg.evaluate(LINE)
    for n in names:
        nt, cam, at, to = S[n]
        pg.evaluate("""async([n,c,at,to])=>{const L=__g.L;__g.setNight(n);__g.view.debugCam=c&&{p:c[0],l:c[1]};
          if(at){__g.pos.set(at[0],L.groundH(at[0],at[1]),at[1]);__g.vel.set(0,0,0)} await __g.sim(1.5); if(to){__g.go(to[0],to[1]);await __g.sim(1.05)}}""", [nt, cam, at, to])
        pg.wait_for_timeout(350); pg.screenshot(path=f'{out}/{n}.png')
    b.close(); print('done', *names)
