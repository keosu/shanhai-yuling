import { defineConfig } from 'vite';

// 相对路径,放在任何子目录(如 GitHub Pages 的 /仓库名/)都能运行
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 1200 } });
