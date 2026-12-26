# 山海御灵 · 开发说明

给接手这个项目的人或 AI 代理看。玩法与数值的来由见 `DESIGN.md`，这里只讲怎么跑、怎么改、怎么查、怎么发布。

- 在线试玩：<https://keosu.github.io/shanhai-yuling/>
- 技术：Three.js + TypeScript + Vite，纯前端，无后端。

## 跑起来

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # 类型检查 + 打包到 dist/
```

## 现状

**已完成（第一境「招摇山」可从头玩到尾）**

- 探索：点地寻路、WASD、拖动转视角、滚轮或双指缩放、昼夜切换；首席灵兽随行；草、水、灯笼对走动有反应。
- 战斗：五行生克、破势、意图预告、护灵、封灵；四种敌人（当康、毕方、文鳐、饕餮），四只可用灵兽。
- 养成：十层修为、三重心法、四枚灵印、四选三组队、自动存档、重置。
- 界面：立轴、册页、匾额、罗盘等古典样式，适配桌面、4:3 与手机横屏；竖屏提示横持。
- 声音：全部由代码合成。

**未完成**

- 第二至四境（玉山、归墟、混沌）及其灵兽与恶兽：駮、狡、九尾狐、夫诸、乘黄、天狗，穷奇、梼杌、混沌。
- 没有谱好的背景音乐：探索时只有山风与随机五声音阶拨弦，战斗时加一段循环鼓点；音效只做过「有声、不爆音」的自动检查。
- 只在 Windows 的 Edge 上实测过。Safari、Firefox 与真手机未测。

## 目录

```
src/core/        battle.ts 规则，progress.ts 成长与存档，anim.ts 动画时钟，path.ts 寻路
src/world/       layout.ts 地图与可走区域，其余为地形、植被、建筑、天空、踩草涟漪
src/render/      view.ts 镜头与后期，共享着色器，几何工具
src/characters/  主角
src/beasts/      kit.ts 骨架步态，wild.ts / wenyao.ts 各灵兽，roam.ts 野外游荡与随行
src/battle/      stage.ts 站位与镜头，moves.ts 每一招的编排
src/fx/          effects.ts 发光面，particles.ts 粒子，audio.ts 合成音效
src/ui/          ornament.ts 纹样，folio.ts 册页图鉴结算，battle.ts 战斗界面，style.css
src/main.ts      装配、输入、主循环
tools/           测试、截图、性能、字体、发布脚本
```

## 约定

- **规则与画面分离**。`core/battle.ts`、`core/progress.ts` 不得引用 three 或 DOM。规则产出事件 `Ev[]`，舞台逐个演出，界面只读规则状态。
- **战斗没有随机数**。敌人按固定脚本出招，并提前亮出意图；加内容时别破坏这一点。
- **演出用游戏时间**。用 `anim.ts` 的 `tw` / `wait`，不要用 `setTimeout`，否则测试推进不了，倍速也会失效。
- **特效用完必须回收**。几何体与材质随特效一起释放，新招式写完跑一遍 `tools/soak.py`，几何体数量应当不涨。
- **界面单位一律 rem**。根字号随窗口缩放（`style.css` 顶部），整套界面等比变化。
- **按钮内容会重画，事件只认按钮本身**。`button * { pointer-events: none }` 不能去掉：否则按下瞬间内容被替换，浏览器会丢掉这次点击。
- **中文用全角标点**，数字与按键前后随文。
- **画风**：疏朗、低饱和的矿物色；路面与战场留空；角色不要占太大画面；新招式要有成套特效与声音。
- 注释与文案用中文，变量名用英文。

## 加一只灵兽

1. `core/battle.ts`：在 `UNITS` 加我方数据，在 `FOES` 加敌方数据与脚本，在 `MODS` 加两种灵印改法。
2. `src/beasts/`：照 `wild.ts` 写造型类，继承 `Beast`。
3. `src/battle/moves.ts`：加本命技、神通，以及作为敌人时的 攻/扫/蓄/击。
4. `src/main.ts`：加入 `mine`、`beasts`、`wild`、`LORE` 与头像机位；`progress.ts` 的 `load` 白名单和 `goal` 也要补。
5. 重跑字体子集（见下）、`balance.mjs` 和全部测试。

## 检查

先开着 `npm run dev`。Python 脚本需要 `playwright`，默认驱动本机 Edge。

| 命令 | 查什么 | 约需 |
|---|---|---|
| `node --test tools/battle.test.mjs tools/progress.test.mjs` | 规则与成长，26 项 | 1 秒内 |
| `node tools/balance.mjs` | 各打法的胜率与回合数 | 11 秒 |
| `python tools/fight.py <dangkang\|bifang\|wenyao\|taotie\|lose>` | 真实点击打完整场；界面与规则一致，每次点击都生效，特效回收 | 1 分钟内 |
| `python tools/grow.py [截图目录] [网址]` | 收服、换阵、重载、升层、心法、灵印、昼夜、重置、坏档 | 1–2 分钟 |
| `python tools/play.py` | 行走、寻路、步态、踩草、昼夜 | 1 分钟内 |
| `python tools/soak.py [秒]` | 连战内存 | 50 秒 |
| `python tools/perf.py`、`perf_battle.py [敌人]` | 帧率，**须单独运行** | 各 30 秒 |
| `python tools/audio.py` | 每个音效有声且不削波 | 15 秒 |
| `python tools/ui.py <目录> <宽x高> <画面…>` | 界面截图 | 每张数秒 |
| `python tools/vfx.py <目录> <招式…>` | 把一招拍成连续画面 | 每招数秒 |

同时开的浏览器不要超过三个。页面上的 `window.__g` 是调试入口：`__g.pause(true)` 停住主循环，`await __g.sim(秒)` 按固定步长推进。

截图要亲眼看过才算数，自动检查看不出遮挡和难看。

## 字体

`public/fonts` 里是只含源码用字的子集。**新增文案后必须重做**，否则缺字会退回系统字体：

```sh
python tools/fonts.py --check        # 有缺字则返回非零
python tools/fonts.py <字体目录>      # 目录内需有 MaShanZheng.ttf 与 WenKai-Medium.ttf
```

原字体：[Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng)、[LXGW WenKai](https://github.com/lxgw/LxgwWenKai)，均为 SIL OFL 1.1。许可要求改过的字体不得沿用保留名，所以子集改名为 Yuling Brush / Yuling Kai，许可文件随字体一起发布，不要删。

## 发布

源码在 `main` 分支，打包结果在 `gh-pages` 分支，GitHub Pages 读后者的根目录。

```sh
sh tools/deploy.sh
```

脚本会打包并把 `dist` 作为一次新提交推到 `gh-pages`，不改动工作区，一两分钟后线上生效。`vite.config.ts` 的 `base: './'` 让资源走相对路径，换仓库名或换静态托管都不用改。

## 第三方素材

| 素材 | 用途 | 许可 |
|---|---|---|
| KayKit Adventurers（Mage.glb） | 主角骨骼、四肢网格、动作 | CC0 |
| Ma Shan Zheng、LXGW WenKai Medium | 标题与正文字体（子集，已更名） | SIL OFL 1.1 |

其余模型、贴图、纹样、声音均由代码生成。画面观感借鉴 ToonScapes: Spring Isles，没有使用其任何文件。
