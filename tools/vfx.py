"""战斗演出联系表:python tools/vfx.py <输出目录> <段落名...>。固定步长逐帧推进,截取若干帧拼成一张图。
段落:lushu0 lushu1 wenyao0 wenyao1 bifang0 bifang1 dangkang0 dangkang1(加 @ 对饕餮) | bf攻 wy攻 等 | dk攻 dk扫 dk蓄 dk击 | tt攻 tt扫 tt吞愈 tt吞噎 tt击 | break seal finish intro intro2"""
import sys, base64
from playwright.sync_api import sync_playwright
out, names = sys.argv[1], sys.argv[2:]
JS = """async([name,step,cols,rows])=>{
  const g=__g, W=640,H=360, cv=document.createElement('canvas'); cv.width=W*cols; cv.height=H*rows; const c=cv.getContext('2d'); let n=0;
  const snap=()=>{ g.view.render(performance.now()); if(n<cols*rows) c.drawImage(document.getElementById('view'),(n%cols)*W,Math.floor(n/cols)*H,W,H); n++; };
  const id=/^tt|finish|intro2|@/.test(name)?'taotie':name.startsWith('bf')?'bifang':name.startsWith('wy')?'wenyao':'dangkang', boss=id==='taotie'; name=name.replace('@',''); if(name.startsWith('dangkang')) g.save.team=['dangkang','wenyao','bifang'];
  const until=async(p,cap)=>{ let done=false; p.then(()=>{done=true},e=>{done=true;console.error(String(e&&e.stack||e))}); let i=0; while(!done&&i<cap){ await g.sim(1/60); i++; } return i; };
  if(g.mode!=='walk') throw new Error('mode '+g.mode); const it=g.fight(id);
  const run=async(p)=>{ let done=false; p.then(()=>{done=true},e=>{done=true;console.error(String(e&&e.stack||e))}); let i=0; while(!done&&i<1200){ await g.sim(1/60); if(i%step===0) snap(); i++; } return i; };
  let f=0; if(name.startsWith('intro')) f=await run(it); else {
    await until(it,1200); const b=g.battle, s=g.stage; let p; const m=name.match(/^(lushu|wenyao|bifang|dangkang)([01])$/);
    if(m){ p=s.play(b.act(g.save.team.indexOf(m[1]),!!+m[2])); }
    else if(/^(dk|tt|bf|wy)/.test(name)){ const k=name[2]; b.foe.step=b.foe.script.indexOf(k); if(name.endsWith('愈')){b.foe.hp-=200;b.qi=1;s.qi=1;} if(name.endsWith('噎')){b.qi=0;s.qi=0;} if(k==='击') s.charge=true; b.plan(); p=s.play(b.end()); }
    else if(name==='break'){ b.foe.armor=1; p=s.play(b.act(0,false)); }
    else if(name==='seal'){ b.foe.armor=1; b.foe.hp=90; await until(s.play(b.act(0,false)),900); p=s.play(b.seal()); }
    else if(name==='finish'){ b.foe.hp=10; p=s.play(b.act(1,false)); }
    f=await run(p); }
  return [cv.toDataURL('image/jpeg',.86), f, n, g.fx.count, g.eff.busy, g.view.renderer.info.programs.length]; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    for n in names:
        pg = b.new_page(viewport={'width': 1280, 'height': 720}); err = []
        pg.on('console', lambda m: print(f'  [{n} {m.type}]', m.text[:600]) if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: print(f'  [{n} pageerror]', str(e)[:600]))
        pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate('__g.view.lockRatio=true;__g.pause(true)'); pg.wait_for_timeout(300)
        big = n.rstrip('@') in ('lushu1', 'wenyao1', 'bifang1', 'dangkang1', 'seal', 'finish', 'intro2')
        d, f, k, parts, busy, prog = pg.evaluate(JS, [n, {'finish':22,'seal':16}.get(n, 11 if big else 7), 4, 5 if big else 4])
        open(f'{out}/v_{n.replace(chr(64), "_tt")}.jpg', 'wb').write(base64.b64decode(d.split(',')[1])); print(f'{n}: {f/60:.1f}s, {k} frames, particles {parts}, live {busy}, programs {prog}'); pg.close()
    b.close()
