import type * as THREE from 'three';
import type { Beast } from './kit';
import { Hundun, Qiongqi, Taotie, Taowu } from './boss';
import { Bifang, Wenyao } from './fly';
import { Mob0, Mob1, Mob2, Mob3, Mob4 } from './mobs';
import { Bo, Chenghuang, Dangkang, Fuzhu, Jiao, Jiuwei, Lushu, Tiangou } from './pets';

type Make = new (scene: THREE.Scene) => Beast;
const KIND: Record<string, Make> = { lushu: Lushu, dangkang: Dangkang, bo: Bo, jiao: Jiao, jiuwei: Jiuwei, fuzhu: Fuzhu, chenghuang: Chenghuang, tiangou: Tiangou, bifang: Bifang, wenyao: Wenyao, taotie: Taotie, qiongqi: Qiongqi, taowu: Taowu, hundun: Hundun, mob0: Mob0, mob1: Mob1, mob2: Mob2, mob3: Mob3, mob4: Mob4 };
/** 全部灵兽、恶兽、小妖的唯一出处 */
export function makeBeast(id: string, scene: THREE.Scene): Beast { return new (KIND[id] ?? Dangkang)(scene); }
