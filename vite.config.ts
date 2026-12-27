import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/** 构建完毕后清点产物，写出离线缓存脚本 sw.js。版次取自全部内容，内容不变则版次不变 */
const offline = (): Plugin => {
  let out = 'dist'; return {
    name: 'offline', apply: 'build', configResolved(c) { out = join(c.root, c.build.outDir); },
    closeBundle() {
      const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])), files = walk(out).filter((f) => !/(sw\.js|\.txt|\.map)$/.test(f)).sort(), tpl = readFileSync('pwa/sw.js', 'utf8'), sum = createHash('sha256').update(tpl);
      for (const f of files) sum.update(readFileSync(f)); const list = files.map((f) => `./${relative(out, f).replaceAll('\\', '/')}`).map((f) => (f === './index.html' ? './' : f)); writeFileSync(join(out, 'sw.js'), tpl.replace('__VER__', sum.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(list)));
    },
  };
};
// 相对路径,放在任何子目录(如 GitHub Pages 的 /仓库名/)都能运行
// 关掉热更新:开发页与自动测试运行途中不会被别处的改动刷新
export default defineConfig({ base: './', server: { hmr: false }, build: { chunkSizeWarningLimit: 1400 }, plugins: [offline()] });
