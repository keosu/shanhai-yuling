/** 古典纹样：全部以代码绘成，写入 CSS 变量供界面取用。 */
const uri = (w: number, h: number, body: string, fit = '') => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${fit}>${body}</svg>`)}")`;
const four = (g: string, s = 96) => [0, 90, 180, 270].map((a) => `<g transform="rotate(${a} ${s / 2} ${s / 2})">${g}</g>`).join('');

/** 委角双线框，四角嵌回纹。九宫切片 32 */
const frame = (a: string, b: string, key = true) => uri(96, 96, `<g fill="none" stroke-linecap="square">${four(`<path d="M1.5 32V11H6V6H11V1.5H64" stroke="${a}" stroke-width="1.7"/><path d="M5.6 32V14.6H10V10H14.6V5.6H64" stroke="${b}" stroke-width=".9"/>${key ? `<path d="M10 24V18.4H18.4V10H24M13.4 21.6H21.6V13.4" stroke="${b}" stroke-width="1.1"/>` : ''}`)}</g>`);
/** 如意云头 */
const ruyi = (c: string) => uri(120, 34, `<g fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"><path d="M60 31C44 31 36 26 36 17c0-7 8-10 12-6 3 4 0 9-4 7M60 31C76 31 84 26 84 17c0-7-8-10-12-6-3 4 0 9 4 7M48 11C49 1 71 1 72 11M54 18c0-7 12-7 12 0 0 5-3 7-6 10-3-3-6-5-6-10Z"/><path d="M34 22C26 22 24 13 18 15s-3 9 1 7M2 22H17M86 22c8 0 10-9 16-7s3 9-1 7M103 22h15"/></g>`);
/** 团云，作暗纹 */
const cloud = (c: string) => uri(150, 90, `<g fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round"><path id="a" d="M12 40c-8-10 6-20 14-12 2-14 24-14 26 0 10-6 20 6 12 14H18c-3 0-5-1-6-2M26 28c-1 6 5 9 9 5 3-4-2-8-5-5M52 28c-4 1-5 7 0 8 4 0 5-5 2-6"/><path d="M88 78c-8-9 5-18 12-11 2-12 21-12 23 0 9-5 17 5 11 12H94c-3 0-5 0-6-1M100 67c0 5 5 8 8 4 2-3-2-6-5-4M123 67c-4 1-4 6 0 7 3 0 4-4 2-5"/></g>`);
/** 圆牌：双环、连珠、内圈暗光 */
const medal = (rim: string, in1: string, in2: string) => uri(100, 100, `<defs><radialGradient id="g" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="${in1}"/><stop offset="1" stop-color="${in2}"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#g)" stroke="${rim}" stroke-width="2.4"/><circle cx="50" cy="50" r="38.5" fill="none" stroke="${rim}" stroke-width="1" opacity=".85"/><g fill="${rim}">${Array.from({ length: 28 }, (_, i) => `<circle cx="${(50 + Math.cos((i * 6.2832) / 28) * 43.4).toFixed(2)}" cy="${(50 + Math.sin((i * 6.2832) / 28) * 43.4).toFixed(2)}" r="${i % 7 ? 1 : 2.1}" opacity="${i % 7 ? 0.7 : 1}"/>`).join('')}</g>`);
/** 月洞窗环，罩在头像外 */
const moon = (rim: string) => uri(120, 120, `<g fill="none" stroke="${rim}"><circle cx="60" cy="60" r="57.6" stroke-width="2.6"/><circle cx="60" cy="60" r="50.5" stroke-width="1.1"/>${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5} 60 60)" d="M60 3.6v5.6M55 9.4c0-3 10-3 10 0" stroke-width=".9"/>`).join('')}</g>`);
/** 卷轴杆：两端轴头，中段可拉伸 */
const rod = () => uri(160, 24, `<defs><linearGradient id="w" x2="0" y2="1"><stop offset="0" stop-color="#7d5638"/><stop offset=".35" stop-color="#5b3a25"/><stop offset="1" stop-color="#2c1a12"/></linearGradient><linearGradient id="k" x2="0" y2="1"><stop offset="0" stop-color="#ecd9a8"/><stop offset=".5" stop-color="#b08d57"/><stop offset="1" stop-color="#6b4e2a"/></linearGradient></defs><rect x="14" y="5" width="132" height="14" fill="url(#w)"/><g fill="url(#k)"><path d="M1 6q5-3 9-3v18q-4 0-9-3z"/><rect x="10" y="2" width="5" height="20" rx="1.5"/><path d="M159 6q-5-3-9-3v18q4 0 9-3z"/><rect x="145" y="2" width="5" height="20" rx="1.5"/></g>`);
/** 墨笔一抹，作提示衬底 */
const stroke = (c: string) => uri(600, 70, `<defs><filter id="r" x="-5%" y="-30%" width="110%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".018 .32" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="18"/></filter></defs><path filter="url(#r)" d="M20 36C60 6 180 4 300 6s240-3 284 22c-10 26-100 36-280 37S50 62 20 36Z" fill="${c}"/>`, ' preserveAspectRatio="none"');
/** 流苏 */
const tassel = (c: string) => uri(24, 70, `<g stroke="${c}" fill="none" stroke-width="1.4"><path d="M12 0v14"/>${[6, 8, 10, 12, 14, 16, 18].map((x) => `<path d="M${12 + (x - 12) * 0.5} 26Q${x} 44 ${x + (x - 12) * 0.25} 68"/>`).join('')}</g><circle cx="12" cy="17" r="4.4" fill="#7fae98" stroke="#dcc58e"/><rect x="8" y="22" width="8" height="5" rx="1.5" fill="#dcc58e"/>`);
/** 远山淡墨，衬在头像后 */
const hills = () => uri(120, 120, `<defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#dfe3d2"/><stop offset="1" stop-color="#f1e7cd"/></linearGradient></defs><rect width="120" height="120" fill="url(#s)"/><circle cx="86" cy="30" r="11" fill="#c9674a" opacity=".5"/><path d="M0 74q12-26 24-18t16-18q10-10 20 12t24-6 36 26v50H0z" fill="#8fa79d" opacity=".45"/><path d="M0 92q20-20 40-10t36-8 44 14v32H0z" fill="#6d8a80" opacity=".5"/>`);

/** 宣纸：底色、云斑、草筋 */
function paper(base: string, dark: string, seed: number) {
  const N = 360, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d')!; let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); c.fillStyle = base; c.fillRect(0, 0, N, N);
  for (let i = 0; i < 46; i++) { const x = r() * N, y = r() * N, q = 30 + r() * 70; for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, q); g.addColorStop(0, i % 3 ? dark : '#ffffff'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = 0.045; c.fillStyle = g; c.fillRect(0, 0, N, N); } }
  c.lineCap = 'round'; for (let i = 0; i < 420; i++) { const x = r() * N, y = r() * N, a = r() * 6.28, l = 3 + r() * 14; c.globalAlpha = 0.05 + r() * 0.09; c.strokeStyle = i % 4 ? dark : '#fffaf0'; c.lineWidth = 0.4 + r() * 0.5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l + r() * 5, y + Math.sin(a) * l, x + Math.cos(a + 0.5) * l * 1.6, y + Math.sin(a + 0.5) * l * 1.6); c.stroke(); }
  c.globalAlpha = 1; return `url(${cv.toDataURL('image/webp', 0.9)})`;
}
/** 漆木：深底上横向木纹 */
function lacquer() {
  const N = 360, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d')!; let s = 77; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); c.fillStyle = '#2b1d16'; c.fillRect(0, 0, N, N);
  for (let i = 0; i < 190; i++) { const y = r() * N, a = 1 + r() * 4, p = Math.floor(1 + r() * 3) * (6.2832 / N), f = r() * 6.28; c.globalAlpha = 0.05 + r() * 0.12; c.strokeStyle = i % 3 ? '#150c08' : '#6a4227'; c.lineWidth = 0.5 + r() * 1.4; c.beginPath(); for (let x = 0; x <= N; x += 12) c.lineTo(x, y + Math.sin(x * p + f) * a); c.stroke(); }
  c.globalAlpha = 1; return `url(${cv.toDataURL('image/webp', 0.9)})`;
}

export function dress() {
  const v: Record<string, string> = {
    '--fr-gold': frame('#c9a567', '#e6cf9a'), '--fr-ink': frame('#6b5233', '#a88a58'), '--fr-thin': frame('#a88a58', 'rgba(168,138,88,.55)', false), '--fr-pale': frame('#ecd9a8', '#c9a567', false),
    '--ruyi': ruyi('#a07c45'), '--ruyi-gold': ruyi('#e0c48a'), '--cloud': cloud('#a88a58'), '--cloud-gold': cloud('#c9a567'),
    '--md-lac': medal('#d3b479', '#5a3b2a', '#22150f'), '--md-red': medal('#ecd29a', '#b8402f', '#701c13'), '--md-jade': medal('#ecd9a8', '#7fae98', '#2f5c4c'), '--md-gold': medal('#fff0c4', '#dcae58', '#8a5a1e'),
    '--moon': moon('#8a6a3c'), '--moon-gold': moon('#dcc08a'), '--rod': rod(), '--stroke': stroke('rgba(28,22,18,.8)'), '--stroke-red': stroke('rgba(130,34,24,.9)'), '--tassel': tassel('#a5382a'), '--hills': hills(),
    '--paper': paper('#efe4c8', '#8a6a3c', 11), '--slip': paper('#f6eed9', '#a08455', 29), '--lac': lacquer(),
  };
  for (const [k, x] of Object.entries(v)) document.documentElement.style.setProperty(k, x);
}

/** 几枚一眼认得的小图标 */
const g = (s: string) => `<svg class="glyph" viewBox="0 0 32 32" aria-hidden="true">${s}</svg>`;
export const GLYPH = {
  paw: g('<g fill="currentColor"><ellipse cx="6.6" cy="14.6" rx="2.7" ry="3.7" transform="rotate(-24 6.6 14.6)"/><ellipse cx="12.4" cy="8.4" rx="2.8" ry="4" transform="rotate(-8 12.4 8.4)"/><ellipse cx="19.6" cy="8.4" rx="2.8" ry="4" transform="rotate(8 19.6 8.4)"/><ellipse cx="25.4" cy="14.6" rx="2.7" ry="3.7" transform="rotate(24 25.4 14.6)"/><path d="M16 14.6c4 0 8.4 5 8.4 8.6 0 2.8-2.2 4-4.4 3.6-1.6-.3-2.6-.8-4-.8s-2.400.500-4 .8c-2.200.400-4.400-.800-4.400-3.600 0-3.600 4.400-8.600 8.400-8.600Z"/></g>'),
  sword: g('<path fill="currentColor" d="M27.500 3.500 26 10.600 14.200 22.400l-4.600-4.600L21.400 6Z"/><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="m6.800 16 9.200 9.200M10.600 21.400 5 27"/>'),
  star: g('<path fill="currentColor" d="m16 3.600 3.700 8 8.700 1-6.400 6 1.700 8.600L16 22.900l-7.700 4.300L10 18.600l-6.400-6 8.700-1Z"/>'),
  cog: g('<g fill="none" stroke="currentColor"><circle cx="16" cy="16" r="11" stroke-width="3.600" stroke-dasharray="4.320 4.320"/><circle cx="16" cy="16" r="6.700" stroke-width="5"/></g>'),
};
export const TRIG = ['111', '110', '101', '100', '000', '001', '010', '011'];
/** 五行罗盘：外圈相生，内星相克，正中太极 */
export function luopan(names: readonly string[]) {
  const at = (i: number, R: number) => [100 + Math.sin((i * 6.28319) / 5) * R, 100 - Math.cos((i * 6.28319) / 5) * R].map((n) => +n.toFixed(2)); let g = '<svg class="lp" viewBox="0 0 200 200"><defs><radialGradient id="lp"><stop offset="0" stop-color="#4a3122"/><stop offset=".8" stop-color="#271812"/><stop offset="1" stop-color="#3a251a"/></radialGradient></defs><circle cx="100" cy="100" r="98" fill="url(#lp)" stroke="#d3b479" stroke-width="2.4"/><circle cx="100" cy="100" r="92.5" class="ln"/><circle cx="100" cy="100" r="80" class="ln"/><circle cx="100" cy="100" r="59" class="o"/><circle cx="100" cy="100" r="20" class="ln"/>';
  for (let i = 0; i < 60; i++) g += `<path class="ln" transform="rotate(${i * 6} 100 100)" d="M100 7.5v${i % 5 ? 2.6 : 0}"/>`;
  TRIG.forEach((t, i) => { g += `<g transform="rotate(${i * 45 + 22.5} 100 100)" class="tg">${[...t].map((b, k) => { const y = 10.5 + k * 3.1; return b === '1' ? `<path d="M93 ${y}h14"/>` : `<path d="M93 ${y}h5.6M101.4 ${y}h5.6"/>`; }).join('')}</g>`; });
  for (let i = 0; i < 5; i++) { const [x, y] = at(i, 47), [X, Y] = at(i + 2, 47); g += `<path class="k" d="M${x} ${y}L${X} ${Y}"/>`; }
  for (let i = 0; i < 5; i++) { const [m, n] = at(i + 0.5, 59); g += `<path class="ar" transform="translate(${m} ${n}) rotate(${i * 72 + 36})" d="M-4.5-4.5L5 0-4.5 4.5-2 0Z"/>`; }
  g += '<g transform="translate(100 100)"><circle r="13" fill="#efe4c8"/><path d="M0-13A13 13 0 0 1 0 13 6.5 6.5 0 0 1 0 0 6.5 6.5 0 0 0 0-13Z" fill="#1d1612"/><circle cy="-6.5" r="2" fill="#1d1612"/><circle cy="6.5" r="2" fill="#efe4c8"/></g>';
  for (let i = 0; i < 5; i++) { const [x, y] = at(i, 59); g += `<g class="n e${i}" transform="translate(${x} ${y})"><circle r="17.5"/><circle r="14.4" class="in"/><text y="7">${names[i]}</text></g>`; }
  return g + '</svg>';
}
