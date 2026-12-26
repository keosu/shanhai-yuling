"""界面截图:python tools/ui.py <输出目录> <宽x高> <画面名...>。画面:walk night card boss beast mod art set fight hover foe2 bossfight win sealed"""
import sys, json
from playwright.sync_api import sync_playwright
out, size, names = sys.argv[1], [int(v) for v in sys.argv[2].split('x')], sys.argv[3:]
RICH = dict(v=1, lv=7, xp=96, team=['lushu', 'wenyao', 'bifang'], owned=['lushu', 'wenyao', 'bifang', 'dangkang'], marks=['bifang', 'dangkang'], mods={'bifang': 0}, arts=['hou'], wins={'dangkang': 3}, night=False, mute=False, fast=False)
UNTIL = "async(p)=>{let i=0;while(i<900&&__g.ui.locked){await __g.sim(1/30);i++}}"
def scene(pg, n):
    ev = pg.evaluate; go = lambda x, z: ev('async([x,z])=>{__g.pos.set(x,__g.L.groundH(x,z),z);await __g.sim(2)}', [x, z])
    click = lambda k: ev("""(k)=>{const v=__g.beasts[k].center.project(__g.view.camera);document.getElementById('view').dispatchEvent(new PointerEvent('pointerdown',{button:0,clientX:(v.x+1)/2*innerWidth,clientY:(1-v.y)/2*innerHeight}))}""", k)
    fight = lambda k: (ev("(k)=>{void __g.fight(k)}", k), pg.wait_for_timeout(60), ev(UNTIL))
    if n == 'walk': go(3.2, 25)
    elif n == 'night': ev('__g.setNight(1)'); go(6, 27)
    elif n == 'card': go(8, 27); click('bifang')
    elif n == 'boss': go(7, -19); click('taotie')
    elif n in ('beast', 'mod', 'art', 'set'): go(3.2, 25); ev("([t,i])=>__g.book.open(t,i)", ['beast' if n == 'mod' else n, {'mod': 'dangkang', 'beast': 'lushu'}.get(n)])
    elif n == 'fight': fight('dangkang')
    elif n == 'hover': fight('bifang'); pg.hover('.unit:nth-child(2) .sk:nth-child(2)')
    elif n == 'foe2': ev('__g.setNight(1)'); ev('async()=>{await __g.sim(2)}'); fight('wenyao')
    elif n == 'bossfight': fight('taotie')
    elif n in ('win', 'sealed'):
        fight('taotie' if n == 'win' else 'dangkang'); ev("async(s)=>{const b=__g.battle;b.foe.hp=s?60:5;if(s)b.foe.broken=1;void __g.act(s?{t:'seal'}:{t:'act',u:0,big:false});let i=0;while(i<900&&!document.querySelector('.result')){await __g.sim(1/30);i++}}", n == 'sealed')
    pg.wait_for_timeout(1100); pg.screenshot(path=f'{out}/u_{n}_{size[0]}.png')
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    for n in names:
        c = b.new_context(viewport={'width': size[0], 'height': size[1]}); pg = c.new_page(); pg.on('pageerror', lambda e: print(n, 'pageerror', str(e)[:500])); pg.on('console', lambda m: print(n, m.type, m.text[:400]) if m.type in ('error', 'warning') else None)
        if n != 'walk': pg.add_init_script(f"localStorage.setItem('shanhai-yuling',{json.dumps(json.dumps(RICH))})")
        pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true;__g.pause(true)'); pg.wait_for_timeout(900); scene(pg, n); c.close(); print('ok', n)
    b.close()
