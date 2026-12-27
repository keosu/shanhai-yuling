/** 全部内容的数据表。纯数据，不引用画面。 */
export type El = 0 | 1 | 2 | 3 | 4;
export const EL = ['木', '火', '土', '金', '水'] as const;
/** a 生 b;a 克 b */
export const sheng = (a: number, b: number) => (a + 1) % 5 === b;
export const ke = (a: number, b: number) => (a + 2) % 5 === b;

export interface Fx { heal?: number; shield?: number; burn?: number; slow?: number; stun?: number; bind?: number; pull?: number; sp?: number; hide?: number; ward?: number }
/** hits：出手后各次命中的时刻与倍率;r 为波及半径，0 表示只打目标 */
export interface Skill { id: string; name: string; el: El; cost: number; cd: number; cast: number; hits: { t: number; m: number }[]; r: number; armor: number; desc: string; fx?: Fx }
const S = (id: string, name: string, el: El, cost: number, cd: number, cast: number, hits: [number, number][], r: number, desc: string, fx?: Fx, armor = cost): Skill => ({ id, name, el, cost, cd, cast, hits: hits.map(([t, m]) => ({ t, m })), r, armor, desc, fx });
const many = (n: number, t0: number, dt: number, m: number): [number, number][] => Array.from({ length: n }, (_, i) => [+(t0 + i * dt).toFixed(3), m]);

// ---------- 飞剑 ----------
export interface Sword { id: string; name: string; el: El; text: string; art: Skill }
export const SWORDS: Record<string, Sword> = {
  qingshuang: { id: 'qingshuang', name: '青霜', el: 3, text: '紫电青霜，王将军之武库。出鞘如秋水一泓。', art: S('qingshuang', '万剑归宗', 3, 3, 9, 0.9, [...many(10, 0.9, 0.09, 0.45), [1.95, 2.2]], 4.2, '千把飞剑从天而降') },
  chixiao: { id: 'chixiao', name: '赤霄', el: 1, text: '高祖斩白蛇之剑，刃上常如霜雪，出则有赤气。', art: S('chixiao', '赤龙焚天', 1, 3, 9, 0.8, [[1.0, 2.6], ...many(5, 1.3, 0.22, 0.6)], 4.4, '火龙扑下，并烧伤敌人', { burn: 4 }) },
  canglang: { id: 'canglang', name: '沧浪', el: 4, text: '沧浪之水清兮，可以濯我缨。剑身常带潮声。', art: S('canglang', '沧海倒悬', 4, 3, 9, 0.8, [[0.95, 2.4], [1.25, 1.4], [1.55, 1.6]], 6, '巨浪推过全场，敌人减速', { slow: 4 }) },
  taomu: { id: 'taomu', name: '桃木', el: 0, text: '度朔山大桃之枝所削，百鬼畏之。', art: S('taomu', '桃夭', 0, 3, 9, 0.8, many(12, 0.7, 0.13, 0.42), 5, '漫天花瓣连续伤敌，并回复生命', { heal: 0.12 }) },
  juque: { id: 'juque', name: '巨阙', el: 2, text: '欧冶子所铸，穿铜釜，绝铁镭，刃上缺如黍米。', art: S('juque', '开山', 2, 3, 9, 1.0, [[1.25, 5.4]], 5, '巨剑劈下，伤害很高，还会眩晕', { stun: 1.6 }, 4) },
};

// ---------- 法宝 ----------
export interface Bao { id: string; name: string; text: string; skill: Skill }
const B = (s: Skill, text: string): Bao => ({ id: s.id, name: s.name, text, skill: s });
export const BAO: Record<string, Bao> = {
  kunxian: B(S('kunxian', '捆仙索', 0, 1, 8, 0.4, [[0.6, 1.6]], 0, '捆住一个敌人 3 秒', { bind: 3 }, 2), '念动则出，千丈之内无处可逃。'),
  bajiao: B(S('bajiao', '芭蕉扇', 0, 2, 9, 0.5, many(8, 0.6, 0.24, 0.5), 3.6, '大风连续伤敌，把敌人吹到一起', { pull: 5 }), '昆仑山后，混沌初开以来所生灵宝。'),
  hulu: B(S('hulu', '紫金葫芦', 1, 2, 8, 0.5, many(8, 0.5, 0.15, 0.45), 2.4, '喷出大火，烧伤敌人', { burn: 4 }), '仙藤所结，口朝天则收，口朝地则焚。'),
  shenhuo: B(S('shenhuo', '九龙神火罩', 1, 3, 12, 0.7, [...many(9, 1.0, 0.16, 0.42), [2.6, 1.8]], 3.4, '九条火龙围攻，烧伤敌人', { burn: 3 }), '罩中九龙吐焰，顽铁亦成汁。'),
  fantian: B(S('fantian', '番天印', 2, 2, 9, 0.5, [[0.95, 3.6]], 3.2, '大印当头砸下，眩晕敌人', { stun: 1.2 }, 3), '广成子以不周山炼成，专打人顶门。'),
  shanhe: B(S('shanhe', '山河社稷图', 2, 2, 12, 0.6, many(6, 0.8, 0.4, 0.4), 5, '持续伤敌并减速，自己获得护盾', { shield: 0.3, slow: 3 }), '思山即山，思水即水，入图者不知其为图。'),
  linglong: B(S('linglong', '玲珑宝塔', 3, 2, 9, 0.6, [[0.9, 1.4], ...many(5, 1.2, 0.25, 0.5)], 2.6, '宝塔压顶，眩晕敌人，多打护甲', { stun: 1 }, 3), '七层玲珑，层层有佛，艳艳光明。'),
  kunlun: B(S('kunlun', '昆仑镜', 3, 2, 12, 0.5, [[0.7, 2.2], [1.0, 1.0]], 6, '镜光照全场，敌人减速，并替你挡一次伤害', { slow: 5, ward: 1 }), '西王母所藏，可窥往来古今。'),
  dinghai: B(S('dinghai', '定海珠', 4, 2, 8, 0.4, many(12, 0.5, 0.1, 0.36), 1.6, '连射十二颗宝珠，自己获得护盾', { shield: 0.15 }), '赵公明所用，五色毫光，观之不见其形。'),
  jingping: B(S('jingping', '玉净瓶', 4, 1, 12, 0.5, [[0.9, 1.2]], 4.5, '洒下甘露，回复生命', { heal: 0.16 }), '杨柳枝头一滴，能活灵根。'),
};

// ---------- 灵兽 ----------
export interface Mark { name: string; desc: string; set: { m?: number; cd?: number; cost?: number; r?: number; armor?: number; fx?: Fx } }
/** atk：本命攻击的样子。扑击、冲撞、吐弹 */
export interface Pet { id: string; name: string; el: El; atk: 'pounce' | 'ram' | 'bolt'; text: string; cite: string; skill: Skill; marks: [Mark, Mark] }
const P = (id: string, name: string, el: El, atk: Pet['atk'], text: string, cite: string, skill: Skill, a: [string, string, Mark['set']], b: [string, string, Mark['set']]): Pet => ({ id, name, el, atk, text, cite, skill, marks: [{ name: a[0], desc: a[1], set: a[2] }, { name: b[0], desc: b[1], set: b[2] }] });
export const PETS: Record<string, Pet> = {
  lushu: P('lushu', '鹿蜀', 0, 'pounce', '其状如马而白首，其文如虎而赤尾，其音如谣，佩之宜子孙。', '南山经', S('lushu', '如谣', 0, 2, 8, 0.5, [[0.8, 2.6]], 2.4, '藤蔓破土伤敌，并回复生命', { heal: 0.08 }), ['春霖', '回复加倍', { fx: { heal: 0.16 } }], ['惊蛰', '多打掉 2 层护甲', { armor: 4 }]),
  wenyao: P('wenyao', '文鳐', 4, 'bolt', '状如鲤鱼，鱼身而鸟翼，苍文而白首赤喙。常行西海，游于东海，以夜飞。', '西山经', S('wenyao', '夜飞', 4, 2, 8, 0.5, [[1.0, 3.0]], 2.6, '飞上天，化成流星砸下来', { hide: 2 }), ['沉星', '伤害 +30%', { m: 1.3 }], ['归潮', '冷却减半', { cd: 4 }]),
  bifang: P('bifang', '毕方', 1, 'bolt', '其状如鹤，一足，赤文青质而白喙，名曰毕方，其鸣自叫也，见则其邑有讹火。', '西山经', S('bifang', '讹火', 1, 2, 8, 0.5, [[0.9, 2.4]], 2.8, '化成火凤穿过敌人，造成烧伤', { burn: 4 }), ['燎原', '烧伤加倍', { fx: { burn: 8 } }], ['焚势', '范围更大，伤害 +20%', { m: 1.2, r: 4.4 }]),
  dangkang: P('dangkang', '当康', 2, 'ram', '其状如豚而有牙，其名曰当康，其鸣自叫，见则天下大穰。', '东山经', S('dangkang', '大穰', 2, 1, 10, 0.5, [[0.8, 1.2]], 3, '撞击敌人，回复 2 点灵力', { sp: 2 }), ['满仓', '多回 1 点灵力', { fx: { sp: 3 } }], ['分穗', '同时回复 10% 生命', { fx: { sp: 2, heal: 0.1 } }]),
  bo: P('bo', '駮', 3, 'ram', '其状如马而白身黑尾，一角，虎牙爪，音如鼓音，其名曰駮，是食虎豹，可以御兵。', '西山经', S('bo', '御兵', 3, 2, 8, 0.5, [[0.7, 1.4], [0.85, 0.8], [1.0, 1.2]], 2.4, '连撞三下，眩晕敌人', { stun: 1 }), ['破阵', '多打掉 2 层护甲', { armor: 4 }], ['鼓音', '眩晕时间加倍', { fx: { stun: 2 } }]),
  jiao: P('jiao', '狡', 3, 'pounce', '其状如犬而豹文，其角如牛，其名曰狡，其音如吠犬，见则其国大穰。', '西山经', S('jiao', '啸月', 3, 1, 7, 0.4, [[0.6, 1.0], [0.75, 1.0]], 3.4, '甩出两道月牙刃，冷却很快'), ['连月', '冷却减半', { cd: 3.5 }], ['满月', '伤害 +40%', { m: 1.4 }]),
  jiuwei: P('jiuwei', '九尾狐', 1, 'bolt', '其状如狐而九尾，其音如婴儿，能食人，食者不蛊。', '南山经', S('jiuwei', '魅火', 1, 2, 9, 0.5, many(9, 0.6, 0.11, 0.36), 1.8, '九团火追着敌人打，并减速', { slow: 3 }), ['幻尾', '伤害 +30%', { m: 1.3 }], ['惑心', '改为定身 2 秒', { fx: { bind: 2 } }]),
  fuzhu: P('fuzhu', '夫诸', 4, 'pounce', '其状如白鹿而四角，名曰夫诸，见则其邑大水。', '中山经', S('fuzhu', '大水', 4, 2, 10, 0.6, [[0.9, 1.4], [1.2, 1.4]], 6, '大水冲过全场，敌人减速', { slow: 3 }), ['润物', '同时回复 10% 生命', { fx: { slow: 3, heal: 0.1 } }], ['怒潮', '伤害 +30%', { m: 1.3 }]),
  chenghuang: P('chenghuang', '乘黄', 0, 'ram', '其状如狐，其背上有角，乘之寿二千岁。', '海外西经', S('chenghuang', '长生', 0, 2, 12, 0.6, [[0.9, 1.6]], 4, '伤敌，并给自己加护盾', { shield: 0.35 }), ['延年', '护盾更厚', { fx: { shield: 0.55 } }], ['轻身', '冷却缩短三分之一', { cd: 8 }]),
  tiangou: P('tiangou', '天狗', 2, 'pounce', '其状如狸而白首，名曰天狗，其音如榴榴，可以御凶。', '西山经', S('tiangou', '食月', 2, 2, 9, 0.6, [[1.1, 3.4]], 3, '重重一咬，多打护甲', { pull: 2 }, 3), ['御凶', '额外获得护盾', { fx: { pull: 2, shield: 0.15 } }], ['蚀日', '伤害 +30%', { m: 1.3 }]),
};

// ---------- 敌人 ----------
export type Shape = 'circle' | 'line' | 'cone' | 'nova' | 'bolts' | 'rain' | 'beam' | 'pull';
/** wind 蓄势秒数;m 倍率;r 半径或长度;w 宽(线)或张角(扇);n 数目;rest 收招;big 为重招 */
export interface Move { k: Shape; name: string; wind: number; m: number; r: number; w?: number; n?: number; rest: number; big?: boolean }
export interface Foe { id: string; name: string; el: El; hp: number; atk: number; armor: number; speed: number; size: number; boss?: boolean; mob?: boolean; script: string[]; text?: string; cite?: string }
export const MOVES: Record<string, Move> = {
  bite: { k: 'circle', name: '扑', wind: 1.03, m: 1, r: 1.7, rest: 1.56 }, slam: { k: 'circle', name: '震', wind: 1.95, m: 2, r: 3.2, rest: 2.08, big: true },
  dash: { k: 'line', name: '冲', wind: 1.26, m: 1.2, r: 9, w: 1.7, rest: 1.82 }, charge: { k: 'line', name: '撞', wind: 2.07, m: 2, r: 13, w: 2.4, rest: 2.34, big: true },
  sweep: { k: 'cone', name: '扫', wind: 1.26, m: 1.1, r: 5, w: 1.9, rest: 1.69 }, breath: { k: 'cone', name: '吐', wind: 1.72, m: 1.7, r: 8, w: 1.0, rest: 2.21, big: true },
  nova: { k: 'nova', name: '荡', wind: 1.72, m: 1.6, r: 4.8, rest: 2.08, big: true }, bolts: { k: 'bolts', name: '射', wind: 0.92, m: 0.8, r: 0.6, n: 3, rest: 1.69 }, fan: { k: 'bolts', name: '散', wind: 1.15, m: 0.8, r: 0.6, n: 7, rest: 2.08 },
  rain: { k: 'rain', name: '落', wind: 1.49, m: 1.1, r: 1.6, n: 7, rest: 2.08 }, storm: { k: 'rain', name: '倾', wind: 1.72, m: 1.3, r: 1.8, n: 12, rest: 2.6, big: true },
  beam: { k: 'beam', name: '贯', wind: 1.84, m: 1.8, r: 12, w: 1.6, rest: 2.34, big: true }, pull: { k: 'pull', name: '吞', wind: 2.76, m: 2.4, r: 3.4, rest: 2.6, big: true },
};
const F = (id: string, name: string, el: El, hp: number, atk: number, armor: number, speed: number, size: number, script: string, o: Partial<Foe> = {}): Foe => ({ id, name, el, hp, atk, armor, speed, size, script: script.split(' '), ...o });
export const FOES: Record<string, Foe> = {
  // 小妖：五行各一
  mob0: F('mob0', '木魅', 0, 160, 14.3, 1, 2.6, 0.8, 'bite bolts bite', { mob: true }), mob1: F('mob1', '烛鬼', 1, 150, 16.1, 1, 2.8, 0.8, 'bolts bite bolts', { mob: true }), mob2: F('mob2', '石敢当', 2, 240, 16.1, 2, 1.8, 1, 'bite nova', { mob: true }), mob3: F('mob3', '剑傀', 3, 200, 18, 1, 3, 0.9, 'dash bite dash', { mob: true }), mob4: F('mob4', '螺女', 4, 160, 14.3, 1, 2.4, 0.8, 'bolts rain bite', { mob: true }),
  // 灵兽
  dangkang: F('dangkang', '当康', 2, 1560, 16.9, 3, 3, 1, 'bite dash bite charge'), wenyao: F('wenyao', '文鳐', 4, 1490, 16.9, 3, 3.4, 1, 'bolts dash rain slam'), bifang: F('bifang', '毕方', 1, 1530, 16.9, 3, 3.4, 1, 'fan bite breath rain'),
  bo: F('bo', '駮', 3, 1710, 18.6, 3, 4, 1.1, 'dash sweep dash charge'), jiao: F('jiao', '狡', 3, 1630, 18.6, 3, 3.8, 1, 'bite bite sweep nova'), jiuwei: F('jiuwei', '九尾狐', 1, 1610, 18.6, 3, 3.6, 1, 'fan rain bite storm'),
  fuzhu: F('fuzhu', '夫诸', 4, 1750, 18.6, 3, 3.8, 1.1, 'dash rain nova beam'), chenghuang: F('chenghuang', '乘黄', 0, 1780, 18.6, 3, 4, 1.1, 'dash bolts sweep slam'), tiangou: F('tiangou', '天狗', 2, 1750, 19.7, 3, 4, 1, 'bite dash bite pull'),
  lushu: F('lushu', '鹿蜀', 0, 1560, 16.9, 3, 3.6, 1, 'dash bolts nova bite'),
  // 恶兽
  taotie: F('taotie', '饕餮', 2, 3800, 22.5, 5, 2.6, 1.7, 'sweep slam bolts pull dash storm', { boss: true, text: '羊身人面，其目在腋下，虎齿人爪，其音如婴儿，是食人。', cite: '北山经，郭璞注为饕餮' }),
  qiongqi: F('qiongqi', '穷奇', 3, 3850, 23, 5, 3.4, 1.7, 'dash fan dash breath storm charge', { boss: true, text: '其状如虎，有翼，食人从首始。', cite: '海内北经' }),
  taowu: F('taowu', '梼杌', 0, 4950, 25.6, 6, 3, 1.8, 'slam sweep charge rain nova beam', { boss: true, text: '状如虎而犬毛，长二尺，人面，虎足，猪口牙，搅乱荒中。', cite: '神异经' }),
  hundun: F('hundun', '混沌', 2, 5390, 27.4, 6, 2.6, 1.8, 'fan nova beam pull storm slam', { boss: true, text: '其状如黄囊，赤如丹火，六足四翼，浑敦无面目，是识歌舞。', cite: '西山经' }),
};

// ---------- 心法 ----------
export const ARTS: { lv: number; name: string; list: { id: string; name: string; desc: string }[] }[] = [
  { lv: 3, name: '初窥门径', list: [{ id: 'xu', name: '蓄灵', desc: '开打时灵力就是满的' }, { id: 'sheng', name: '生生', desc: '每次接上连招，回复少量生命' }, { id: 'hou', name: '厚土', desc: '受到的伤害 -20%' }] },
  { lv: 9, name: '登堂入室', list: [{ id: 'feng', name: '锋芒', desc: '克制伤害从 1.5 倍提高到 2 倍' }, { id: 'liu', name: '流云', desc: '闪避冷却减半' }, { id: 'gui', name: '归元', desc: '敌人破防时，回复 10% 生命' }] },
  { lv: 18, name: '炉火纯青', list: [{ id: 'jian', name: '剑心', desc: '飞剑每打 3 下，多发一道剑气' }, { id: 'tong', name: '同游', desc: '灵兽普通攻击 +50%' }, { id: 'cheng', name: '乘胜', desc: '破防多持续 2 秒' }] },
  { lv: 27, name: '天人合一', list: [{ id: 'zhou', name: '周天', desc: '连到第 4 招就触发五行轮转' }, { id: 'yu', name: '余烬', desc: '烧伤伤害加倍' }, { id: 'mie', name: '不灭', desc: '每场一次，快倒下时保住一口气' }] },
];

// ---------- 四境 ----------
export interface Realm { name: string; stage: string; looks: { id: string; name: string }[]; pets: string[]; boss: string; mobs: string[]; lv: number; text: string }
export const REALMS: Realm[] = [
  { name: '招摇山', stage: '炼气', looks: [{ id: 'peach', name: '桃溪' }, { id: 'bamboo', name: '翠竹' }, { id: 'maple', name: '枫林' }, { id: 'lotus', name: '月荷' }], pets: ['dangkang', 'wenyao', 'bifang'], boss: 'taotie', mobs: ['mob0', 'mob2', 'mob4'], lv: 1, text: '南山之首曰鹊山，其首曰招摇之山，临于西海之上，多桂，多金玉。' },
  { name: '玉山', stage: '筑基', looks: [{ id: 'snow', name: '雪岭' }, { id: 'plum', name: '红梅' }, { id: 'ice', name: '玄冰' }, { id: 'summit', name: '金顶' }], pets: ['bo', 'jiao', 'jiuwei'], boss: 'qiongqi', mobs: ['mob3', 'mob4', 'mob1'], lv: 11, text: '又西三百五十里，曰玉山，是西王母所居也。' },
  { name: '归墟', stage: '金丹', looks: [{ id: 'coral', name: '珊瑚' }, { id: 'isles', name: '浮岛' }, { id: 'wreck', name: '沉舟' }, { id: 'whale', name: '鲸落' }], pets: ['fuzhu', 'chenghuang', 'tiangou'], boss: 'taowu', mobs: ['mob4', 'mob0', 'mob3'], lv: 21, text: '渤海之东，不知几亿万里，有大壑焉，实惟无底之谷，其下无底，名曰归墟。' },
  { name: '混沌', stage: '元婴', looks: [{ id: 'ink', name: '水墨' }, { id: 'ruin', name: '残阙' }, { id: 'ember', name: '朱火' }, { id: 'void', name: '太虚' }], pets: ['lushu', 'jiuwei', 'tiangou'], boss: 'hundun', mobs: ['mob1', 'mob2', 'mob3'], lv: 31, text: '天地混沌如鸡子，万物未生，唯余一画。' },
];
/** 营地的种类，写在图上 */
export type Kind = 'pet' | 'bao' | 'sword' | 'spring' | 'stele' | 'mobs' | 'boss';
export const KINDS: Record<Kind, { name: string; sign: string; desc: string }> = {
  pet: { name: '灵兽', sign: '兽', desc: '打赢就能收服它' }, bao: { name: '法宝', sign: '宝', desc: '打赢得法宝，二选一' }, sword: { name: '飞剑', sign: '剑', desc: '打赢得一把飞剑' }, spring: { name: '灵泉', sign: '泉', desc: '打赢能提高生命上限' }, stele: { name: '石碑', sign: '碑', desc: '打赢能得大量经验' }, mobs: { name: '小妖', sign: '妖', desc: '一群小妖，打赢经验多' }, boss: { name: '恶兽', sign: '凶', desc: '强大的首领' },
};
export const grow = (lv: number) => 1 + 0.1 * (lv - 1);
const NUM = '零一二三四五六七八九十';
export const cn = (n: number): string => (n <= 10 ? NUM[n] : n < 20 ? `十${NUM[n - 10]}` : n % 10 ? `${NUM[Math.floor(n / 10)]}十${NUM[n % 10]}` : `${NUM[n / 10]}十`);

// ---------- 残简：散落各域的《山海经》文字，每域两枚 ----------
export const SLIPS: Record<string, [string, string][]> = {
  peach: [['有草焉，其状如韭而青华，其名曰祝余，食之不饥。', '南山经'], ['有木焉，其状如榖而黑理，其华四照，其名曰迷榖，佩之不迷。', '南山经']],
  bamboo: [['有兽焉，其状如马而白首，其文如虎而赤尾，其音如谣，其名曰鹿蜀，佩之宜子孙。', '南山经'], ['有兽焉，其状如狐而九尾，其音如婴儿，能食人，食者不蛊。', '南山经']],
  maple: [['有木生山上，名曰枫木。枫木，蚩尤所弃其桎梏，是为枫木。', '大荒南经'], ['有鸟焉，其状如鸡，五采而文，名曰凤皇。是鸟也，饮食自然，自歌自舞，见则天下安宁。', '南山经']],
  lotus: [['大荒之中，有山名曰日月山，天枢也。', '大荒西经'], ['有女子方浴月。帝俊妻常羲，生月十有二，此始浴之。', '大荒西经']],
  snow: [['西王母其状如人，豹尾虎齿而善啸，蓬发戴胜，是司天之厉及五残。', '西山经'], ['西海之南，流沙之滨，赤水之后，黑水之前，有大山，名曰昆仑之丘。', '大荒西经']],
  plum: [['实惟帝之平圃，神英招司之，其状马身而人面，虎文而鸟翼，徇于四海。', '西山经'], ['十巫，从此升降，百药爰在。', '大荒西经']],
  ice: [['钟山之神，名曰烛阴，视为昼，瞑为夜，吹为冬，呼为夏，不饮，不食，不息，息为风。', '海外北经'], ['其下有弱水之渊环之，其外有炎火之山，投物辄然。', '大荒西经']],
  summit: [['昆仑之丘，是实惟帝之下都，神陆吾司之。其神状虎身而九尾，人面而虎爪。', '西山经'], ['三危之山，三青鸟居之。是山也，广员百里。', '西山经']],
  coral: [['汤谷上有扶桑，十日所浴。居水中，有大木，九日居下枝，一日居上枝。', '海外东经'], ['东海之外大壑，少昊之国。', '大荒东经']],
  isles: [['蓬莱山在海中。大人之市在海中。', '海内北经'], ['女娃游于东海，溺而不返，故为精卫，常衔西山之木石，以堙于东海。', '北山经']],
  wreck: [['朝阳之谷，神曰天吴，是为水伯。其为兽也，八首人面，八足八尾，皆青黄。', '海外东经'], ['其上有兽，状如牛，苍身而无角，一足，出入水则必风雨，其光如日月，其声如雷，其名曰夔。', '大荒东经']],
  whale: [['雷泽中有雷神，龙身而人头，鼓其腹。', '海内东经'], ['陵鱼人面，手足，鱼身，在海中。', '海内北经']],
  ink: [['有神，人面蛇身而赤，直目正乘，其瞑乃晦，其视乃明，不食不寝不息，风雨是谒。是烛九阴，是谓烛龙。', '大荒北经'], ['地之所载，六合之间，四海之内，照之以日月，经之以星辰，纪之以四时，要之以太岁。', '海外南经']],
  ruin: [['西北海之外，大荒之隅，有山而不合，名曰不周。', '大荒西经'], ['刑天与帝至此争神，帝断其首，葬之常羊之山。乃以乳为目，以脐为口，操干戚以舞。', '海外西经']],
  ember: [['夸父与日逐走，入日。渴欲得饮，饮于河渭；河渭不足，北饮大泽。未至，道渴而死。弃其杖，化为邓林。', '海外北经'], ['羲和者，帝俊之妻，生十日。', '大荒南经']],
  void: [['有神十人，名曰女娲之肠，化为神，处栗广之野，横道而处。', '大荒西经'], ['神灵所生，其物异形，或夭或寿，唯圣人能通其道。', '海外南经']],
};
