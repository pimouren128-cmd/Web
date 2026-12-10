// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * 部署说明（GitHub Pages）：
 * - CI 中会自动注入 SITE_URL 和 BASE_PATH 环境变量，无需修改。
 * - 本地开发默认部署在根路径 `/`。
 * - 如果你手动构建并部署到 https://<用户名>.github.io/<仓库名>/，
 *   请设置环境变量：BASE_PATH=/仓库名 SITE_URL=https://<用户名>.github.io
 */
const site = process.env.SITE_URL ?? 'https://example.github.io';

export default defineConfig({
  site,
  base: process.env.BASE_PATH ?? '/',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'vitesse-light',
      wrap: true,
    },
  },
  vite: {
    server: {
      host: true,
    },
  },
});
