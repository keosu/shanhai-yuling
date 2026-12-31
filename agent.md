# 山海御灵 · 开发说明

给接手这个项目的人或 AI 代理看。玩法与数值的来由见 `DESIGN.md`，这里只讲怎么跑、怎么改、怎么查、怎么发布。

- 在线试玩：<https://usoek.github.io/shanhai-yuling/>
- 技术：Three.js + TypeScript + Vite，纯前端，无后端。

## 跑起来

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # 类型检查 + 打包到 dist/
```

## 现状

四境十六域可从头玩到通关，通关后开放「无尽模式」。

- **门面**：开场是题名与几块木牌（开始游戏／继续游戏、玩法说明、设置、安装到桌面），第一次玩有三句开场白和五页图解玩法，都能跳过。
- **大地图**：一域一整张可自由行走的地图，内有三四处营地、六处宝藏、一座传送门。右上圆镜是小地图，按 M 打开大地图；走过的地方云雾才散。路远时自动踏剑而行。
- **去处**：打赢两处营地传送门就开，每章最后一张图要先打败恶兽。去过的地图可以随时重游，营地尽清后重访会有新的敌人。
- **战斗**：即时制。飞剑与灵兽自动出手，玩家走位、放招、收服；开「自动战斗」则全程代劳。战斗速度有慢、适中、快三档。败过的营地再战有「护持」。
- **飞剑与法宝**：五把飞剑、十件法宝、十只灵兽，各有成套特效；连满五行触发「五行轮转」。
- **灵兽与敌人**：十只灵兽、四只恶兽、五种小妖，共十九个造型。
- **所得**：宝匣、剑冢、灵泉、古碑各有开启演出；宝藏里另有灵芝与三十二页《山海经》残页。
- **养成**：40 级、四档天赋、技能强化、装备升星，自动存档，第一、二版存档可继承。
- **离线与安装**：可装到桌面，断网能玩；点「开始游戏」即请求全屏并锁横屏。

**已知不足**

- 没有谱好的背景音乐，只有山风、随机五声音阶拨弦与战斗鼓点，全部由代码合成，没有请人听过。
- 只在 Windows 的 Edge 上实测。Safari、Firefox 与真手机未测，装到手机桌面、手机全屏也未在真机试过。
- iPhone 的 Safari 不许网页自行全屏，要「添加到主屏幕」后打开才是全屏。
- 桃溪画面最重：开发机上 1080p 原始分辨率约 50–57 帧，瓶颈在像素填充。卡顿时会自动降一档清晰度，降了不见快就退回去。
- 敌方身躯按种类缓存不释放，长时间游玩内存会涨到一个上限后停住。

## 目录

```
src/core/        纯逻辑，不引用 three 与 DOM
  data.ts          五行、飞剑、法宝、灵兽、敌人、招式、四境、心法的数据表
  duel.ts          即时战斗规则；pilot.ts「随心」的走位
  journey.ts       十六域、营地、幽处、山门；progress.ts 成长、奖励、存档
  fog.ts           云雾；anim.ts 动画时钟（pace 为快慢）；path.ts 寻路
src/world/       场景
  site.ts          由（境、样貌、种子、营地数）算出整张地图的描述，纯数据；relief.ts 高低，grow.ts 草木与障碍，home.ts 招摇山
  chart.ts         舆图
  looks.ts         十六种样貌的配方：骨架、调色、天气、草木、标志物
  layout.ts        高度与可走区域的查询；world.ts 装载与拆除
  kit.ts species.ts buildings.ts flora.ts ground.ts air.ts mats.ts   元件与材质
  portal.ts props.ts   山门与宝匣、剑、泉、碑
src/beasts/      index.ts 的 makeBeast(id) 是唯一入口；kit.ts 基类，rig.ts / sdf.ts 建模工具，
                 pets / fly / quad / boss / mobs 各造型，roam.ts 野外踱步与随行
src/battle/      arena.ts 舞台与镜头，arts.ts 剑诀与法宝，spirits.ts 灵兽神通，foes.ts 敌招，ending.ts 封灵
src/fx/          effects.ts 发光面，particles.ts 粒子，treasures.ts 剑与法宝模型，unveil.ts 奇遇演出，finds.ts 灵芝与残简，audio.ts 合成音效
src/render/      view.ts 镜头、光照与后期，共享着色器，几何工具
src/ui/          title.ts 门面与开篇，primer.ts 玩法图解，atlas.ts 小地图与云雾，screen.ts 全屏与安装，
                 battle.ts 战斗界面，folio.ts 册页、卷轴、横幅，guide.ts 引路，ornament.ts 纹样，style.css，realm.css
src/main.ts      装配、输入、主循环
pwa/sw.js        离线缓存的模板，打包时由 vite.config.ts 填入文件清单与版本
public/          字体、图标、安装清单
lab/             单看灵兽、场景、招式的开发页，不进发布包
tools/           测试、检查、字体、发布脚本
```

## 约定

- **规则与画面分离**。`core/` 不得引用 three 或 DOM，且用带 `.ts` 后缀的导入，Node 才能直接跑测试。规则产出事件 `Ev[]`，舞台逐个演出，界面只读规则状态。
- **规则与特效同一个时钟**。演出用 `anim.ts` 的 `tw` / `wait`，不要用 `setTimeout`；招式里用 `c.till(t)` 对齐伤害落点。
- **走得通才算路**。改了地形、桥或寻路，务必跑场景测试；它会按主角的步法真走，光看寻路结果发现不了桥沿、石边的卡脚处。
- **界面用大白话**。给玩家看的字要一眼就懂：设置、关闭、地图、天赋、图鉴、传送门、宝藏、自动战斗、闪避、收服、生命、经验、几级、破防、冷却、连招、完美闪避、大招、无尽模式。数字用 1、2、3。只有灵兽、法宝、招式、地名这些专名，以及《山海经》引文保留古意。代码注释和 DESIGN.md 里的旧称对照见 DESIGN.md「用词」。
- **册页压在菜单上面**。`#menu` 层级 7，`.veil` 层级 8；册页打开时 body 带 `reading`，菜单让开。改了界面就跑 `tools/menu.py`，从开始菜单点一遍，不要只在游戏里看。
- **随机都带种子**。同一存档必得同一域、同样的营地与幽处。
- **手机画面不许闪**。触屏设备按 2 倍像素起步，最低 1.25 倍，4 倍抗锯齿；电脑为 1.5 倍、0.85 倍、2 倍（都在 `view.ts` 与 `shared.ts` 开头）。手机省电时会把帧率锁在 30，这时降清晰度没有用，所以降一档不见快就要退回，不能一路降到底。镂空的叶子、花和挡镜头时的淡出都走 `alphaToCoverage`，不要用网点式的 `discard`，一动就闪。改了这些就跑 `tools/flicker.py`。
- **特效用完必须回收**。几何体与材质随特效一起释放，写完跑 `tools/soak.py`，「特效」一栏过关后应归零。
- **大招推镜走 `arena.push`**。它保证镜头站得够远、偏在侧面，主角不会挡住敌人。
- **界面单位一律 rem**，根字号随窗口缩放。
- **按钮内容会重画，事件只认按钮本身**。`button * { pointer-events: none }` 不能去掉。
- **画风**：疏朗、低饱和的矿物色；路面与战场留空；角色不要占太大画面；特效可以亮，但背景要压暗让位。
- **离线缓存不必手工改版本**。打包时按内容算出版本号；页面走网络优先、三秒不应便用缓存，其余文件带哈希，缓存优先。开发服务器不注册离线缓存。
- **离开页面会自动存档**。脚本若要换存档，先转到同源的静态页再写 `localStorage`，否则会被盖掉。
- 注释与文案用中文、全角标点，变量名用英文。

## 加内容

**一种样貌**：在 `data.ts` 的 `REALMS` 登记名号，在 `looks.ts` 写配方，然后跑 `node --test tools/site.test.mjs`，用 `lab/world.html` 看几个种子。

**一只灵兽**：`data.ts` 的 `PETS` 与 `FOES` 各加一条；在 `src/beasts/` 写造型并登记到 `index.ts`；在 `spirits.ts` 写神通。用 `/lab/beast.html?id=<编号>&live=1` 看。

**一把剑或一件法宝**：`data.ts` 加数据，`treasures.ts` 加模型，`arts.ts` 加招式。用 `/lab/fight.html?sword=<编号>&baos=<编号>,<编号>&foe=<编号>` 看。

加完都要重做字体子集（见下）。

## 检查

先开着 `npm run dev`。Python 脚本需要 `playwright`，默认驱动本机 Edge。

| 命令 | 查什么 | 约需 |
|---|---|---|
| `node --test tools/rules.test.mjs` | 战斗、旅程、云雾、成长、存档，23 项 | 数秒 |
| `node --test tools/site.test.mjs` | 每种样貌多个种子：路通、场平、有环、幽处藏得住，并照路真走一遍，20 项；`SEEDS=8` 可多查 | 13 秒 |
| `python tools/play.py [网址]` | 真人式试玩：真实时间、只用键鼠，从门面到第二处营地；可对线上地址跑 | 1 分半 |
| `python tools/menu.py [网址] [电脑\|手机]` | 从开始菜单和游戏里逐个点开每个按钮，确认菜单让开、册页在最上层，点外面、✕、Esc 都关得掉 | 40 秒，两种尺寸可同时跑 |
| `python tools/flicker.py [网址] [地图,地图]` | 按手机横屏打开，镜头缓慢平移，数忽明忽暗的像素；改了材质、抗锯齿、清晰度就跑 | 半分钟 |
| `python tools/tour.py [起始域 0-15\|roam] [域数] [rush\|all]` | 真实页面里随心打过去，`all` 会探尽幽处，查报错、断路与卡住 | 每四域 1 分钟 |
| `python tools/looks.py [a\|b\|c] [目录]` | 十六域各拍初到、舆图、交战 | 每份 40 秒 |
| `python tools/soak.py [秒]` | 连走连战的资源增长 | 1 分钟 |
| `python tools/perf.py [域 …]` | 帧率，**须单独运行** | 每域 12 秒 |
| `python tools/offline.py [网址]` | 安装清单、图标、离线缓存、断网重开、全屏请求。**对打好的包跑**：`npm run build` 后 `npx vite preview --port 4173`，或直接给线上地址 | 20 秒 |
| `node tools/balance.mjs`、`node tools/journey.sim.mjs` | 各打法胜率、整段旅程的难度曲线 | 数秒到一分钟 |

同时开的浏览器不要超过三个。脚本的服务器地址可用环境变量 `URL` 改。页面上的 `window.__g` 是调试入口：`__g.start()` 跳过门面，`__g.pause(true)` 停住主循环，`await __g.sim(秒)` 按固定步长推进。

截图要亲眼看过才算数，自动检查看不出遮挡和难看。

## 字体

`public/fonts` 里是只含源码用字的子集。**新增文案后必须重做**，否则缺字会退回系统字体：

```sh
python -I tools/fonts.py --check        # 有缺字则返回非零
python -I tools/fonts.py <字体目录>      # 目录内需有 MaShanZheng.ttf 与 WenKai-Medium.ttf
```

原字体：[Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng)、[LXGW WenKai](https://github.com/lxgw/LxgwWenKai)，均为 SIL OFL 1.1。许可要求改过的字体不得沿用保留名，所以子集改名为 Yuling Brush / Yuling Kai，许可文件随字体一起发布，不要删。毛笔体缺「梼、榖、珰、瞭、駮」，这几个字自动换用楷体。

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
