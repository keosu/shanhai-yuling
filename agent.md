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

四境二十四关可从头玩到通关，通关后开放「云游」。

- **场景**：十六种样貌、八种地形骨架，由元件按种子拼出，同一种样貌每次布局不同。第一境开场是手工布置的「招摇山」。
- **战斗**：即时制。飞剑与灵兽自动出手，玩家走位、放招、封灵；开「随心」则全程代劳。败过的关卡再战有「护持」。
- **飞剑与法宝**：五把飞剑、十件法宝、十只灵兽，各有成套特效；连满五行触发「五行轮转」。
- **灵兽与敌人**：十只灵兽、四只恶兽、五种小妖，共十九个造型。
- **奇遇**：宝匣、剑冢、灵泉、古碑，各有一段开启演出。
- **养成**：四十层、四重心法、灵印、品阶，自动存档，第一版存档可继承。

**已知不足**

- 没有谱好的背景音乐，只有山风、随机五声音阶拨弦与战斗鼓点，全部由代码合成，没有请人听过。
- 只在 Windows 的 Edge 上实测。Safari、Firefox 与真手机未测。
- 第一境画面最重：开发机上 1080p 原始分辨率约 46–51 帧，瓶颈在像素填充，运行时会自动降分辨率。
- 敌方身躯按种类缓存不释放，长时间游玩内存会涨到一个上限后停住。

## 目录

```
src/core/        纯逻辑，不引用 three 与 DOM
  data.ts          五行、飞剑、法宝、灵兽、敌人、招式、四境、心法的数据表
  duel.ts          即时战斗规则；pilot.ts「随心」的走位
  journey.ts       关卡与山门；progress.ts 成长、奖励、存档
  anim.ts          动画时钟；path.ts 寻路
src/world/       场景
  site.ts          由（境、样貌、种子、类别）算出场景描述，纯数据
  looks.ts         十六种样貌的配方：骨架、调色、天气、草木、标志物
  layout.ts        高度与可走区域的查询；world.ts 装载与拆除
  kit.ts species.ts buildings.ts flora.ts ground.ts air.ts mats.ts   元件与材质
  portal.ts props.ts   山门与宝匣、剑、泉、碑
src/beasts/      index.ts 的 makeBeast(id) 是唯一入口；kit.ts 基类，rig.ts / sdf.ts 建模工具，
                 pets / fly / quad / boss / mobs 各造型，roam.ts 野外踱步与随行
src/battle/      arena.ts 舞台与镜头，arts.ts 剑诀与法宝，spirits.ts 灵兽神通，foes.ts 敌招，ending.ts 封灵
src/fx/          effects.ts 发光面，particles.ts 粒子，treasures.ts 剑与法宝模型，unveil.ts 奇遇演出，audio.ts 合成音效
src/render/      view.ts 镜头、光照与后期，共享着色器，几何工具
src/ui/          battle.ts 战斗界面，folio.ts 册页、卷轴、横幅，guide.ts 引路，ornament.ts 纹样，style.css
src/main.ts      装配、输入、主循环
lab/             单看灵兽、场景、招式的开发页，不进发布包
tools/           测试、检查、字体、发布脚本
```

## 约定

- **规则与画面分离**。`core/` 不得引用 three 或 DOM，且用带 `.ts` 后缀的导入，Node 才能直接跑测试。规则产出事件 `Ev[]`，舞台逐个演出，界面只读规则状态。
- **规则与特效同一个时钟**。演出用 `anim.ts` 的 `tw` / `wait`，不要用 `setTimeout`；招式里用 `c.till(t)` 对齐伤害落点。
- **随机都带种子**。同一存档必得同一关、同一场景。
- **特效用完必须回收**。几何体与材质随特效一起释放，写完跑 `tools/soak.py`，「特效」一栏过关后应归零。
- **大招推镜走 `arena.push`**。它保证镜头站得够远、偏在侧面，主角不会挡住敌人。
- **界面单位一律 rem**，根字号随窗口缩放。
- **按钮内容会重画，事件只认按钮本身**。`button * { pointer-events: none }` 不能去掉。
- **画风**：疏朗、低饱和的矿物色；路面与战场留空；角色不要占太大画面；特效可以亮，但背景要压暗让位。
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
| `node --test tools/rules.test.mjs` | 战斗、旅程、成长、存档，20 项 | 数秒 |
| `node --test tools/site.test.mjs` | 每种样貌多个种子：路通、战场平、山门可达，19 项 | 45 秒 |
| `python tools/play.py [网址]` | 真人式试玩：真实时间、只用键鼠，从开场到第二关；可对线上地址跑 | 1 分钟 |
| `python tools/tour.py [0-3\|roam] [关数]` | 真实页面里随心打完一境，查报错与卡住 | 每境 40 秒 |
| `python tools/looks.py [a\|b] [目录]` | 十六景各拍初到与交战 | 每半 40 秒 |
| `python tools/soak.py [秒]` | 连走连战的资源增长 | 1 分钟 |
| `python tools/perf.py [景 …]` | 帧率，**须单独运行** | 每景 15 秒 |
| `node tools/balance.mjs`、`node tools/journey.sim.mjs` | 各打法胜率、整段旅程的难度曲线 | 数秒到一分钟 |

同时开的浏览器不要超过三个。页面上的 `window.__g` 是调试入口：`__g.pause(true)` 停住主循环，`await __g.sim(秒)` 按固定步长推进。

截图要亲眼看过才算数，自动检查看不出遮挡和难看。

## 字体

`public/fonts` 里是只含源码用字的子集。**新增文案后必须重做**，否则缺字会退回系统字体：

```sh
python -I tools/fonts.py --check        # 有缺字则返回非零
python -I tools/fonts.py <字体目录>      # 目录内需有 MaShanZheng.ttf 与 WenKai-Medium.ttf
```

原字体：[Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng)、[LXGW WenKai](https://github.com/lxgw/LxgwWenKai)，均为 SIL OFL 1.1。许可要求改过的字体不得沿用保留名，所以子集改名为 Yuling Brush / Yuling Kai，许可文件随字体一起发布，不要删。毛笔体没有「梼、珰、駮、鸮」，这几个字自动换用楷体。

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
