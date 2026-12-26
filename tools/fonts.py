"""字体子集:python -I tools/fonts.py <字体目录>  从源码收集用字,裁出 public/fonts 下两份 woff2。
python -I tools/fonts.py --check  核对现有子集是否覆盖源码中的全部汉字。字体目录需有 MaShanZheng.ttf 与 WenKai-Medium.ttf。"""
import sys, re, pathlib
from fontTools import subset
from fontTools.ttLib import TTFont
root = pathlib.Path(__file__).resolve().parent.parent; out = root / 'public' / 'fonts'
text = (root / 'index.html').read_text('utf8') + ''.join(p.read_text('utf8') for p in (root / 'src').rglob('*') if p.suffix in ('.ts', '.css'))
strip = re.sub(r'/\*[\s\S]*?\*/|(?<![:"\'])//[^\n]*', '', text)  # 注释里的字不必带上
han = sorted({c for c in strip if '\u3400' <= c <= '\u9fff'}); extra = [chr(i) for i in range(0x20, 0x7f)] + list('，。、：；·「」《》（）！？…—→×+−%　“”')
ALLOW = {('yuling-brush.woff2', '鸮'), ('yuling-brush.woff2', '·')}  # 毛笔体原字库就没有这两个,只在正文(楷体)里出现
def cmap(p): return set(TTFont(p).getBestCmap())
if sys.argv[1] == '--check':
    bad = {n: [c for c in han + list('，。、：；·「」《》（）！？') if ord(c) not in cmap(out / n) and (n, c) not in ALLOW] for n in ('yuling-brush.woff2', 'yuling-kai.woff2')}
    print(f'源码用字 {len(han)}', bad); sys.exit(1 if any(bad.values()) else 0)
src = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
for f, n, fam in (('MaShanZheng.ttf', 'yuling-brush.woff2', 'Yuling Brush'), ('WenKai-Medium.ttf', 'yuling-kai.woff2', 'Yuling Kai')):
    o = subset.Options(flavor='woff2', layout_features=['*'], name_IDs=['*'], notdef_outline=True); t = subset.load_font(src / f, o); s = subset.Subsetter(o); s.populate(text=''.join(han + extra)); s.subset(t)
    for r in list(t['name'].names):  # OFL 保留字体名:改过的版本须更名,版权与许可条目保留
        if r.nameID in (1, 3, 4, 16): t['name'].setName(fam, r.nameID, r.platformID, r.platEncID, r.langID)
        elif r.nameID == 6: t['name'].setName(fam.replace(' ', ''), 6, r.platformID, r.platEncID, r.langID)
    subset.save_font(t, out / n, o); print(n, len(han), '字', (out / n).stat().st_size // 1024, 'KB', '缺', [c for c in han if ord(c) not in cmap(out / n)])
