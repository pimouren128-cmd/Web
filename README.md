# void@blog · 秋日卡其个人博客

基于 [Astro](https://astro.build) 构建的静态个人博客，包含 **首页 / 文稿 / 手记 / 时光 / 一言 / 碎碎念 / 项目 / 友链 / 标签** 等栏目，
秋日卡其配色 + 飘落树叶特效，已部署至 Cloudflare（推送 GitHub 自动构建上线）。

🌐 **https://web.pimouren128.workers.dev/**

## ✨ 功能

- **分类路径**：博客文章按分类归档（`/blog/tech/文章名/`），分类可点进 `/blog/tech/` 聚合页
- **双视图**：文稿 / 手记列表支持「卡片 / 紧凑」一键切换（localStorage 记住选择）
- **搜索 + 标签筛选**：列表页实时搜索（跨分页）、点标签筛选，另有 `/tags/` 标签云、标签 `+N` 折叠
- **阅读数 + 点赞**：列表显示本机阅读计数与本地点赞，详情页为不蒜子真实统计
- **置顶 + 分页**：`pinned: true` 置顶，文稿每页 10 篇、手记每页 5 封
- **Letter 手记**：`/notes/` 按月分组 + LETTER 编号 + 心情/天气徽章，最新一封展开置顶
- **时光**：`/timeline/` 统计头（总篇数 / 今年第几天 / 年度进度 / 今日进度）+ 搜索 + 舒/密切换
- **一言**：`/says/` 名言收藏卡（大引号 + 出处/作者/日期）
- **碎碎念**：`/murmur/` 碎片化短内容
- **项目 / 友链**：改 `src/data/*.json` 即可，无需碰模板
- **RSS + Sitemap**：`/feed.xml`、`/sitemap-index.xml` 自动生成
- **评论区**：giscus（GitHub Discussions 存储，免费无后端）
- **落叶特效 + 背景音乐**：顶栏 🍂 与页脚开关控制，状态持久化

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
| 文稿（博客） | `src/content/blog/` | `/blog/`（分类页 `/blog/<分类>/`） | `/blog/<分类>/<文件名>/` |
| 手记（笔记） | `src/content/notes/` | `/notes/` | `/notes/<文件名>/` |
| 碎碎念 | `src/content/says/` | `/murmur/` | —（正文即内容） |
| 一言 | `src/content/quotes/` | `/says/` | —（frontmatter 即内容） |

新建一个 `.md` 文件，写好 frontmatter 即可，无需改任何页面代码：

```markdown
---
title: 标题
description: 摘要
pubDate: 2026-12-10
category: tech    # 博客分类，决定 URL 与聚合页
tags: [标签1, 标签2]
pinned: false
---

正文……
```

手记额外支持 `mood`、`weather`、`cover`；碎碎念只需要 `date`（可选 `mood`、`tags`）；
一言用 `text`、`source`、`author`、`date`。`draft: true` 的内容不会发布。

> 详细图文教程见站内文章：**笔记 → 《使用教程：如何在本站发布新内容》**
> （源文件：`src/content/notes/how-to-publish.md`）

## 可选配置（`src/config/site.ts`）

| 配置 | 说明 |
| --- | --- |
| `giscus` | 到 [giscus.app](https://giscus.app/zh-CN) 用仓库生成 4 个值填入即可启用评论；留空则显示"待启用"提示 |
| `music.tracks` | 把音频放进 `public/audio/`，登记 `{ title, src }`；文件不存在时播放按钮自动隐藏 |
| `social` | 页脚社交链接 |

友链、项目分别改 `src/data/friends.json`、`src/data/projects.json`。

## 部署到 Cloudflare（当前使用）

站点已通过 **Cloudflare Workers（静态资源）** 部署，推送即自动上线：

1. 代码推送到 GitHub 仓库（`pimouren128-cmd/Web`）
2. Cloudflare 项目 **Settings → Build** 自动构建：
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - 配置来自仓库根目录的 `wrangler.jsonc`（`assets.directory: ./dist`）
3. 构建成功后访问：`https://web.pimouren128.workers.dev/`

以后每次 `git push`，Cloudflare 会自动构建部署，约 1 分钟生效，
可在项目 **Deployments** 标签查看构建记录与日志。

> **环境变量**：`SITE_URL` 在 Cloudflare **Settings → Build → Variables and secrets** 中配置
> （用于 RSS / sitemap 的绝对地址），修改后 Retry build 生效。
>
> `package.json` 的 `packageManager` 字段钉住了 npm 版本，
> 避免构建镜像 npm 版本过旧导致 `npm ci` 失败。

<details>
<summary>备选：部署到 GitHub Pages（旧方案）</summary>

1. 在 GitHub 新建仓库，在本地项目目录执行：

   ```powershell
   git init
   git add .
   git commit -m "init: astro blog"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```

2. 打开仓库的 **Settings → Pages → Source** 选择 **GitHub Actions**。
3. 推送后由 `.github/workflows/deploy.yml` 自动构建部署，
   `BASE_PATH` / `SITE_URL` 由工作流自动推断，无需改配置。
4. 若仓库名不是 `<用户名>.github.io`，访问地址为
   `https://<你的用户名>.github.io/<仓库名>/`。

> 若只用 Cloudflare，可删除 `.github/workflows/deploy.yml` 避免无谓的 Actions 失败通知。

</details>

> 若想换主题配色，改 `src/styles/global.css` 顶部的 `:root` 变量即可。

## 目录结构

```
├── .github/workflows/deploy.yml   # 自动部署工作流
├── public/                        # 静态资源（favicon、图片、audio/ 背景音乐）
├── src/
│   ├── components/                # Header / Footer / PostCard / ListToolbar /
│   │                              # LeafBackground / MusicPlayer / Comments / PageViews
│   ├── config/site.ts             # 站点配置（giscus、音乐、社交链接）
│   ├── content/                   # ✍️ 文稿 / 手记 / 碎碎念 / 一言的 Markdown 内容
│   ├── content.config.ts          # 内容集合 schema 定义
│   ├── data/                      # friends.json / projects.json
│   ├── layouts/BaseLayout.astro   # 页面外壳
│   ├── pages/                     # 路由（首页、blog 分类、notes、timeline、says、murmur、tags…）
│   ├── styles/global.css          # 秋日卡其主题 + 列表/工具条样式
│   └── utils/                     # 工具函数
├── astro.config.mjs               # Astro 配置（site / base / 代码高亮 / sitemap）
└── package.json
```
