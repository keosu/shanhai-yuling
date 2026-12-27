import * as THREE from 'three';
import { View } from '../src/render/view';
import { G } from '../src/render/shared';
import { makeBeast } from '../src/beasts/index';
import { REST, type Beast } from '../src/beasts/kit';

/** 灵兽样张：?id=lushu 单看,?all=1 合影 */
const Q = new URLSearchParams(location.search), ids = Q.get('all') ? 'lushu wenyao bifang dangkang bo jiao jiuwei fuzhu chenghuang tiangou taotie qiongqi taowu hundun mob0 mob1 mob2 mob3 mob4'.split(' ') : (Q.get('id') ?? 'lushu').split(',');
const view = new View(document.getElementById('c') as HTMLCanvasElement), { scene } = view; view.lockRatio = true; scene.background = new THREE.Color(0xb9d3d2);
const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x9fb08a })); floor.receiveShadow = true; scene.add(floor);
const B: Record<string, Beast> = {}, cost: Record<string, number> = {}; for (const id of ids) { const t0 = performance.now(); B[id] = makeBeast(id, scene); cost[id] = Math.round(performance.now() - t0); }
ids.forEach((id, i) => { const n = ids.length, w = n > 6 ? 5 : n; B[id].place(new THREE.Vector3(((i % w) - (Math.min(n, w) - 1) / 2) * 3.6, 0, -Math.floor(i / w) * 5), 0); });
let T = 0, spin = 0, go = 0; const cam = { p: [3, 2, 5] as [number, number, number], l: [0, 1, 0] as [number, number, number] }; view.debugCam = cam; view.mist = view.mistTo = 0;
const step = (dt: number) => { T += dt; G.uTime.value = T; for (const b of Object.values(B)) { b.yaw += spin * dt; if (go) { b.pos.x += Math.sin(b.yaw) * go * dt; b.pos.z += Math.cos(b.yaw) * go * dt; } b.update(dt, T); } view.update(dt, dt, T, new THREE.Vector3(0, 0, 0), new THREE.Vector3()); };
Object.assign(window, { __b: {
  B, cost, view, REST, add: (id: string, x: number, z: number) => { const t0 = performance.now(), k = `${id}#${Object.keys(B).length}`; B[k] = makeBeast(id, scene).place(new THREE.Vector3(x, 0, z), 0); return [k, performance.now() - t0]; }, night: (n: number) => { view.night = view.nightTo = n; view.light(); }, tris: () => Object.fromEntries(ids.map((id) => [id, B[id].root.userData.tris ?? 0])), calls: () => { view.renderer.info.autoReset = false; view.renderer.info.reset(); view.renderer.render(scene, view.camera); const c = view.renderer.info.render.calls; view.renderer.info.autoReset = true; return c; },
  cam: (p: [number, number, number], l: [number, number, number]) => { cam.p = p; cam.l = l; }, set: (o: { go?: number; spin?: number }) => { go = o.go ?? 0; spin = o.spin ?? 0; }, pose: (id: string, o: object) => Object.assign(B[id].pose, REST, o),
  run: (s: number) => { for (let i = 0; i < s * 60; i++) step(1 / 60); view.sun.shadow.needsUpdate = true; view.frame = 0; view.render(performance.now()); }, face: (id: string, px = 256) => { const b = B[id], [x, y, z, l] = b.shot, o = b.pos; b.root.updateMatrixWorld(true); return view.portrait(b.root, new THREE.Vector3(o.x + x, o.y + y, o.z + z), new THREE.Vector3(o.x, o.y + l, o.z), px); },
} }); if (Q.get('live')) { let last = performance.now(); view.renderer.setAnimationLoop((n) => { step(Math.min(0.05, (n - last) / 1000)); last = n; view.render(n); }); }
