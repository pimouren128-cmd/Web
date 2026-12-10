# void@blog · 暗黑极客风个人博客

基于 [Astro](https://astro.build) 构建的静态个人博客，包含 **首页 / 博客 / 笔记** 三个栏目，
暗黑终端极客主题，可免费部署到 GitHub Pages。

## 本地运行

需要 [Node.js](https://nodejs.org)（18.17+，推荐 22 LTS）。

```powershell
npm install     # 首次安装依赖
npm run dev     # 启动开发服务器 → http://localhost:4321
npm run build   # 构建生产版本到 dist/
npm run preview # 本地预览构建结果
```

## 写内容

所有内容都是 Markdown 文件，位于 `src/content/`：

| 栏目 | 目录 | 列表页 | 详情页 |
| --- | --- | --- | --- |
| 博客 | `src/content/blog/` | `/blog/` | `/blog/<文件名>/` |
| 笔记 | `src/content/notes/` | `/notes/` | `/notes/<文件名>/` |

新建一个 `.md` 文件，写好 frontmatter 即可，无需改任何页面代码：

```markdown
---
title: 标题
description: 摘要
pubDate: 2026-12-10
tags: [标签1, 标签2]
---

正文……
```

笔记额外支持 `category: 工具`（按分类分组展示）和 `draft: true`（草稿，不发布）。

> 详细图文教程见站内文章：**笔记 → 《使用教程：如何在本站发布新内容》**
> （源文件：`src/content/notes/how-to-publish.md`）

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库（名字随意，例如 `my-blog`）。
2. 在本地项目目录执行：

   ```powershell
   git init
   git add .
   git commit -m "init: astro blog"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```

3. 打开仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 推送后 GitHub Actions 自动构建部署（见 `.github/workflows/deploy.yml`），
   约 1 分钟后访问：

   `https://<你的用户名>.github.io/<仓库名>/`

   如果仓库名正好是 `<你的用户名>.github.io`，则访问 `https://<你的用户名>.github.io/` 即可，
   基础路径会由工作流自动判断，无需改配置。

5. 之后每次 `git push` 都会自动重新构建部署。

> 若想换主题配色，改 `src/styles/global.css` 顶部的 `:root` 变量即可。

## 目录结构

```
├── .github/workflows/deploy.yml   # 自动部署工作流
├── public/                        # 静态资源（favicon、图片等）
├── src/
│   ├── components/                # Header / Footer / PostCard
│   ├── content/                   # ✍️ 博客与笔记的 Markdown 内容
│   ├── content.config.ts          # 内容集合 schema 定义
│   ├── layouts/BaseLayout.astro   # 页面外壳
│   ├── pages/                     # 路由（首页、blog、notes）
│   ├── styles/global.css          # 暗黑极客风全局样式
│   └── utils/                     # 工具函数
├── astro.config.mjs               # Astro 配置（site / base / 代码高亮）
└── package.json
```
