"""探索操作检查。逻辑用固定步长推进(__g.sim),结果与帧率无关。"""
import sys
from playwright.sync_api import sync_playwright
ok = True
def check(name, cond, info=''):
    global ok; ok &= bool(cond); print('PASS' if cond else 'FAIL', name, info)
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True, args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 960, 'height': 540}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' else None)
    pg.goto('http://localhost:5173/'); pg.wait_for_function('window.__g', timeout=60000); pg.evaluate("async()=>{window.L=__g.L;__g.pause(true);await __g.sim(1)}")
    P = lambda: [round(v, 2) for v in pg.evaluate('[__g.pos.x,__g.pos.y,__g.pos.z]')]
    put = lambda x, z: pg.evaluate('([x,z])=>{__g.pos.set(x,L.groundH(x,z),z);__g.vel.set(0,0,0)}', [x, z])
    bad = pg.evaluate("""()=>{const o=[];let h=null;for(let i=1;i<L.PATH.length-1;i++){const[a,b]=L.PATH[i],[c,d]=L.PATH[i+1],n=Math.ceil(Math.hypot(c-a,d-b)/.09);
        for(let k=0;k<=n;k++){const x=a+(c-a)*k/n,z=b+(d-b)*k/n,g=L.groundH(x,z);if(h!==null&&!L.walkable(x,z,h))o.push([x,z,h,g]);h=g}}return o}""")
    check('主路全程可走', not bad, bad[:3])
    a = P(); pg.mouse.click(620, 400); check('点地设定路线', pg.evaluate('__g.route.length>0'))
    pg.evaluate('__g.sim(4)'); check('走到目标', pg.evaluate('__g.route.length===0') and a != P(), f'{a}->{P()}')
    put(3.4, 22); r = pg.evaluate("async()=>{const ok=__g.go(8,-8);await __g.sim(11);return ok}"); q = P(); check('点对岸自动过桥', r and abs(q[0]-8) < .6 and abs(q[2]+8) < .6, q)
    pg.evaluate("async()=>{__g.go(6,-27);await __g.sim(8)}"); q = P(); check('寻路上台地到祭坛', q[1] > 3.6 and q[2] < -26, q)
    # 起步与收步要有过程
    v = pg.evaluate("""async()=>{__g.pos.set(3.4,L.groundH(3.4,22),22);__g.vel.set(0,0,0);__g.go(3.4,26.5);const o=[];for(let i=0;i<110;i++){await __g.sim(1/60);o.push(Math.hypot(__g.vel.x,__g.vel.z))}return o}""")
    d = max(abs(v[i+1]-v[i]) for i in range(len(v)-1)); check('加减速平滑', d < .45 and max(v) > 4, f'峰值 {max(v):.1f} m/s,单帧最大变化 {d:.2f}')
    # 支撑脚在世界中的滑动
    s = pg.evaluate("""async()=>{const r=__g.hero.root,f=[r.getObjectByName('footl'),r.getObjectByName('footr')],V=__g.pos.clone().constructor,a=[new V,new V],b=new V;const out={};
      for(const [name,x,z,key] of [['跑',3.4,30,'w']]){__g.pos.set(x,L.groundH(x,z),z);__g.vel.set(0,0,0);__g.keys.add(key);await __g.sim(.8);let slip=0,n=0;f.forEach((o,i)=>o.getWorldPosition(a[i]));let lo=9;const T=[];
        for(let i=0;i<70;i++){await __g.sim(1/60);f.forEach((o,k)=>{o.getWorldPosition(b);T.push([b.y-__g.pos.y,Math.hypot(b.x-a[k].x,b.z-a[k].z)*60]);a[k].copy(b)})}
        __g.keys.delete(key);lo=Math.min(...T.map(t=>t[0]));for(const[y,sp]of T)if(y<lo+.03){slip+=sp;n++}out[name]=[slip/n,Math.hypot(__g.vel.x,__g.vel.z)]}return {out,g:__g.hero.gait}}""")
    sl, sp = s['out']['跑']; check('脚底不打滑', sl < sp * .3, f'支撑脚滑动 {sl:.2f} m/s,身体 {sp:.2f} m/s,步幅 {s["g"]["run"]["stride"]:.2f} m')
    # 环境回应
    pg.evaluate('async()=>{__g.wild.bifang.on=false;await __g.sim(2)}'); put(8, 20); pg.evaluate("async()=>{__g.keys.add('d');await __g.sim(1.2);__g.keys.delete('d')}"); check('草被踩倒', pg.evaluate('__g.env.live.size>10'), pg.evaluate('__g.env.live.size')); pg.evaluate('__g.sim(7)'); check('草会弹起', pg.evaluate('''()=>{const e=__g.env,N=e.N;let m=0;for(let x=6;x<16;x+=.3)for(let z=18;z<22;z+=.3)m=Math.max(m,e.data[Math.round((z/96+.5)*N)*N+Math.round((x/96+.5)*N)]);return m===0}'''))
    put(-1.2, 12.6); pg.evaluate("async()=>{__g.keys.add('w');await __g.sim(1.6);__g.keys.delete('w')}"); q = P(); check('可蹚浅水不入深水', q[1] >= -.46, q)
    # 视线:沿主路取样,镜头到主角之间被树干树冠遮挡的位置都应在淡出范围内(此处验证关注点跟随)
    check('淡出跟随主角', pg.evaluate("__g.G.uFocus.value.distanceTo(__g.pos)<.5"))
    pg.evaluate("()=>{__g.wild.bifang.on=true;__g.pos.set(3.2,1.2,22.5);return __g.sim(2)}"); hit = False
    for _ in range(12):
        hit = pg.evaluate("""async()=>{const v=__g.fish.root.position.clone();const c=__g.view.camera;c.updateMatrixWorld();v.project(c);
          document.getElementById('view').dispatchEvent(new PointerEvent('pointerdown',{button:0,clientX:(v.x+1)/2*innerWidth,clientY:(1-v.y)/2*innerHeight}));const h=!document.getElementById('card').hidden;if(!h)await __g.sim(1);return h}""")
        if hit: break
    check('点灵兽出图鉴', hit); pg.click('#time'); pg.evaluate('__g.sim(2)'); check('入夜', pg.evaluate('__g.view.night===1')); check('无报错', not errs, errs[:3]); b.close()
sys.exit(0 if ok else 1)
