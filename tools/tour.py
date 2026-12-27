"""自动通关：python tools/tour.py [起始域 0-15 或 roam] [域数] [rush|all] [截图目录]。开随心、按固定步长推进，走到营地开战、取所得、（all 时）探尽幽处、入山门，查报错、断路与卡顿。
服务器地址取环境变量 URL，默认 http://localhost:5173/；环境变量 SEED 可指定种子，重走某一张图。各域可分作几路同时跑，至多三路。"""
import sys, json, os, time
from playwright.sync_api import sync_playwright
which = sys.argv[1] if len(sys.argv) > 1 else '0'; most = int(sys.argv[2]) if len(sys.argv) > 2 else 4; mode = sys.argv[3] if len(sys.argv) > 3 else 'rush'; out = sys.argv[4] if len(sys.argv) > 4 else None; url = os.environ.get('URL', 'http://localhost:5173/')
LOOKS = 'peach bamboo maple lotus snow plum ice summit coral isles wreck whale ink ruin ember void'.split()
KITS = {0: {}, 1: dict(team=['bifang', 'dangkang', 'wenyao'], owned=['lushu', 'bifang', 'dangkang', 'wenyao'], arts=['xu', 'feng'], swords=dict(qingshuang=1, taomu=1), baos=dict(jingping=1, fantian=1, hulu=1), bag=['fantian', 'hulu']),
        2: dict(team=['bifang', 'bo', 'wenyao'], owned=['lushu', 'bifang', 'dangkang', 'wenyao', 'bo', 'jiao', 'jiuwei'], arts=['xu', 'feng', 'jian'], swords=dict(qingshuang=2, taomu=1, juque=1), baos=dict(jingping=1, fantian=2, hulu=2, shenhuo=1, kunxian=1), bag=['fantian', 'kunxian'], sword='taomu'),
        3: dict(team=['bifang', 'bo', 'fuzhu'], owned=['lushu', 'bifang', 'dangkang', 'wenyao', 'bo', 'jiao', 'jiuwei', 'fuzhu', 'chenghuang'], arts=['xu', 'feng', 'jian', 'zhou'], swords=dict(qingshuang=3, taomu=2, juque=1, canglang=2), baos=dict(jingping=2, fantian=2, hulu=2, shenhuo=1, bajiao=2, linglong=2), bag=['fantian', 'bajiao'], sword='canglang')}
BOT = """async ([n, all]) => { const g = __g, s = g.save, log = [], area = [], t0 = performance.now(); let stuck = 0, key = '', worst = 0, land = null, T0 = 0, skip = new Set(); g.pause(true); g.start(); const KIT = [s.sword, [...s.bag]]; const D = (o) => Math.hypot(o.x - g.pos.x, o.z - g.pos.z), near = (l) => l.sort((a, b) => D(a) - D(b))[0];
  while (area.length < n && performance.now() - t0 < 110000) {
    if (g.mode === 'busy' || g.mode === 'walk') await new Promise(r => setTimeout(r, 0)); const btn = document.querySelector('.result:not(.out) .btn'); if (btn) { btn.click(); continue; } if (g.book.isOpen) { const m = document.querySelector('.tier.wait .mod'); if (m) m.click(); else g.book.close(); continue; }
    if (g.land && g.land !== land) { if (land) area.push([land.look, Math.round(g.T - T0) + 's', '营' + land.won.length, '幽' + land.nook.length, '雾散' + Math.round(cells / 10.24) + '%', 'lv' + s.lv]); land = g.land; T0 = g.T; skip = new Set(); if (area.length >= n) break; } var cells = g.atlas.fog.n;
    const k = [land?.look, land?.won.length, land?.took.length, land?.nook.length, g.mode, s.tally].join(); if (k !== key) { key = k; stuck = 0; } else if (++stuck > 700) return { log, area, dead: k, kit: [s.sword, s.bag, s.team, JSON.stringify(s.mods)].join(' | '), duel: g.duel && { wheels: g.duel.wheels, kind: g.camp.kind, head: g.camp.head, t: Math.round(g.duel.t), over: g.duel.over, hero: [g.duel.hero.hp, g.duel.hero.max], foes: g.duel.foes.map(f => [f.id, Math.round(f.hp), Math.round(f.max), f.dead, +Math.hypot(f.x - g.pos.x, f.z - g.pos.z).toFixed(1)]) }, pos: g.pos.toArray(), feet: g.feet.toArray(), vel: g.vel.toArray(), ride: g.hero.ride, route: g.route.map(q => q.map(v => +v.toFixed(2))) };
    if (g.mode === 'walk' && !g.route.length) { if (KIT[1].length > 1) { s.sword = KIT[0]; s.bag = [...KIT[1]]; } // 所得只收不佩，免得拆散五行
     
      const gift = near(g.posts.filter(p => p.prop).map(p => p.prop)), camp = near(g.posts.filter(p => !land.won.includes(p.k.i)).map(p => p.at)), nook = all ? near(g.nooks.filter(q => !skip.has(q.j))) : null, gate = g.ahead.length ? g.world.gates[g.ahead[s.tally % g.ahead.length].i] : null, to = gift ?? (camp && (all || !gate) ? camp : null) ?? nook ?? gate;
      if (to && !g.go(to.x, to.z)) return { log, area, dead: '走不到 ' + (to === gift ? '所得' : to === camp ? '营地' : to === nook ? '幽处' + nook.j : '山门') + ` ${to.x.toFixed(1)},${to.z.toFixed(1)}`, pos: g.pos.toArray() }; const e = g.route.at(-1); if (to && e && Math.hypot(e[0] - to.x, e[1] - to.z) > 2.2) { if (to === nook) { log.push('幽处走不近 ' + land.look + nook.j); skip.add(nook.j); } else if (to !== camp) return { log, area, dead: '路断 ' + land.look + (to === gate ? ' 山门' : ' 所得'), end: e }; }
    }
    if (g.duel) g.duel.auto = true; const was = g.camp, m = g.mode, a = performance.now(); await g.sim(0.25); worst = Math.max(worst, performance.now() - a);
    if (g.duel) window.__d = g.duel; if (m === 'fight' && g.mode !== 'fight') { const d = window.__d; log.push([was.look, was.kind, was.head, d.over, Math.round(d.t) + 's', d.wheels + '轮', Math.round(100 * d.hero.hp / d.hero.max) + '%', s.lv + '/' + was.lv].join(' ')); }
  } return { log, area, end: s.roam ? '云游' + s.roam.n : s.at, slips: s.slips.length, worst: Math.round(worst) + 'ms/0.25s', done: area.length >= n }; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']); pg = b.new_page(viewport={'width': 640, 'height': 360}); errs = []; t0 = time.time()
    pg.on('pageerror', lambda e: errs.append(str(e)[:400])); pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' and '404' not in m.text else None); roam = which == 'roam'; i = 15 if roam else int(which); seed = int(os.environ.get('SEED') or int(time.time()) % 9000 + 1)
    kit = dict(v=3, seed=seed, lv=40 if roam else i // 4 * 10 + 1 + i % 4 * 2, xp=0, hpUp=i, team=['lushu'], owned=['lushu'], at=LOOKS[i], reach=i, done=roam, roam=dict(look='bamboo', seed=seed, round=0, won=[], took=[], nook=[], fog='', n=1) if roam else None, tally=10 + i, auto=True, mute=True, told=['how'], sword='qingshuang') | KITS[i // 4]
    pg.add_init_script(f"if(!sessionStorage.x){{sessionStorage.x=1;localStorage.setItem('shanhai-yuling',{json.dumps(json.dumps(kit))})}}"); pg.goto(url)
    for _ in range(300):
        if errs or pg.evaluate('!!window.__g && document.body.classList.contains("menu")'): break
        pg.wait_for_timeout(150)
    if errs: print(which, '载入失败', errs[:3]); b.close(); sys.exit(1)
    r = pg.evaluate(BOT, [most, mode == 'all']); [print(which, x) for x in r.pop('log')]; [print(which, '【域】', *x) for x in r.pop('area')]; print(which, f'种子 {seed}', r, f'{time.time() - t0:.0f}s', '报错', errs[:4])
    if out: pg.screenshot(path=os.path.join(out, f'tour{which}.jpg'), type='jpeg')
    b.close(); sys.exit(1 if errs or not r.get('done') else 0)
