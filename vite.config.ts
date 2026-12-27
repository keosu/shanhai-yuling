import { defineConfig } from 'vite';

// 相对路径,放在任何子目录(如 GitHub Pages 的 /仓库名/)都能运行
// 关掉热更新:开发页与自动测试运行途中不会被别处的改动刷新
export default defineConfig({ base: './', server: { hmr: false }, build: { chunkSizeWarningLimit: 1400 } });
