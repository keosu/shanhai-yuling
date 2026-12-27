/** 十六种样貌：调色、天气、草木与摆件的配方。纯数据，不引用 three。 */
export type Bone = 'home' | 'creek' | 'terrace' | 'gorge' | 'isle' | 'float' | 'cave' | 'ring' | 'ridge';
export type Liquid = 'water' | 'ice' | 'lava' | 'ink' | 'none';
export interface Weather { n: number; shape: 'petal' | 'leaf' | 'maple' | 'flake' | 'mote' | 'bubble' | 'ink'; a: number; b: number; size: number; fall: number; wind: number; sway: number; glow?: number }
export interface Pal {
  night: number; sun: [number, number]; dir: [number, number, number]; hemi: [number, number, number]; fog: [number, number, number]; mist: number; bloom: [number, number];
  sky: { hor: number; mid: number; top: number; glow: [number, number]; disc?: [number, number]; cloud: [number, number, number]; cirrus: [number, number]; star?: number; moon?: number; aur?: number; gal?: number; shaft?: number; met?: number };
  /** 地表：低处与高处草色、路土、水边沙、水底 */
  grass: [number, number]; dirt: number; sand: number; bed: number;
  rock: [number, number]; /** 石上苔或雪：两色与偏多程度 */ cap: [number, number, number]; /** 屋顶、摆件顶面的积雪或苔 */ top: [number, number];
  water: { kind: Liquid; lo: number; hi: number; ca: number; sky: number; foam: number }; sea?: [number, number];
}
export interface Look {
  bones: Bone[]; pal: Pal; weather: Weather[]; caust?: number; /** 地裂火光 */ crack?: number; shafts?: boolean;
  /** 乔木 [种, 权重]，近处株数；灌木与地被同理 */
  trees: [string, number][]; tn: number; low: [string, number][]; ln: number; /** 水生 */ wet?: [string, number][]; wn?: number;
  blade: { n: number; h: number; a: number; b: number; flower?: number[] };
  major: string[]; minor: string[]; lamp: string; rim?: string; gate: 'paifang' | 'moon' | 'rough' | 'enso'; peak: 'karst' | 'range' | 'slab' | 'none'; peakTree?: string[];
  span: 'stone' | 'plank' | 'rope'; pave: [number, number]; names: string[]; flies?: boolean; mistN?: number;
}
const W = (shape: Weather['shape'], n: number, a: number, b: number, size: number, fall: number, wind: number, sway: number, glow = 0): Weather => ({ shape, n, a, b, size, fall, wind, sway, glow });

export const LOOKS: Record<string, Look> = {
  // ---------- 招摇山：青绿 ----------
  peach: {
    bones: ['creek', 'terrace', 'isle'], names: ['落英', '浣花', '问津', '流红', '含烟', '听泉'],
    pal: {
      night: 0, sun: [0xfff1dc, 2.55], dir: [-0.55, 0.62, 0.45], hemi: [0xcfe2e8, 0x8a9a80, 2.15], fog: [0xb9d3d2, 38, 185], mist: 0xe4e9e2, bloom: [0.14, 1.05],
      sky: { hor: 0xdbebe9, mid: 0x95c2d6, top: 0x659abb, glow: [0xffe6bb, 0.16], cloud: [0xcbdbe2, 0xfffcf7, 1], cirrus: [0xf8fdff, 0.55] },
      grass: [0x64805c, 0x9cae78], dirt: 0xab9a80, sand: 0xcfc6a8, bed: 0x5f938c, rock: [0x787f84, 0xc8c5c0], cap: [0x597c5b, 0x8ea573, 0], top: [0x7f9468, 0],
      water: { kind: 'water', lo: 0xa2cec6, hi: 0x4f8a94, ca: 0x598b87, sky: 0xcbe4ea, foam: 0xf7fefc },
    },
    weather: [W('petal', 130, 0xe4bfca, 0xfbe9ec, 0.075, 0.55, 0.85, 0.6)], trees: [['peach', 6], ['round', 3], ['willow', 2], ['pine', 1]], tn: 15, low: [['azalea', 2], ['bush', 2]], ln: 14, wet: [['pad', 3], ['lotus', 1], ['reed', 1]], wn: 34,
    blade: { n: 11000, h: 1, a: 0x64805c, b: 0x9cae78, flower: [0xffffff, 0xff8fc0, 0xffd257, 0xc9a2ff] }, major: ['pavilion', 'thatch', 'waterfall'], minor: ['stonelamp2', 'thatch', 'stele'], lamp: 'post', gate: 'paifang', peak: 'karst', peakTree: ['round', 'pine', 'peach'], span: 'stone', pave: [0xb9b6aa, 0x9d9a8c], flies: true, mistN: 30,
  },
  bamboo: {
    bones: ['creek', 'gorge', 'terrace'], names: ['听篁', '翠微', '幽篁', '漱玉', '扫云', '停琴'], shafts: true,
    pal: {
      night: 0, sun: [0xfff6da, 2.35], dir: [0.52, 0.72, 0.18], hemi: [0xd2e6d8, 0x7f9678, 2.1], fog: [0xc4d8c8, 20, 108], mist: 0xe4ecdf, bloom: [0.16, 1.02],
      sky: { hor: 0xe4eee0, mid: 0xb8d3c6, top: 0x86b0ac, glow: [0xfff2c4, 0.3], cloud: [0xc6d8cc, 0xfbfdf4, 0.55], cirrus: [0xffffff, 0.4] },
      grass: [0x56745a, 0x94a97a], dirt: 0xa09478, sand: 0xbfc2a4, bed: 0x4c8272, rock: [0x66716f, 0xb0b5aa], cap: [0x4a7350, 0x85a268, 0.16], top: [0x6f8f5c, 0.55],
      water: { kind: 'water', lo: 0x9ccab4, hi: 0x3a7a70, ca: 0x5a8f78, sky: 0xcfe6d8, foam: 0xf6fdf4 },
    },
    weather: [W('leaf', 70, 0x7d9c5a, 0xb8c98a, 0.09, 0.45, 0.7, 0.8), W('mote', 40, 0xfff4c8, 0xe8f4d0, 0.035, 0.03, 0.12, 0.5, 0.5)], trees: [['bamboo', 1]], tn: 46, low: [['bush', 2], ['fern', 4]], ln: 26, wet: [['reed', 1]], wn: 8,
    blade: { n: 9000, h: 0.85, a: 0x547258, b: 0x92a878, flower: [0xffffff, 0xe8f0c0] }, major: ['bamboohut', 'buddha', 'waterfall'], minor: ['stonelamp2', 'stele', 'fence'], lamp: 'stonelamp', gate: 'moon', peak: 'karst', peakTree: ['round', 'pine'], span: 'plank', pave: [0xa3a798, 0x82897a], flies: true, mistN: 40,
  },
  maple: {
    bones: ['terrace', 'gorge', 'creek', 'ridge'], names: ['停车', '栖霞', '晚照', '丹霞', '霜叶', '闻钟'],
    pal: {
      night: 0, sun: [0xffd6a8, 2.6], dir: [0.72, 0.4, 0.12], hemi: [0xdcd8dc, 0x8a7e6c, 1.95], fog: [0xdecbb4, 36, 175], mist: 0xefdfc8, bloom: [0.2, 1.0],
      sky: { hor: 0xf8dcb2, mid: 0xdab9a4, top: 0x8496ae, glow: [0xffa860, 0.55], cloud: [0xc79c8c, 0xffe4bf, 1.05], cirrus: [0xffe9d0, 0.6] },
      grass: [0x76805c, 0xaeaa78], dirt: 0xb49a78, sand: 0xcdb993, bed: 0x7a8272, rock: [0x776c66, 0xc6b6a4], cap: [0x747c56, 0xa8a470, -0.02], top: [0xb06a44, 0.35],
      water: { kind: 'water', lo: 0xbcc0a4, hi: 0x5d7a7a, ca: 0x9a8f6c, sky: 0xf2d8b8, foam: 0xfdf6ea }, sea: [0xd9b299, 0xfff0d8],
    },
    weather: [W('maple', 90, 0xa84a34, 0xe0985c, 0.11, 0.6, 0.8, 0.9)], trees: [['mapleR', 7], ['ginkgo', 1.4], ['pine', 1.6]], tn: 20, low: [['bush2', 3]], ln: 13, wet: [['reed', 1]], wn: 14,
    blade: { n: 9000, h: 1.05, a: 0x7c825c, b: 0xb8b07c, flower: [0xffe9b0, 0xf0b070] }, major: ['pagoda', 'bell', 'waterfall'], minor: ['stele', 'stonelamp2', 'censer'], lamp: 'post', gate: 'paifang', peak: 'karst', peakTree: ['mapleR', 'pine', 'ginkgo'], span: 'stone', pave: [0xb9ab98, 0x9b8d7c], mistN: 26,
  },
  lotus: {
    bones: ['isle', 'creek', 'isle'], names: ['藕花', '采莲', '听雨', '邀月', '流萤', '白露'],
    pal: {
      night: 1, sun: [0xa9bdf0, 1.7], dir: [-0.5, 0.62, 0.2], hemi: [0x5674ac, 0x24384e, 1.75], fog: [0x24445f, 28, 150], mist: 0x1b3047, bloom: [0.34, 0.92],
      sky: { hor: 0x35688e, mid: 0x173c68, top: 0x0b2046, glow: [0x9db4e8, 0.05], cloud: [0x263f61, 0x657ea1, 0.75], cirrus: [0x6484ac, 0.45], star: 1, moon: 1 },
      grass: [0x4a7060, 0x86a478], dirt: 0x8f8a80, sand: 0xa8a898, bed: 0x3f6f74, rock: [0x66707a, 0xb4b8bc], cap: [0x4c7058, 0x7f9a70, 0], top: [0x7f9468, 0.1],
      water: { kind: 'water', lo: 0x5c8a98, hi: 0x1c4260, ca: 0x2c5a68, sky: 0x4a78a8, foam: 0xa8c4dc },
    },
    weather: [W('mote', 90, 0xe6f58a, 0xa8f0b0, 0.05, 0.0, 0.15, 1.2, 1)], trees: [['willow', 6], ['round', 2]], tn: 13, low: [['bush', 2], ['azalea', 1]], ln: 8, wet: [['lotus', 6], ['lotusleaf', 9], ['pad', 6], ['reed', 2]], wn: 150,
    blade: { n: 7500, h: 1.05, a: 0x4a7060, b: 0x86a478 }, major: ['pavilion', 'waterhouse'], minor: ['boat', 'stonelamp2'], lamp: 'post', gate: 'moon', peak: 'karst', peakTree: ['round', 'pine'], span: 'plank', pave: [0xb0b0aa, 0x92948e], mistN: 26,
  },
  // ---------- 玉山：雪金 ----------
  snow: {
    bones: ['ridge', 'gorge', 'terrace', 'creek'], names: ['飞琼', '积玉', '寒酥', '鹤羽', '千嶂', '负雪'],
    pal: {
      night: 0, sun: [0xfff0d6, 2.15], dir: [-0.62, 0.46, 0.36], hemi: [0xd4e2f0, 0x9fb0c0, 1.75], fog: [0xd0dde8, 30, 155], mist: 0xecf1f4, bloom: [0.12, 1.12],
      sky: { hor: 0xe8f0f4, mid: 0xb2cadd, top: 0x769cbe, glow: [0xfff0cc, 0.25], cloud: [0xbccbd9, 0xffffff, 0.95], cirrus: [0xffffff, 0.5] },
      grass: [0xd6e0e8, 0xf4f6f6], dirt: 0xb9b6ae, sand: 0xc8d2d8, bed: 0x7fa6b8, rock: [0x5e6772, 0xaab0b4], cap: [0xdbe5ee, 0xffffff, 0.2], top: [0xf6f9fc, 0.95],
      water: { kind: 'ice', lo: 0xc4dde6, hi: 0x6f9fb8, ca: 0x9cc4d4, sky: 0xe4f0f6, foam: 0xffffff }, sea: [0xb8cbdc, 0xffffff],
    },
    weather: [W('flake', 220, 0xffffff, 0xeef4fa, 0.05, 0.75, 0.7, 0.5)], trees: [['snowpine', 6], ['dead', 1]], tn: 20, low: [['snowbush', 2]], ln: 9,
    blade: { n: 1500, h: 1.1, a: 0xa89a78, b: 0xcabd98 }, major: ['flags', 'stupa', 'flags'], minor: ['cairn', 'lion', 'cairn'], lamp: 'stonelamp', gate: 'paifang', peak: 'range', span: 'rope', pave: [0xb8bcc0, 0x959ca4], mistN: 24,
  },
  plum: {
    bones: ['terrace', 'creek', 'isle'], names: ['暗香', '疏影', '踏雪', '折枝', '凌寒', '冷香'],
    pal: {
      night: 0.12, sun: [0xffd4bc, 1.75], dir: [0.62, 0.42, 0.3], hemi: [0xd6d0e4, 0x9d96ac, 1.8], fog: [0xd9ccd8, 26, 145], mist: 0xeee6ea, bloom: [0.2, 1.05],
      sky: { hor: 0xf6dcd4, mid: 0xc8b6cc, top: 0x7e88b0, glow: [0xffc0a0, 0.4], cloud: [0xb0a4c0, 0xffeae2, 0.8], cirrus: [0xffeee8, 0.5] },
      grass: [0xd5d6e2, 0xf3f0f2], dirt: 0xb8aeb0, sand: 0xccd0d8, bed: 0x8ba4b8, rock: [0x625f6c, 0xb4aeb8], cap: [0xdadbe8, 0xffffff, 0.2], top: [0xf8f7fc, 0.95],
      water: { kind: 'ice', lo: 0xccd8e4, hi: 0x7f9ab8, ca: 0xa8bcd0, sky: 0xf0e0e4, foam: 0xffffff },
    },
    weather: [W('petal', 60, 0xb8404e, 0xe48a90, 0.065, 0.5, 0.75, 0.7), W('flake', 90, 0xffffff, 0xf4f0f8, 0.042, 0.5, 0.5, 0.5)], trees: [['plum', 7], ['snowpine', 1.2]], tn: 17, low: [['snowbush', 2], ['azaleaR', 1]], ln: 9,
    blade: { n: 1100, h: 1, a: 0x9a8a80, b: 0xc0b0a4 }, major: ['redwall', 'pavilion', 'redwall'], minor: ['stonelamp2', 'stele', 'lion'], lamp: 'post', gate: 'moon', peak: 'range', span: 'stone', pave: [0xb4b2b8, 0x94929c], mistN: 24,
  },
  ice: {
    bones: ['cave', 'gorge', 'ring'], names: ['玄冰', '寒魄', '凝光', '冰壶', '太阴', '碎琼'],
    pal: {
      night: 0.8, sun: [0xc0dcf4, 1.6], dir: [-0.35, 0.72, 0.3], hemi: [0x7ea6bc, 0x3a5a70, 1.6], fog: [0x2c5c72, 26, 140], mist: 0x173c58, bloom: [0.36, 0.95],
      sky: { hor: 0x2e7090, mid: 0x123a5c, top: 0x071836, glow: [0x80d0e0, 0.05], cloud: [0x1c4260, 0x4c7c98, 0.35], cirrus: [0x5c94b0, 0.3], star: 1, aur: 1 },
      grass: [0xa9c2ce, 0xe2edf0], dirt: 0x9db8c6, sand: 0x9fc0cc, bed: 0x2f6888, rock: [0x4a6e8a, 0xa4c8da], cap: [0xb4d4e2, 0xeaf6fa, 0.08], top: [0xd8ecf6, 0.7],
      water: { kind: 'ice', lo: 0x86bcd0, hi: 0x28607e, ca: 0x5ca4bc, sky: 0x6cc0c8, foam: 0xd8f0f8 }, sea: [0x24506c, 0x7cb4c4],
    },
    weather: [W('mote', 70, 0xc4f4ff, 0x9ce4e8, 0.035, 0.12, 0.1, 0.6, 0.9), W('flake', 60, 0xe4f4fc, 0xc4e0f0, 0.035, 0.35, 0.3, 0.4)], trees: [['spike', 5], ['snowpine', 0.8]], tn: 24, low: [['shard', 4]], ln: 22,
    blade: { n: 0, h: 1, a: 0x9ac0d0, b: 0xc8e4ec }, major: ['crystal', 'icearch', 'crystal'], minor: ['shardring', 'stele'], lamp: 'icelamp', rim: 'shardlet', gate: 'rough', peak: 'range', span: 'stone', pave: [0xb4d0dc, 0x88acc0], mistN: 16,
  },
  summit: {
    bones: ['ridge', 'ring', 'ridge', 'terrace'], names: ['金阙', '朝元', '迎旭', '凌霄', '紫霄', '捧日'],
    pal: {
      night: 0, sun: [0xffd894, 2.7], dir: [0.55, 0.4, -0.3], hemi: [0xecdccc, 0x9c8a74, 2.15], fog: [0xf0dabc, 42, 215], mist: 0xf6ead4, bloom: [0.24, 1.0],
      sky: { hor: 0xffeac0, mid: 0xe8cab4, top: 0x7ea2c4, glow: [0xffc070, 0.8], disc: [0xfff0c8, 0.9], cloud: [0xd8b0a0, 0xfff4dc, 0.9], cirrus: [0xfff0d8, 0.7] },
      grass: [0x8f9264, 0xc2b884], dirt: 0xc4b598, sand: 0xd6c8a8, bed: 0x8c9a94, rock: [0x7f756c, 0xd2c2aa], cap: [0x8c9262, 0xbcb47e, -0.06], top: [0xc8b684, 0.15],
      water: { kind: 'water', lo: 0xc8cdb8, hi: 0x6c8c94, ca: 0xaca484, sky: 0xffe6c4, foam: 0xfff8ea }, sea: [0xd2b8a4, 0xfff8ea],
    },
    weather: [W('mote', 80, 0xffe2a0, 0xffd080, 0.04, -0.05, 0.25, 0.7, 0.9)], trees: [['pine', 5], ['ginkgo', 2.4]], tn: 15, low: [['bush2', 2]], ln: 9,
    blade: { n: 6500, h: 0.85, a: 0x8f9264, b: 0xc8bc86, flower: [0xffe8b0, 0xffffff] }, major: ['goldhall', 'bell', 'goldhall'], minor: ['censer', 'lion', 'stele'], lamp: 'stonelamp', rim: 'jadepost', gate: 'paifang', peak: 'karst', peakTree: ['pine'], span: 'stone', pave: [0xd6cbb4, 0xb8ab94], mistN: 34,
  },
  // ---------- 归墟：夜海幽蓝 ----------
  coral: {
    bones: ['cave', 'ring', 'creek'], names: ['珠宫', '贝阙', '瑶海', '明珰', '鲛歌', '沉香'], caust: 1,
    pal: {
      night: 0.7, sun: [0xa8e0ee, 1.6], dir: [-0.22, 0.92, 0.2], hemi: [0x4d9ab4, 0x26506a, 1.65], fog: [0x11566f, 16, 86], mist: 0x0e4660, bloom: [0.36, 0.92],
      sky: { hor: 0x15657f, mid: 0x0f506e, top: 0x3fa4b4, glow: [0xa0f0f0, 0.25], cloud: [0x0f506e, 0x2a8098, 0], cirrus: [0x60c0c8, 0], shaft: 1 },
      grass: [0x86a49c, 0xb8c6ac], dirt: 0xc0c6ae, sand: 0xc4ccb4, bed: 0x3a7a84, rock: [0x456878, 0x8cb0b4], cap: [0x3f8080, 0x74b09c, 0.02], top: [0x6cb0a0, 0.3],
      water: { kind: 'none', lo: 0, hi: 0, ca: 0, sky: 0, foam: 0 },
    },
    weather: [W('bubble', 60, 0xc8f4f4, 0x9ce0e8, 0.07, -0.7, 0.1, 0.35, 0.7), W('mote', 70, 0xa8f4e0, 0xf4b8d8, 0.035, -0.02, 0.1, 0.6, 0.9)], trees: [['coralfan', 4], ['coralbranch', 5], ['kelp', 5]], tn: 40, low: [['coraltube', 3], ['anemone', 3]], ln: 36,
    blade: { n: 2600, h: 1.5, a: 0x3a8078, b: 0x7cc0a4 }, major: ['reef', 'clam', 'reef'], minor: ['clam', 'shellpile'], lamp: 'shell', gate: 'rough', peak: 'slab', span: 'plank', pave: [0xc4c8b8, 0x9cb0a8], mistN: 10,
  },
  isles: {
    bones: ['float', 'float', 'ridge'], names: ['方壶', '蓬莱', '瀛洲', '岱舆', '悬圃', '云梯'],
    pal: {
      night: 0.5, sun: [0xffc8b4, 1.7], dir: [0.62, 0.46, 0.2], hemi: [0x8088c4, 0x3c4470, 1.6], fog: [0x6a70a4, 42, 210], mist: 0x565e98, bloom: [0.32, 0.95],
      sky: { hor: 0xe8b0ac, mid: 0x8478b0, top: 0x282e66, glow: [0xffb0a0, 0.4], cloud: [0x5c5c96, 0xf0c0bc, 0.95], cirrus: [0xe8c0d0, 0.5], star: 0.7 },
      grass: [0x43786e, 0x82b294], dirt: 0x9a90a0, sand: 0xa8a0b0, bed: 0x506088, rock: [0x565c80, 0xa4a6c0], cap: [0x3f7468, 0x7cae90, 0.06], top: [0x6ca08c, 0.3],
      water: { kind: 'none', lo: 0, hi: 0, ca: 0, sky: 0, foam: 0 }, sea: [0x6466a0, 0xe0b4c0],
    },
    weather: [W('mote', 100, 0x9cf0e0, 0xffc8d8, 0.045, -0.08, 0.2, 0.8, 1)], trees: [['glowtree', 6], ['pine', 1.6]], tn: 17, low: [['glowbush', 3]], ln: 12,
    blade: { n: 7000, h: 1.05, a: 0x43786e, b: 0x86ba9c, flower: [0xa8f0e8, 0xffc0d8] }, major: ['pagoda', 'ringgate', 'pavilion'], minor: ['obelisk', 'stele'], lamp: 'post', gate: 'moon', peak: 'slab', peakTree: ['glowtree', 'pine'], span: 'rope', pave: [0xb0aec4, 0x8c8caa], mistN: 30,
  },
  wreck: {
    bones: ['isle', 'creek', 'ring'], names: ['沉舟', '断帆', '寒潮', '归帆', '夜泊', '潮生'],
    pal: {
      night: 0.8, sun: [0xb8d0e0, 1.9], dir: [-0.5, 0.6, 0.25], hemi: [0x7096a8, 0x384a54, 1.85], fog: [0x4a6b7c, 22, 120], mist: 0x304a60, bloom: [0.32, 0.95],
      sky: { hor: 0x64869c, mid: 0x2f4d68, top: 0x13253c, glow: [0xb0c8e0, 0.06], cloud: [0x2a4258, 0x7c98ac, 1.1], cirrus: [0x7c98b0, 0.5], star: 0.5, moon: 1 },
      grass: [0x767c70, 0xa8a894], dirt: 0xa39c88, sand: 0xb0a890, bed: 0x40606c, rock: [0x55606a, 0x9aa4a8], cap: [0x4c6458, 0x788c74, -0.05], top: [0x5c7c70, 0.35],
      water: { kind: 'water', lo: 0x6c94a0, hi: 0x24465c, ca: 0x3a6270, sky: 0x6c90a8, foam: 0xccdce4 },
    },
    weather: [W('mote', 40, 0x8cf0d0, 0xa0d8f0, 0.05, -0.04, 0.2, 0.9, 1)], trees: [['dead', 3], ['reedbig', 5]], tn: 18, low: [['reed', 4]], ln: 30, wet: [['reed', 5], ['pad', 1]], wn: 60,
    blade: { n: 4200, h: 1.35, a: 0x6e7864, b: 0xa8a884 }, major: ['ship', 'ship', 'mast'], minor: ['anchor', 'mast', 'boat'], lamp: 'ghostpost', gate: 'rough', peak: 'karst', span: 'plank', pave: [0x8a7c6c, 0x6c6054], mistN: 38,
  },
  whale: {
    bones: ['cave', 'ring', 'gorge'], names: ['鲸落', '长眠', '幽墟', '无底', '沉星', '息壤'], caust: 0.5,
    pal: {
      night: 0.95, sun: [0x8cd0f4, 1.3], dir: [0.15, 0.95, 0.12], hemi: [0x33709c, 0x18304c, 1.45], fog: [0x0a2f4c, 14, 80], mist: 0x08263f, bloom: [0.42, 0.88],
      sky: { hor: 0x0c4160, mid: 0x062742, top: 0x1f6c90, glow: [0x80d0f0, 0.15], cloud: [0, 0, 0], cirrus: [0, 0], shaft: 0.9 },
      grass: [0x4f6c80, 0x7f98a2], dirt: 0x8aa0a8, sand: 0x92a6ac, bed: 0x2c5068, rock: [0x34506a, 0x7090a4], cap: [0x2c5c70, 0x509498, 0], top: [0x5ca0a0, 0.25],
      water: { kind: 'none', lo: 0, hi: 0, ca: 0, sky: 0, foam: 0 }, sea: [0x0a2f4c, 0x246080],
    },
    weather: [W('flake', 130, 0xb8dcec, 0x8cb4cc, 0.03, 0.18, 0.08, 0.3), W('mote', 80, 0x70f0e0, 0xb090ff, 0.05, -0.02, 0.08, 0.7, 1)], trees: [['kelp', 4], ['glowstalk', 6]], tn: 30, low: [['anemoneB', 5], ['coraltubeB', 2]], ln: 34,
    blade: { n: 2200, h: 1.4, a: 0x2f7080, b: 0x60b8b0 }, major: ['ribs', 'skull', 'ribs'], minor: ['skull', 'vertebra'], lamp: 'glowlamp', gate: 'rough', peak: 'slab', span: 'plank', pave: [0xa8b8bc, 0x7c909a], mistN: 8,
  },
  // ---------- 混沌：水墨点朱 ----------
  ink: {
    bones: ['creek', 'terrace', 'isle', 'ridge'], names: ['墨池', '留白', '飞白', '泼墨', '远山', '无言'],
    pal: {
      night: 0, sun: [0xffffff, 1.5], dir: [-0.45, 0.78, 0.3], hemi: [0xf6f4ee, 0xc2c0b8, 2.0], fog: [0xefece3, 20, 118], mist: 0xf4f1e8, bloom: [0.06, 1.3],
      sky: { hor: 0xf3f0e7, mid: 0xece9e0, top: 0xd9d7d0, glow: [0xffffff, 0], disc: [0xc0432e, 1], cloud: [0xc4c5c2, 0xf5f3ec, 0.7], cirrus: [0xbfc0be, 0.35] },
      grass: [0xc9c9c0, 0xe6e3d8], dirt: 0xf0ede2, sand: 0xb4b6b2, bed: 0x90948f, rock: [0x3a3d40, 0xc4c5c0], cap: [0x8c908c, 0xdcdbd2, -0.12], top: [0xe8e6dc, 0.3],
      water: { kind: 'ink', lo: 0xe6e4da, hi: 0xb0b3b0, ca: 0xd8d7cf, sky: 0xf4f1e8, foam: 0x5a5e60 }, sea: [0xcfcfc9, 0xf6f3ea],
    },
    weather: [W('ink', 34, 0x2a2c2e, 0x6a6c6c, 0.05, 0.25, 0.4, 0.7), W('petal', 26, 0xb03a28, 0xcc5a44, 0.06, 0.45, 0.7, 0.8)], trees: [['inkpine', 5], ['inktree', 2.4], ['plumred', 1.6], ['bambooink', 1.4]], tn: 17, low: [['inkbush', 3]], ln: 9, wet: [['reedink', 3], ['padink', 3]], wn: 34,
    blade: { n: 4200, h: 1.25, a: 0x4c504f, b: 0x9a9c98 }, major: ['taihu', 'pavilionink', 'taihu'], minor: ['seal', 'boat', 'seal'], lamp: 'redpost', gate: 'enso', peak: 'karst', peakTree: ['inkpine', 'inktree'], span: 'plank', pave: [0xb4b4ae, 0x8c8e8a], mistN: 44,
  },
  ruin: {
    bones: ['ring', 'terrace', 'gorge'], names: ['残阙', '断碑', '遗烬', '荒台', '故垒', '旧梦'],
    pal: {
      night: 0, sun: [0xffdcae, 2.75], dir: [0.66, 0.42, 0.22], hemi: [0xd4ccc4, 0x8a7e70, 1.9], fog: [0xd4c4a8, 28, 150], mist: 0xe6d8ba, bloom: [0.22, 1.0],
      sky: { hor: 0xf0daac, mid: 0xc2a888, top: 0x766f70, glow: [0xffc070, 0.5], cloud: [0x94806f, 0xf8e0b4, 1.1], cirrus: [0xf4e0c0, 0.5] },
      grass: [0x918b70, 0xc2b896], dirt: 0xc0ab88, sand: 0xcbbb98, bed: 0x90907c, rock: [0x6c645a, 0xc0b59e], cap: [0x8c8258, 0xb6a672, -0.08], top: [0xa09468, 0.4],
      water: { kind: 'water', lo: 0xb8b49a, hi: 0x6c7c74, ca: 0x9c9474, sky: 0xe8d4b0, foam: 0xfaf2e0 },
    },
    weather: [W('mote', 90, 0xffd890, 0xf0b868, 0.035, -0.1, 0.5, 0.6, 0.8), W('flake', 50, 0xb0a088, 0xd8c8a8, 0.04, 0.2, 0.9, 0.5)], trees: [['dead', 3], ['pine', 1.5], ['ginkgo', 0.8]], tn: 9, low: [['bush2', 2], ['rubble', 4]], ln: 26,
    blade: { n: 7000, h: 1.15, a: 0x8f8764, b: 0xc6b88c }, major: ['brokenarch', 'colonnade', 'fallenhall'], minor: ['fallen', 'stele', 'lion'], lamp: 'firebowl', rim: 'stump', gate: 'paifang', peak: 'slab', span: 'stone', pave: [0xc0b498, 0x988c74], mistN: 24,
  },
  ember: {
    bones: ['creek', 'gorge', 'ring', 'cave'], crack: 1, names: ['朱火', '炼丹', '焚心', '赤焰', '离火', '熔金'],
    pal: {
      night: 0.55, sun: [0xffc4a0, 2.3], dir: [0.42, 0.56, 0.26], hemi: [0x8c7078, 0x40282a, 1.75], fog: [0x4c2e36, 24, 135], mist: 0x401f20, bloom: [0.42, 0.95],
      sky: { hor: 0xb0603e, mid: 0x5a2c34, top: 0x1c1420, glow: [0xff8040, 0.35], cloud: [0x341a1e, 0xb8583a, 1.1], cirrus: [0xa05038, 0.4] },
      grass: [0x5f5a62, 0x8c8486], dirt: 0x8c7c78, sand: 0x5c3c34, bed: 0x3a1e1a, rock: [0x38303a, 0x85706c], cap: [0x3e3032, 0x6a4c44, -0.1], top: [0x5c4a48, 0.25],
      water: { kind: 'lava', lo: 0xffb04a, hi: 0xc83a18, ca: 0xffe08a, sky: 0x3a1614, foam: 0x2a1414 }, sea: [0x5c2220, 0xd8683a],
    },
    weather: [W('mote', 130, 0xffb050, 0xff6a30, 0.04, -0.7, 0.35, 0.6, 1)], trees: [['dead', 4], ['obsidian', 4]], tn: 17, low: [['rubble', 3], ['emberbush', 2]], ln: 20,
    blade: { n: 300, h: 0.8, a: 0x6c4c40, b: 0xa86c4c }, major: ['furnace', 'colonnade', 'furnace'], minor: ['firebowl2', 'stele', 'censer'], lamp: 'firebowl', gate: 'rough', peak: 'range', span: 'stone', pave: [0x8c7c78, 0x685a58], mistN: 14,
  },
  void: {
    bones: ['float', 'ring', 'float'], names: ['太虚', '星槎', '紫微', '银汉', '归藏', '无极'],
    pal: {
      night: 0.9, sun: [0xd0ceff, 1.45], dir: [-0.45, 0.66, 0.3], hemi: [0x747cac, 0x2e3252, 1.6], fog: [0x20253f, 44, 215], mist: 0x1b1942, bloom: [0.4, 0.9],
      sky: { hor: 0x3c3c68, mid: 0x181c42, top: 0x080a1e, glow: [0xb0a0ff, 0.05], cloud: [0x2c2660, 0x7c68b0, 0.45], cirrus: [0x7868b8, 0.4], star: 1, gal: 1, met: 1 },
      grass: [0xa2a6b8, 0xd4d6de], dirt: 0xdcdce4, sand: 0xb4b4cc, bed: 0x4c4c80, rock: [0x565680, 0xb0b0d0], cap: [0x8c8cb4, 0xccccdf, 0.04], top: [0xc8c8e0, 0.3],
      water: { kind: 'none', lo: 0, hi: 0, ca: 0, sky: 0, foam: 0 }, sea: [0x1b2140, 0x5a6288],
    },
    weather: [W('mote', 120, 0xd8d0ff, 0xffe0a8, 0.04, -0.03, 0.08, 0.5, 1)], trees: [['starstone', 5], ['glowviolet', 2]], tn: 16, low: [['starshard', 4]], ln: 18,
    blade: { n: 2600, h: 0.9, a: 0x7478b8, b: 0xb4b4e8 }, major: ['armillary', 'ringgate', 'armillary'], minor: ['obelisk', 'stele'], lamp: 'starlamp', rim: 'jadepost', gate: 'enso', peak: 'slab', span: 'plank', pave: [0xd4d4e4, 0xa8a8c8], mistN: 14,
  },
};
/** 骨架的后缀字，与前缀拼成地名 */
export const TAIL: Record<Bone, string[]> = { home: ['坞'], creek: ['溪', '涧', '渡'], terrace: ['台', '坪', '岭'], gorge: ['峡', '壑', '栈'], isle: ['汀', '洲', '渚'], float: ['屿', '墟', '圃'], cave: ['洞', '窟', '府'], ring: ['坛', '阙', '台'], ridge: ['脊', '巅', '峰'] };

/** 摆件占地：r 为整体半径，solid 为实体柱位 [x, z, r]（局部坐标，+z 朝外） */
const ring = (n: number, R: number, r: number, o = 0): [number, number, number][] => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 6.2832 + o) * R, Math.sin((i / n) * 6.2832 + o) * R, r]);
const all = (r: number): { r: number; solid: [number, number, number][] } => ({ r, solid: [[0, 0, r * 0.9]] });
export const KIT: Record<string, { r: number; solid: [number, number, number][] }> = {
  pavilion: { r: 4.4, solid: [...ring(6, 3, 0.25, 0.26), [0, 0, 0.7]] }, pavilionink: { r: 4.4, solid: [...ring(6, 3, 0.25, 0.26), [0, 0, 0.7]] }, kiosk: { r: 4.4, solid: ring(6, 3, 0.25, 0.26) }, kioskink: { r: 4.4, solid: ring(6, 3, 0.25, 0.26) }, hut: { r: 3.2, solid: ring(4, 2.3, 0.2, 0.785) }, thatch: { r: 2.8, solid: [...ring(4, 1.9, 0.2, 0.785), [0, 0, 0.5]] }, waterfall: all(5), bamboohut: { r: 3.2, solid: [...ring(4, 2.3, 0.2, 0.785), [0, 0, 0.5]] }, buddha: all(3.6),
  waterhouse: { r: 4.2, solid: ring(8, 3, 0.25, 0.39) }, pagoda: all(3), bell: { r: 2.6, solid: [...ring(4, 1.8, 0.25, 0.785), [0, 0, 0.9]] }, stonelamp2: all(0.8), stele: all(1), fence: { r: 2.4, solid: [[-1.6, 0, 0.5], [0, 0, 0.5], [1.6, 0, 0.5]] }, boat: all(1.4), censer: all(1.1),
  flags: { r: 4, solid: [[0, 0, 0.4], ...ring(5, 3.4, 0.2)] }, stupa: all(2.8), cairn: all(1.3), lion: all(0.9), redwall: { r: 4.6, solid: [[-3.6, 0, 0.7], [-2.4, 0, 0.7], [2.4, 0, 0.7], [3.6, 0, 0.7]] }, crystal: all(2.8), icearch: { r: 4.4, solid: [[-3.4, 0, 1.1], [3.4, 0, 1.1]] }, shardring: all(1.4), goldhall: all(4.8),
  reef: all(3.2), clam: all(1.7), shellpile: all(1), ringgate: { r: 3.6, solid: [[-2.4, 0, 0.8], [2.4, 0, 0.8]] }, obelisk: all(1), ship: all(5.6), mast: all(1.2), anchor: all(1.3), ribs: { r: 7, solid: [[-3.6, -3, 0.5], [3.6, -3, 0.5], [-3.6, 0, 0.5], [3.6, 0, 0.5], [-3.6, 3, 0.5], [3.6, 3, 0.5]] }, skull: all(2.8), vertebra: all(1.3),
  taihu: all(2.4), seal: all(1.2), brokenarch: { r: 5, solid: [[-3.6, 0, 1], [3.6, 0, 1]] }, colonnade: { r: 4.6, solid: ring(6, 3.8, 0.6) }, fallenhall: { r: 5, solid: [...ring(6, 3.4, 0.5), [0, 0, 1.6]] }, fallen: all(1.8), furnace: all(2.8), firebowl2: all(1), armillary: all(3), 
  post: all(0.2), redpost: all(0.2), ghostpost: all(0.2), stonelamp: all(0.35), icelamp: all(0.35), shell: all(0.35), glowlamp: all(0.35), firebowl: all(0.4), starlamp: all(0.3), jadepost: all(0.3), stump: all(0.45), shardlet: all(0.35),
};
/** 幽处的类型：瀑石之后、亭中、丘后、池心、石隙、高台、林间；群岛与浮岛另有岛背、孤屿 */
export type NookKind = 'fall' | 'kiosk' | 'knoll' | 'pond' | 'hollow' | 'perch' | 'grove' | 'back' | 'islet';
/** 幽处的地名，各样貌先取自己的，再取通用的 */
export const HINT: Record<string, Partial<Record<NookKind, string[]>>> = {
  any: { fall: ['石后', '崖阴', '巨石后'], kiosk: ['听雨亭', '望云亭', '半山亭'], knoll: ['崖下', '坡后', '幽坳', '转山处'], pond: ['池心', '潭中洲', '小瀛'], hollow: ['石隙', '小洞天', '环丘中'], perch: ['望台', '高坪', '小丘'], grove: ['林间', '林深处', '密林中'], back: ['岛背', '背风处', '岩后', '崖阴', '矶后'], islet: ['孤屿', '小洲', '外岛', '沙渚'] },
  peach: { fall: ['瀑后'], kiosk: ['问花亭', '流觞亭'], knoll: ['花荫', '桃坞'], pond: ['浮萍渚'], hollow: ['桃花洞'], perch: ['望溪台'], grove: ['桃林深处'] },
  bamboo: { fall: ['瀑后', '佛龛后'], kiosk: ['竹里馆', '听篁榭'], knoll: ['竹坞', '笋坡'], hollow: ['竹隙'], perch: ['停琴台'], grove: ['幽篁里', '竹深处'] },
  maple: { fall: ['瀑后', '塔阴'], kiosk: ['停车亭', '晚照亭'], knoll: ['枫坳', '霜坡'], perch: ['丹霞台'], grove: ['枫林深处', '红叶间'] },
  lotus: { fall: ['塔阴'], kiosk: ['藕香榭', '听荷榭'], knoll: ['柳岸', '芦湾'], pond: ['藕花深处'], grove: ['柳荫'], back: ['柳岸', '荷塘背', '芦湾'], islet: ['藕花深处', '鹭洲', '萤渚'] },
  snow: { fall: ['塔阴'], kiosk: ['负雪亭', '寒酥亭'], knoll: ['雪坳', '背风坡'], hollow: ['冰隙'], perch: ['望雪台'], grove: ['雪松间'] },
  plum: { fall: ['塔阴'], kiosk: ['疏影亭', '暗香亭'], knoll: ['梅坞', '雪坳'], pond: ['冰湖心'], perch: ['踏雪台'], grove: ['梅林深处'], back: ['梅坞', '雪矶后'], islet: ['冰湖心', '寒洲'] },
  ice: { fall: ['冰棱后', '晶簇后'], kiosk: ['冰柱间', '寒玉廊'], knoll: ['冰坳', '寒穴'], pond: ['冰湖心'], hollow: ['冰隙', '玄冰罅'], perch: ['凝光台'], grove: ['冰林中'] },
  summit: { fall: ['殿后', '阙阴'], kiosk: ['朝元亭', '捧日亭'], knoll: ['云坳', '松坡'], pond: ['天池心'], perch: ['迎旭台'], grove: ['松间'] },
  coral: { fall: ['礁后', '贝阙后'], kiosk: ['沉殿', '珠宫旧柱'], knoll: ['珊瑚坳', '沙丘后'], hollow: ['贝穴', '礁隙'], perch: ['明珰台'], grove: ['珊瑚丛中', '海藻间'] },
  isles: { fall: ['塔阴'], kiosk: ['云中亭', '方壶亭'], knoll: ['云坳'], perch: ['云梯顶'], grove: ['琼林间'], back: ['岛背', '悬圃角', '云根', '石后'], islet: ['浮石', '云外屿', '天隅'] },
  wreck: { fall: ['舟后', '残帆后'], kiosk: ['渔棚'], knoll: ['芦荡', '沙丘后'], pond: ['浅滩心'], hollow: ['礁隙'], perch: ['瞭台'], grove: ['苇丛中'], back: ['岛背', '沙咀', '芦荡', '矶后'], islet: ['孤屿', '鸥渚', '搁浅处'] },
  whale: { fall: ['骨后', '颅骨后'], kiosk: ['鲸腹', '肋骨间'], knoll: ['幽坳', '海沟旁'], hollow: ['骨穴', '幽隙'], perch: ['沉星台'], grove: ['荧藻间'] },
  ink: { fall: ['湖石后'], kiosk: ['留白亭', '无言亭'], knoll: ['墨坳', '空山后'], pond: ['砚池心'], hollow: ['石罅'], perch: ['飞白台'], grove: ['疏林中'], back: ['矶后', '墨坳', '湖石后'], islet: ['一点墨', '孤舟渡'] },
  ruin: { fall: ['残殿后', '断墙后'], kiosk: ['残柱间', '旧廊'], knoll: ['荒丘后', '土坳'], pond: ['废池心'], hollow: ['地窖', '故垒中'], perch: ['烽台'], grove: ['枯木间'] },
  ember: { fall: ['炉后', '丹炉阴'], kiosk: ['断柱间', '火神廊'], knoll: ['焦丘后', '灰坳'], pond: ['熔池心'], hollow: ['黑曜隙', '灰井'], perch: ['炼丹台'], grove: ['焦木间'] },
  void: { fall: ['仪后', '星轨后'], kiosk: ['星柱间', '银汉廊'], knoll: ['星坳', '石影后'], pond: ['虚空心'], perch: ['观星台'], grove: ['星石间'], back: ['岛背', '星隅', '石影后', '暗面'], islet: ['浮石', '星槎', '天外'] },
};
/** 幽处所用的亭廊：中央空着，好放东西 */
export const KIOSK: Record<string, string> = { peach: 'kiosk', bamboo: 'hut', maple: 'kiosk', lotus: 'waterhouse', snow: 'kiosk', plum: 'kiosk', ice: 'colonnade', summit: 'kiosk', coral: 'colonnade', isles: 'kiosk', wreck: 'hut', whale: 'ribs', ink: 'kioskink', ruin: 'colonnade', ember: 'colonnade', void: 'colonnade' };
/** 中央的地标 [元件, 倍数]：高大，老远便望得见 */
export const BEACON: Record<string, [string, number][]> = {
  peach: [['waterfall', 1.25], ['pagoda', 1.2]], bamboo: [['buddha', 1.45], ['pagoda', 1.15]], maple: [['pagoda', 1.3]], lotus: [['pagoda', 1.25]], snow: [['stupa', 1.5], ['pagoda', 1.25]], plum: [['pagoda', 1.25]], ice: [['crystal', 1.7]], summit: [['goldhall', 1.15], ['pagoda', 1.35]],
  coral: [['reef', 1.6]], isles: [['pagoda', 1.35]], wreck: [['ship', 1.2]], whale: [['skull', 1.7]], ink: [['taihu', 1.8], ['pagoda', 1.2]], ruin: [['fallenhall', 1.15], ['pagoda', 1.2]], ember: [['furnace', 1.6]], void: [['armillary', 1.55]],
};
/** 古木巨石，立在林间作指路的标记：种、倍数 */
export const GIANT: Record<string, [string, number]> = { peach: ['peach', 2.1], bamboo: ['round', 2.1], maple: ['ginkgo', 2.3], lotus: ['willow', 2], snow: ['snowpine', 2], plum: ['plum', 2.2], ice: ['spike', 2.2], summit: ['pine', 2.1], coral: ['coralfan', 2.6], isles: ['glowtree', 2.2], wreck: ['dead', 2.2], whale: ['glowstalk', 2.6], ink: ['inkpine', 2.1], ruin: ['ginkgo', 2.1], ember: ['obsidian', 2.2], void: ['starstone', 2.2] };
/** 可散布的草木石：挡路半径系数（0 不挡），是否高大（避开镜头），最小间距 */
export const SOW: Record<string, { b: number; tall?: boolean; gap: number }> = {
  peach: { b: 0.42, tall: true, gap: 6 }, round: { b: 0.42, tall: true, gap: 6 }, pine: { b: 0.42, tall: true, gap: 6 }, mapleR: { b: 0.42, tall: true, gap: 6 }, ginkgo: { b: 0.42, tall: true, gap: 6 }, willow: { b: 0.42, tall: true, gap: 6.5 }, plum: { b: 0.36, tall: true, gap: 5.4 }, plumred: { b: 0.36, tall: true, gap: 6 }, snowpine: { b: 0.4, tall: true, gap: 5 }, glowtree: { b: 0.42, tall: true, gap: 6 }, glowviolet: { b: 0.42, tall: true, gap: 6 }, inkpine: { b: 0.42, tall: true, gap: 6.5 }, inktree: { b: 0.42, tall: true, gap: 6.5 }, dead: { b: 0.36, tall: true, gap: 6 }, bamboo: { b: 0.9, tall: true, gap: 2.6 }, bambooink: { b: 0.9, tall: true, gap: 3.4 },
  spike: { b: 0.7, tall: true, gap: 4 }, obsidian: { b: 0.7, tall: true, gap: 4.4 }, starstone: { b: 0.7, tall: true, gap: 5 }, coralfan: { b: 0.4, tall: true, gap: 3.4 }, coralbranch: { b: 0.5, tall: true, gap: 3.4 }, kelp: { b: 0, tall: true, gap: 3 }, glowstalk: { b: 0.2, tall: true, gap: 3.4 }, reedbig: { b: 0, gap: 3 },
};
