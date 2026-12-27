# 《山海御灵》设计文档 · 第三版

> 一句话：御剑带着灵兽，一境一境闯过山海；飞剑自己会打，你只管走位、祭法宝、接五行连携。

## 1. 原则

| 目标 | 做法 |
|---|---|
| 休闲不机械 | 即时战斗。飞剑与灵兽自动出手，玩家只做三件事：走位闪避、放招、挑时机封灵。开「随心」后连招也代劳 |
| 仍有策略 | 五行连携：按相生顺序放招会越连越强，凑满五行触发「五行轮转」。带哪把剑、哪两件法宝、哪三只灵兽，决定能不能连满 |
| 炫目 | 每把剑、每件法宝、每个神通都有专属特效；连携、破势、轮转另有全屏演出 |
| 有所期待 | 每过一关从两三扇山门里挑一扇，门上写着里面是什么；场景由元件随机拼出，每次不同 |

## 2. 流程

四境，每境六关：开场 → 四关任选山门 → 恶兽。

| 境 | 场景样貌 | 层数 | 可收灵兽 | 恶兽 |
|---|---|---|---|---|
| 一 招摇山（炼气） | 桃溪、翠竹、枫林、月荷 | 1–10 | 当康、文鳐、毕方 | 饕餮（土） |
| 二 玉山（筑基） | 雪岭、红梅、玄冰、金顶 | 11–20 | 駮、狡、九尾狐 | 穷奇（金） |
| 三 归墟（金丹） | 珊瑚、浮岛、沉舟、鲸落 | 21–30 | 夫诸、乘黄、天狗 | 梼杌（木） |
| 四 混沌（元婴） | 水墨、残阙、朱火、太虚 | 31–40 | 鹿蜀、九尾狐、天狗（守宝者为前三凶残影） | 混沌（五行轮换） |

关的种类（写在山门上）：**灵兽**（有可收服的灵兽）、**法宝**（守宝妖灵，胜后宝匣二选一）、**剑冢**（得飞剑）、**灵泉**（气血上限）、**古碑**（悟道，修为）、**精怪**（多波小妖，修为多）。每关都有一场战斗和一处所得（奇遇）：开匣时宝物盘旋而出，拔剑时万剑破土，饮泉时双龙绕身，观碑时碑文离石入心，约两秒，择定之物飞入怀中。

通关后开放「云游」：任意样貌、任意组合的随机秘境，层数随你。

## 3. 战斗

### 3.1 操作

| 操作 | 键 | 说明 |
|---|---|---|
| 走位 | 点地 / WASD | 边走边打，飞剑自动索敌；点敌人可换目标 |
| 闪身 | 空格 | 无敌 0.35 秒，冷却 1.6 秒；临险一闪为「看破」，时间一缓并得一点灵力 |
| 剑诀 | 1 | 所佩飞剑的大招 |
| 法宝 | 2、3 | 所带两件 |
| 神通 | Q、E、R | 三只灵兽各一 |
| 封灵 | F | 破势且气血不足四成 |

### 3.2 规则

- **灵力** 上限 6，约 2.4 秒回一点，飞剑每六击回一点。招式耗 1–3 点。
- **气**：每次放招留下该属性的气，存 7 秒。
- **相生**：下一招若被场上之气所生，伤害 ×1.5，连携数 +1（木→火→土→金→水→木）。断开则归一。
- **五行轮转**：连携满 5，五色齐出，全场重创并回满灵力。
- **相克**：伤害 ×1.5 并削护甲；不克的招式也削一点点。飞剑同理，量小。
- **破势**：护甲削尽，敌人瘫倒 5 秒、受伤 ×1.5，正在蓄的招式中断。
- **封灵**：只对灵兽有效，必成。
- **敌招** 都先在地上画出朱砂痕，再落下；站在外面就没事。
- 灵兽气血耗尽会化光退场，12 秒后带半数气血回来。只有主角倒下才算败；败了从本关重来，不丢东西。
- **护持**：同一关每败一回，再战时气血厚两成四、敌势弱一成，至多叠三层，过关即清。

### 3.3 敌招形状

`circle` 点名砸地、`line` 直线冲撞、`cone` 扇形横扫、`nova` 以自身为心的环震、`bolts` 飞弹、`rain` 落雨点、`beam` 扫射、`pull` 吸扯。形状 × 属性得到不同的样子，恶兽另有专属招。

## 4. 养成

- **层数** 每层气血攻击 +10%，全队共享。
- **飞剑** 五把，各属一行，换剑即换本命攻击的样子与剑诀。
- **法宝** 十件，每行两件，带两件。
- **心法** 三、九、十八、二十七层各三选一，可随时改换。
- **灵印** 重复封灵所得，改易该灵兽神通。

数据见 `src/core/data.ts`。

## 5. 美术

延续前两版确认过的方向：疏朗、低饱和矿物色、中式元素、Q 版修仙人物、古典器物界面。新增：

- 灵兽精修：体块起伏、分层鬃毛、纹样、玉饰与祥云等小件。
- 四境各有主色：青绿、雪金、夜海幽蓝、水墨点朱。
- 特效不怕亮，但背景要压暗让位；大招有起势、爆发、余韵三段。

## 6. 工程约定（分工接口）

- `src/core/`：纯逻辑，不得引用 three。`data.ts` 数据表，`duel.ts` 即时战斗规则，`journey.ts` 关卡与奖励，`progress.ts` 存档。
- `src/world/`：`site.ts` 由（境、样貌、种子、类别）生成场景描述 `Site`（纯数据）；`layout.ts` 的 `terrainH / groundH / walkable / pathDist / blockers` 读取当前场景，调用方不变；`world.ts` 导出 `buildWorld(scene, view)`，提供 `load(site)`、`tick()`、`gates`、`prop()`。
- `src/beasts/index.ts`：`makeBeast(id, scene): Beast`，全部灵兽、恶兽、小妖统一从这里造。
- `lab/`：单独看场景、灵兽、特效的开发页，不进发布包。

### 接口契约

```ts
// world/site.ts —— 纯数据，不引用 three
interface Spot { x: number; z: number; r: number }
interface Gate { x: number; z: number; yaw: number }          // yaw：门面朝来人的方向
interface Site {
  seed: number; realm: number; look: string; kind: Kind;
  name: string;                                                // 如「听泉坞」，由字库按种子拼出
  start: Spot & { yaw: number };                               // 主角出现处
  field: Spot;                                                 // 战场，平坦开阔，r ≥ 9（恶兽关 ≥ 10.5）
  find: Spot;                                                  // 所得之处：宝匣、剑、泉、碑立在这里
  gates: Gate[];                                               // 固定三个位置
  path: [number, number][];                                    // 起点 → 战场 → 所得 → 山门，不必绕路
}
function makeSite(o: { seed: number; realm: number; look: string; kind: Kind }): Site;

// world/world.ts
interface GateView extends Gate { on: boolean; touch: THREE.Object3D; open(sign: string, label: string, el: number): void; close(): void }
interface Prop { x: number; z: number; root: THREE.Object3D; touch: THREE.Object3D; use(): Promise<void>; remove(): void }
interface World {
  site: Site; gates: GateView[];
  load(site: Site): Promise<void>;                             // 拆旧建新，设好光色昼夜；中途让出主线程
  tick(dt: number, t: number, speed: number, pos: THREE.Vector3): void;
  prop(kind: 'chest' | 'sword' | 'spring' | 'stele', at: { x: number; z: number }, el?: number): Prop;
}
function buildWorld(scene: THREE.Scene, view: View): World;

// beasts/index.ts
function makeBeast(id: string, scene: THREE.Scene): Beast;     // id 见 data.ts 的 PETS 与 FOES
// Beast 另有：mouth（世界坐标，吐息与飞弹的出处）、shot（头像机位 [x, y, z, 注视高度]）
```
