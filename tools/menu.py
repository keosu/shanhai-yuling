"""菜单检查：python tools/menu.py [网址] [电脑|手机]，不写就两种都查。从开始菜单逐项点开，确认菜单让开、册页在最上层，点外面、点 ✕、按 Esc 都能关；再查首次进入与游戏内按钮。约半分钟。"""
import sys, os
from playwright.sync_api import sync_playwright
url = next((a for a in sys.argv[1:] if '://' in a), 'http://localhost:5173/'); out = os.path.join(os.environ.get('TEMP', '/tmp'), 'shots', 'menu'); os.makedirs(out, exist_ok=True); bad = []
SEE = """()=>{const m=document.querySelector('#menu'),c=getComputedStyle(m),v=document.querySelector('.veil:not([hidden])'),x=v&&v.querySelector('.shut'),r=x&&x.getBoundingClientRect(),
 top=r&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{menu:!m.classList.contains('off')&&c.pointerEvents!=='none',book:__g.book.isOpen,mode:__g.mode,shut:!!r&&r.width>0&&r.x>=0&&r.y>=0&&r.right<=innerWidth&&(top===x||x.contains(top))}}"""
def run(b, tag, size, touch):
    c = b.new_context(viewport={'width': size[0], 'height': size[1]}, has_touch=touch, is_mobile=touch); pg = c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200])); n = [0]
    def look(what, **want):
        pg.wait_for_timeout(650); s = pg.evaluate(SEE); pg.screenshot(path=f'{out}/{tag}{n[0]}.jpg', type='jpeg', quality=85); n[0] += 1; miss = {k: s[k] for k, v in want.items() if s[k] != v}; print(tag, n[0] - 1, what, '不对 ' + str(miss) if miss else '好', flush=True)
        if miss: bad.append(f'{tag} {what} {miss}')
    pg.goto(url); pg.wait_for_function('window.__g && document.body.classList.contains("menu")', timeout=90000); pg.wait_for_timeout(1200); look('开始菜单', menu=True, book=False)
    names = pg.locator('#menu nav button').all_inner_texts(); shut = {0: ('点外面', lambda: pg.mouse.click(12, size[1] - 12)), 1: ('点 ✕', lambda: pg.locator('.shut').click()), 2: ('按 Esc', lambda: pg.keyboard.press('Escape'))}
    for how, (word, close) in shut.items():
        for i in (1, 2):
            if how and i == 1 + how % 2: continue
            pg.locator('#menu nav button').nth(i).click(); look(f'点「{names[i].strip()}」', menu=False, book=True, shut=True); close(); look(f'{word}关掉', menu=True, book=False)
    pg.locator('#menu .go').click(); look(f'点「{names[0].strip()}」', menu=False); pg.mouse.click(size[0] / 2, size[1] / 2); look('点掉开场白', menu=False)
    pg.wait_for_function('__g.book.isOpen', timeout=15000); look('首次的玩法说明', menu=False, book=True, shut=True); pg.locator('.leafs button', has_text='跳过').click(); look('点「跳过」', menu=False, book=False, mode='walk')
    for i in range(pg.locator('#hud nav button, #mini').count()):
        x = pg.locator('#hud nav button, #mini').nth(i); t = x.get_attribute('aria-label') or str(i)
        if not x.is_visible(): continue
        x.click(); look(f'游戏里点「{t}」', book=True, shut=True); pg.mouse.click(12, size[1] - 12); look('点外面关掉', book=False)
    if errs: bad.append(f'{tag} 报错 {errs[:3]}')
    c.close()
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    [run(b, *x) for x in (('电脑', (1366, 768), False), ('手机', (844, 390), True)) if x[0] in sys.argv or not {'电脑', '手机'} & set(sys.argv)]; b.close()
print('全部通过' if not bad else '有问题：\n' + '\n'.join(bad)); sys.exit(bool(bad))
