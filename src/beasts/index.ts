import type * as THREE from 'three';
import type { Beast } from './kit';
import { Wenyao } from './wenyao';
import { Bifang, Dangkang, Lushu, Taotie } from './wild';

type Make = new (scene: THREE.Scene) => Beast;
const KIND: Record<string, Make> = { lushu: Lushu, wenyao: Wenyao as unknown as Make, bifang: Bifang, dangkang: Dangkang, taotie: Taotie };
/** 全部灵兽、恶兽、小妖的唯一出处 */
export function makeBeast(id: string, scene: THREE.Scene): Beast { return new (KIND[id] ?? Dangkang)(scene); }
