"""应用图标：python tools/icons.py [预览图]。用自家毛笔体与水墨山形画出 public/icons 下各尺寸。"""
import sys, base64, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent; out = root / 'public' / 'icons'; out.mkdir(exist_ok=True)
font = base64.b64encode((root / 'public/fonts/yuling-brush.woff2').read_bytes()).decode()
JS = r'''async ([N, mask]) => {
  const f = new FontFace('B', `url(data:font/woff2;base64,${window.F})`); await f.load(); document.fonts.add(f); const S = 1024, v = document.createElement('canvas'); v.width = v.height = S; const c = v.getContext('2d'); let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  if (!mask) { c.beginPath(); c.roundRect(0, 0, S, S, 200); c.clip(); }
  let g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#dfe7dc'); g.addColorStop(.5, '#f3ead0'); g.addColorStop(1, '#e6d3a6'); c.fillStyle = g; c.fillRect(0, 0, S, S);
  for (let i = 0; i < 60; i++) { const x = r() * S, y = r() * S, q = 80 + r() * 200, a = c.createRadialGradient(x, y, 0, x, y, q); a.addColorStop(0, i % 3 ? 'rgba(138,106,60,.05)' : 'rgba(255,255,255,.1)'); a.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = a; c.fillRect(0, 0, S, S); }
  g = c.createRadialGradient(700, 300, 20, 700, 300, 190); g.addColorStop(0, '#d2543a'); g.addColorStop(1, '#a8321f'); c.fillStyle = g; c.beginPath(); c.arc(700, 310, 172, 0, 7); c.fill();
  const ridge = (y0, h, seed, top, bot) => { s = seed; const p = []; for (let i = 0; i <= 8; i++) p.push([i * S / 8, y0 - h * (.25 + r() * .75) * (i % 2 ? 1 : .35)]); c.beginPath(); c.moveTo(0, S); c.lineTo(...p[0]); for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [x, y] = p[i]; c.bezierCurveTo(a + 55, b, x - 55, y, x, y); } c.lineTo(S, S); g = c.createLinearGradient(0, y0 - h, 0, y0 + 190); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fill(); };
  ridge(700, 260, 11, 'rgba(120,158,150,.75)', 'rgba(230,226,200,.2)'); ridge(850, 260, 29, 'rgba(66,110,106,.9)', 'rgba(214,214,188,.25)'); ridge(1010, 210, 63, '#24423f', '#3c625a');
  const z = mask ? 560 : 660; c.font = `${z}px B`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const m = c.measureText('御'), y = S / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 + 6; c.lineJoin = 'round'; c.shadowColor = 'rgba(30,20,10,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.lineWidth = 46; c.strokeStyle = '#f7eed6'; c.strokeText('御', S / 2, y); c.shadowColor = 'transparent'; c.fillStyle = '#1d1512'; c.fillText('御', S / 2, y);
  if (!mask) { c.strokeStyle = '#8f6a35'; c.lineWidth = 16; c.beginPath(); c.roundRect(34, 34, S - 68, S - 68, 168); c.stroke(); c.lineWidth = 5; c.beginPath(); c.roundRect(62, 62, S - 124, S - 124, 144); c.stroke(); }
  const o = document.createElement('canvas'); o.width = o.height = N; const k = o.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(v, 0, 0, N, N); return o.toDataURL('image/png').split(',')[1]; }'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge'); pg = b.new_page(); pg.evaluate('(f) => { window.F = f; }', font)
    for name, n, mask in (('icon-192', 192, False), ('icon-512', 512, False), ('mask-512', 512, True), ('apple-180', 180, True)): (out / f'{name}.png').write_bytes(base64.b64decode(pg.evaluate(JS, [n, mask])))
    b.close()
print({f.name: f.stat().st_size // 1024 for f in out.iterdir()})
