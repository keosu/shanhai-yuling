"""端到端对局:python tools/fight.py <dangkang|bifang|wenyao|taotie|lose> [截图目录]。lose 为一层修为、只结束回合直至落败。经真实点击开战、出招,核对界面与规则一致、演出收尾干净。"""
import sys, json
from playwright.sync_api import sync_playwright
lose = sys.argv[1] == 'lose'; foe, out = 'taotie' if lose else sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else None); ok = True
ALL = ['lushu', 'wenyao', 'bifang', 'dangkang']
SAVE = {'bifang': dict(v=1, lv=2, owned=ALL, wins={'dangkang': 1}), 'wenyao': dict(v=1, lv=5, owned=ALL, team=['lushu', 'dangkang', 'bifang'], arts=['sheng'], wins={'dangkang': 1}, night=True), 'taotie': dict(v=1, lv=6, owned=ALL, arts=['xu', 'feng'], wins={'dangkang': 2})}.get(sys.argv[1])
def check(n, v, d=''):
    global ok; ok &= bool(v); print(('PASS ' if v else 'FAIL ') + n, d)
# 前瞻一回合的简单策略:攒够克制与相生,能封则封
PLAN = """()=>{const b=__g.battle,s=b.units; if(!b.whySeal()) return '.seal';
  const order=(l)=>{ for(const [i,k] of l) if(!b.why(i,!!k)) return [i,k]; return null; };
  const swallow=b.intent.kind==='吞'&&b.foe.broken!==2, low=b.foe.id==='dangkang'&&b.foe.hp<=130&&!b.foe.broken;
  const hit=b.intent.kind==='击'&&b.foe.broken!==2, t=b.intent.target; if(hit&&b.sp>=1&&!s[t].guard&&s.some(u=>u.acted)&&b.canGuard(t)) return `.unit:nth-child(${t+1}) .gd`;
  const l=b.foe.id==='wenyao'?[[2,1],[1,0],[2,0],[0,1],[0,0]]:low?[[0,1],[0,0]]:swallow?[[2,0],[1,0],[0,1],[0,0]]:[[1,1],[0,1],[2,1],[1,0],[0,0],[2,0]]; const p=order(l); return p?`.unit:nth-child(${p[0]+1}) .sk:nth-child(${p[1]+1})`:'.end'; }"""
SYNC = """()=>{const b=__g.battle,q=(s)=>[...document.querySelectorAll('#battle '+s)]; return {foe:q('.foe .num')[0].textContent===`${b.foe.hp} / ${b.foe.max}`, hp:q('.unit .num').map(e=>parseInt(e.textContent)).join()===b.units.map(u=>u.hp).join(), arm:q('.foe .arm i:not(.x)').length===b.foe.armor, sp:q('.sp i:not(.x)').length===b.sp}; }"""
SNAP = "JSON.stringify([__g.battle.turn,__g.battle.sp,__g.battle.foe.hp,__g.battle.over,__g.battle.units.map(u=>[u.hp,u.acted,u.guard])])"
STEP = """async(cap)=>{let i=0; while(i<cap&&__g.ui.locked&&!document.querySelector('.result')){ await __g.sim(1/30); i+=2; } return i/60}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1600, 'height': 900}); err = []
    pg.on('console', lambda m: err.append(m.text[:400]) if m.type in ('error', 'warning') else None); pg.on('pageerror', lambda e: err.append(str(e)[:400]))
    if SAVE: pg.add_init_script(f"if(!localStorage.getItem('shanhai-yuling'))localStorage.setItem('shanhai-yuling',{json.dumps(json.dumps(SAVE))})")
    pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true;__g.pause(true)')
    # 走到近前,点选
    x, z = {'dangkang': (13, 2.6), 'taotie': (7, -20.5)}.get(foe, (8, 27))
    pg.evaluate('async([x,z])=>{__g.pos.set(x,__g.L.groundH(x,z),z);await __g.sim(1.5)}', [x, z]); pg.wait_for_timeout(200)
    base = pg.evaluate('[__g.view.scene.children.length,__g.eff.busy,__g.view.renderer.info.memory.geometries]')
    at = pg.evaluate("(f)=>{const v=__g.beasts[f].center.project(__g.view.camera);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}", foe)
    if out: pg.screenshot(path=f'{out}/f_{sys.argv[1]}_field.png')
    pg.mouse.click(*at); pg.wait_for_timeout(150); check('点选灵兽弹出图鉴', pg.locator('#card button').count() == 1, pg.locator('#card h2').text_content() if pg.locator('#card h2').count() else '')
    if out: pg.screenshot(path=f'{out}/f_{sys.argv[1]}_card.png')
    pg.click('#card button'); t = pg.evaluate(STEP, 1500); check('开场后轮到玩家', not pg.evaluate('__g.ui.locked'), f'{t:.1f}s'); pg.wait_for_timeout(600)
    if out: pg.screenshot(path=f'{out}/f_{sys.argv[1]}_start.png')
    bad, tot, n, slow, dead = [], 0, 0, 0, 0
    while n < 70 and not pg.locator('.result').count():
        s = '.end' if lose else pg.evaluate(PLAN); was = pg.evaluate(SNAP); pg.click('#battle ' + s, timeout=3000); n += 1; dead += pg.evaluate(SNAP) == was; t = pg.evaluate(STEP, 1500); tot += t; slow = max(slow, t)
        if pg.locator('.result').count(): break
        if pg.evaluate('__g.ui.locked'): bad.append('stuck ' + s); break
        r = pg.evaluate(SYNC); bad += [f'{n}{s}:{k}' for k, v in r.items() if not v]
        if out and n in (2, 5): pg.locator('#battle .unit:nth-child(3) .sk').first.hover(); pg.wait_for_timeout(500); pg.screenshot(path=f'{out}/f_{sys.argv[1]}_{n}.png'); pg.mouse.move(800, 300)
    r = pg.evaluate("({over:__g.battle.over,turn:__g.battle.turn,hp:__g.battle.units.map(u=>u.hp),foe:__g.battle.foe.hp})")
    check('界面始终与规则一致', not bad, str(bad[:5])); check('每次点击都生效', dead == 0, f'{dead}/{n} 次落空'); check('打出结果', r['over'] in (['lose'] if lose else ['sealed'] if foe == 'dangkang' else ['win'] if foe == 'taotie' else ['win', 'sealed']), str(r)); print(f'     {n} 次操作, 演出共 {tot:.0f}s, 单次最长 {slow:.1f}s')
    pg.wait_for_timeout(500)
    if out: pg.screenshot(path=f'{out}/f_{sys.argv[1]}_result.png')
    if pg.locator('.result').count(): pg.click('.result button')
    pg.evaluate('__g.sim(1.5)'); pg.wait_for_timeout(200); want = pg.evaluate("(()=>{const s=__g.save,t=[3,6,9].filter(l=>s.lv>=l).length;return s.arts.length<t?'心法':null})()") or ('灵兽' if r['over'] == 'sealed' or foe == 'taotie' and not lose else None)
    got = pg.locator('.tabs .on').text_content() if pg.locator('.book').count() else None; check('战后册页按需翻开', got == want, f'{got} / {want}')
    if got: pg.click('.book .shut')
    check('已存档', pg.evaluate("localStorage.getItem('shanhai-yuling')===JSON.stringify(__g.save)"))
    pg.evaluate('__g.sim(1.5)'); pg.wait_for_timeout(200); end = pg.evaluate('[__g.view.scene.children.length,__g.eff.busy,__g.view.renderer.info.memory.geometries]')
    check('回到探索', pg.evaluate("__g.mode==='walk'&&!__g.stage.active&&!document.body.classList.contains('fight')")); check('特效与物体全部回收', end[0] <= base[0] + 1 and end[1] == 0, f'{base} -> {end}')
    p0 = pg.evaluate('[__g.pos.x,__g.pos.z]'); pg.keyboard.down('s'); pg.evaluate('__g.sim(1)'); pg.keyboard.up('s'); p1 = pg.evaluate('[__g.pos.x,__g.pos.z]'); check('战后可继续行走', abs(p0[0]-p1[0]) + abs(p0[1]-p1[1]) > 1)
    if foe == 'dangkang': check('当康已收服', pg.evaluate("__g.save.owned.includes('dangkang')"))
    if out: pg.evaluate('__g.sim(1)'); pg.wait_for_timeout(200); pg.screenshot(path=f'{out}/f_{sys.argv[1]}_after.png')
    check('无报错', not err, str(err[:3])); b.close()
sys.exit(0 if ok else 1)
