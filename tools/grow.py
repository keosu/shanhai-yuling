"""养成流程端到端:python tools/grow.py [截图目录]。真实点击走完 收服→换阵→重载→升层悟法→灵印→昼夜→重置。对局胜负由 fight.py 验证,这里压低敌人气血以求快。"""
import sys, json
from playwright.sync_api import sync_playwright
out = sys.argv[1] if len(sys.argv) > 1 else None; ok = True; URL = sys.argv[2] if len(sys.argv) > 2 else 'http://localhost:5173/'
def check(n, v, d=''):
    global ok; ok &= bool(v); print(('PASS ' if v else 'FAIL ') + n, d)
STEP = """async()=>{let i=0; while(i<1500&&__g.ui.locked&&!document.querySelector('.result')){ await __g.sim(1/30); i+=2; }}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1366, 'height': 768}); err = []
    pg.on('console', lambda m: err.append(m.text[:300]) if m.type in ('error', 'warning') else None); pg.on('pageerror', lambda e: err.append(str(e)[:300]))
    ev = pg.evaluate; S = lambda: json.loads(ev("localStorage.getItem('shanhai-yuling')") or 'null')
    def ready(): pg.wait_for_function('window.__g', timeout=60000); ev('__g.view.lockRatio=true;__g.pause(true)'); ev('__g.sim(.5)')
    def shot(n):
        if out: pg.wait_for_timeout(500); pg.screenshot(path=f'{out}/g_{n}.png')
    def meet(foe):
        x, z = {'dangkang': (13, 2.6), 'taotie': (7, -20.5)}.get(foe, (8, 27)); ev('async([x,z])=>{__g.pos.set(x,__g.L.groundH(x,z),z);await __g.sim(1.5)}', [x, z])
        ev('(f)=>{__g.wild[f].wait=Math.min(__g.wild[f].wait,.1)}', foe); ev('__g.sim(1.5)')  # 免去战后再现的等待
        for _ in range(8):  # 灵兽在走动,点不中就稍等再点
            at = ev("(f)=>{const v=__g.beasts[f].center.project(__g.view.camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}", foe); pg.mouse.click(*at); pg.wait_for_timeout(80)
            if pg.locator('#card button:visible').count() and ev("(f)=>document.querySelector('#card h2').textContent.startsWith({dangkang:'当康',bifang:'毕方',wenyao:'文鳐',taotie:'饕餮'}[f])", foe): break
            pg.keyboard.press('Escape'); ev('__g.sim(1)')
        pg.click('#card button'); ev(STEP); pg.wait_for_timeout(100)
    def seal(): ev("()=>{const f=__g.battle.foe;f.hp=Math.floor(f.max*.2);f.broken=1;__g.ui.begin()}"); pg.click('#battle .seal'); ev(STEP); pg.wait_for_timeout(100); t = pg.locator('.result').inner_text(); shot('result'); pg.click('.result button'); ev('__g.sim(1.5)'); pg.wait_for_timeout(150); return t
    tab = lambda: pg.locator('.tabs .on').text_content() if pg.locator('.book:visible').count() else None
    pg.goto(URL); ready(); check('新局从一层开始', '炼气一层' in pg.locator('.quest').inner_text() and '收服当康' in pg.locator('.quest').inner_text())
    meet('dangkang'); check('首战当康为一层', ev('__g.battle.foe.lv===1')); t = seal(); s = S()
    check('收服当康入册', 'dangkang' in s['owned'] and s['xp'] + s['lv'] > 1 and tab() == '灵兽', t.replace('\n', ' ')[:60]); check('册页停在当康', '当康' in pg.locator('.page.r h2').first.inner_text())
    pg.click('.page.r .swap button:has-text("鹿蜀")'); s = S(); check('当康换下鹿蜀上阵', s['team'] == ['dangkang', 'wenyao', 'bifang'], s['team']); shot('team')
    pg.click('.book .shut'); ev('__g.sim(1)'); check('首席当康随行', ev('__g.pal.b===__g.mine.dangkang&&__g.mine.dangkang.root.visible&&!__g.mine.lushu.root.visible'))
    pg.reload(); ready(); check('重载后进度仍在', S() == s and ev('__g.save.team[0]') == 'dangkang' and ev('__g.pal.b===__g.mine.dangkang'))
    meet('bifang'); check('当康出战', ev("__g.battle.units[0].id==='dangkang'") and '大穰' in pg.locator('#battle .unit').first.inner_text())
    sp = ev('__g.battle.sp'); pg.click('.unit:nth-child(1) .sk:nth-child(2)'); ev(STEP); pg.click('#battle .end'); ev(STEP); check('大穰使下回合灵力加二', ev('__g.battle.sp') == sp + 2, f"{sp} -> {ev('__g.battle.sp')}"); t = seal(); s = S()
    check('毕方灵印入手', s['marks'] == ['bifang'], t.replace('\n', ' ')[:80]); n = 0
    while S()['lv'] < 3 and n < 5:
        if tab(): pg.click('.book .shut')
        meet('dangkang'); seal(); n += 1
    check('升至三层自动翻到心法', tab() == '心法' and S()['lv'] >= 3, f"{n + 2} 战, {S()['lv']} 层"); shot('art')
    pg.click('.mod:has-text("蓄灵")'); check('悟得蓄灵', S()['arts'] == ['xu']); check('未到层数的心法不可点', pg.locator('.tier.closed .mod:disabled').count() == 6)
    pg.click('.tabs button:has-text("灵兽")'); pg.click('.seats .seat:has-text("毕方")'); pg.click('.mod:has-text("燎原")'); check('灵印改易神通', S()['mods'].get('bifang') == 0); pg.keyboard.press('Escape'); check('退出键合卷', not tab())
    pg.click('#time'); ev('__g.sim(3)'); check('入夜文鳐出没、毕方隐去', ev('__g.beasts.wenyao.root.visible&&!__g.beasts.bifang.root.visible') and S()['night'])
    meet('wenyao'); check('蓄灵首回合灵力加二', ev('__g.battle.sp') == 5 and ev("__g.battle.foe.lv===__g.save.lv")); shot('fight'); seal()
    if tab(): pg.click('.book .shut')
    pg.click('nav button[aria-label="起居"]'); pg.click('.opt:has-text("音律") button'); check('静音入档', S()['mute']); pg.click('.opt:has-text("重入山门") button'); check('重置须再确认', S() is not None and '确定抹去' in pg.locator('.opt:has-text("重入山门")').inner_text())
    pg.evaluate('window.__old=1'); pg.click('.opt:has-text("重入山门") button'); pg.wait_for_function('!window.__old', timeout=20000); ready(); check('重置后回到一层', ev('__g.save.lv===1&&__g.save.owned.length===3&&!__g.save.night') and S() is None)
    ev("localStorage.setItem('shanhai-yuling','{坏档')"); pg.reload(); ready(); check('坏档不致卡死', ev('__g.save.lv===1')); check('无报错', not err, err[:3]); b.close()
sys.exit(0 if ok else 1)
