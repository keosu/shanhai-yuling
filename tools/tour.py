"""自动通关：python tools/tour.py [境 0-3 或 roam] [关数] [截图目录]。开随心、按固定步长推进，逐关走完「战、取、择门」，查报错与卡顿。需开发服务器在 5173。"""
import sys, json, os, time
from playwright.sync_api import sync_playwright
which = sys.argv[1] if len(sys.argv) > 1 else '0'; most = int(sys.argv[2]) if len(sys.argv) > 2 else 6; out = sys.argv[3] if len(sys.argv) > 3 else None
KITS = {'1': dict(lv=11, team=['bifang', 'dangkang', 'wenyao'], owned=['lushu', 'bifang', 'dangkang', 'wenyao'], arts=['xu', 'feng'], swords=dict(qingshuang=1, taomu=1), baos=dict(jingping=1, fantian=1, hulu=1), bag=['fantian', 'hulu']),
        '2': dict(lv=21, team=['bifang', 'bo', 'wenyao'], owned=['lushu', 'bifang', 'dangkang', 'wenyao', 'bo', 'jiao', 'jiuwei'], arts=['xu', 'feng', 'jian'], swords=dict(qingshuang=2, taomu=1, juque=1), baos=dict(jingping=1, fantian=2, hulu=2, shenhuo=1), bag=['fantian', 'kunxian'], sword='taomu'),
        '3': dict(lv=31, team=['bifang', 'bo', 'fuzhu'], owned=['lushu', 'bifang', 'dangkang', 'wenyao', 'bo', 'jiao', 'jiuwei', 'fuzhu', 'chenghuang'], arts=['xu', 'feng', 'jian', 'zhou'], swords=dict(qingshuang=3, taomu=2, juque=1, canglang=2), baos=dict(jingping=2, fantian=2, hulu=2, shenhuo=1, bajiao=2, linglong=2), bag=['fantian', 'bajiao'], sword='canglang')}
KITS['2']['baos']['kunxian'] = 1; KITS['roam'] = dict(KITS['3'], lv=38, done=True, roam=True, top=3)
BOT = """async (n) => { const g = __g, s = g.save, log = [], t0 = performance.now(); let stuck = 0, key = '', worst = 0; g.pause(true);
  while (log.length < n && performance.now() - t0 < 100000) {
    if (g.mode === 'busy' || g.mode === 'walk') await new Promise(r => setTimeout(r, 0)); const btn = document.querySelector('.result:not(.out) .btn'); if (btn) { btn.click(); continue; } if (g.book.isOpen) { const m = document.querySelector('.tier.wait .mod'); if (m) m.click(); else g.book.close(); continue; }
    const k = [s.at.realm, s.at.step, s.phase, g.mode, s.tally].join(); if (k !== key) { key = k; stuck = 0; } else if (++stuck > 900) return { log, dead: k, pos: g.pos.toArray(), route: g.route.length };
    if (g.mode === 'walk' && !g.route.length) { if (s.phase === 'fight') { const f = g.world.site.field; g.go(f.x, f.z); } else if (s.phase === 'find') { const f = g.world.site.find; if (!g.go(f.x, f.z)) return { log, dead: 'find unreachable' }; } else { const a = g.ahead.find(a => a.k && a.k.kind === 'pet') ?? g.ahead[s.tally % g.ahead.length], q = a && g.world.gates[a.i]; if (q && !g.go(q.x, q.z)) return { log, dead: 'gate unreachable' }; } }
    if (g.duel && !g.duel.auto) g.duel.auto = true; const T = g.T, was = g.stop, ph = s.phase, m = g.mode; const a = performance.now(); await g.sim(0.25); worst = Math.max(worst, performance.now() - a);
    if (g.duel) window.__d = g.duel; if (m === 'fight' && g.mode !== 'fight') { const d = window.__d; log.push([was.realm + '-' + was.step, was.look, was.kind, was.head, d.over, Math.round(d.t) + 's', d.wheels + '轮', Math.round(100 * d.hero.hp / d.hero.max) + '%', 'lv' + s.lv]); }
  } return { log, end: [s.at.realm, s.at.step, s.phase], team: s.team, owned: s.owned.length, worst: Math.round(worst) + 'ms/0.25s' }; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']); pg = b.new_page(viewport={'width': 640, 'height': 360}); errs = []; t0 = time.time()
    pg.on('pageerror', lambda e: errs.append(str(e)[:400])); pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' and '404' not in m.text else None)
    if which in KITS:
        LOOK = {'1': 'snow', '2': 'coral', '3': 'ink', 'roam': 'peach'}[which]; r = 0 if which == 'roam' else int(which); kit = dict(v=2, xp=0, hpUp=r * 2, marks=[], mods={}, wins={}, at=dict(realm=r, step=0, look=LOOK, kind='pet' if which == 'roam' else 'open', seed=int(time.time()) % 9000 + 1), phase='fight', trail=['open'], top=r, done=False, roam=False, best=0, tally=10 + r, auto=True, mute=True, told=[], sword='qingshuang') | KITS[which]
        pg.add_init_script(f"if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('shanhai-yuling',{json.dumps(json.dumps(kit))})}}")
    pg.goto('http://localhost:5173/')
    for _ in range(200):
        if errs or pg.evaluate('!!window.__g'): break
        pg.wait_for_timeout(200)
    if errs: print(which, '载入失败', errs[:3]); b.close(); sys.exit(1)
    r = pg.evaluate(BOT, most); [print(which, *x) for x in r.pop('log')]; print(which, r, f'{time.time() - t0:.0f}s', '报错', errs[:4])
    if out: pg.screenshot(path=os.path.join(out, f'tour{which}.jpg'), type='jpeg')
    b.close(); sys.exit(1 if errs or 'dead' in r else 0)
