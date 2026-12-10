---
title: 使用教程：如何在本站发布新内容
description: 手把手教你添加博客文章、笔记、说说、图片，以及如何预览和部署到 GitHub。
pubDate: 2026-12-10
category: 教程
tags: [教程, 写作, 部署]
updatedDate: 2026-12-10
---

这个网站的所有内容都是 **Markdown 文件**。你不需要碰任何页面代码，只要新建一个 `.md` 文件、填好开头的元信息，网站就会自动生成列表页和详情页。

## 目录结构先看一眼

```
src/content/
├── blog/    ← 「博客」栏的文章放这里
├── notes/   ← 「笔记」栏的文章放这里
└── says/    ← 「说说」栏的碎碎念放这里
```

- 想发一篇**博客**：在 `src/content/blog/` 下新建文件
- 想发一篇**笔记**：在 `src/content/notes/` 下新建文件
- 想发一条**说说**：在 `src/content/says/` 下新建文件

文件名会变成网址，例如 `my-first-post.md` → `/blog/my-first-post/`。**建议用英文小写 + 中划线**命名。

## 第一步：写 frontmatter

每个 Markdown 文件的开头必须有一段元信息（frontmatter）：

**博客文章**（`src/content/blog/xxx.md`）：

```markdown
---
title: 文章标题
description: 一句话摘要，会显示在列表和搜索结果里
pubDate: 2026-12-10
tags: [前端, Astro]
pinned: false       # true = 置顶到列表最前
draft: false
---

正文从这里开始……
```

**笔记**（`src/content/notes/xxx.md`）：

```markdown
---
title: 笔记标题
description: 一句话摘要
pubDate: 2026-12-10
category: 工具        # 会作为分组标签显示在列表里
tags: [速查]
---

正文从这里开始……
```

**说说**（`src/content/says/2026-12-31.md`，正文即内容，不需要标题）：

```markdown
---
date: 2026-12-31
mood: 🍂            # 可选，显示一个小表情
tags: [日常]         # 可选
---

今天写了三百行代码，删了两百行。
```

### 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | ✅ | 标题（说说不需要） |
| `description` | ✅ | 摘要（说说不需要） |
| `pubDate` | ✅ | 发布日期，格式 `YYYY-MM-DD`（说说用 `date`） |
| `tags` | ❌ | 标签数组，不写默认为空 |
| `category` | ❌ | 仅笔记，用于分类展示 |
| `pinned` | ❌ | 设为 `true` 会置顶到列表最前 |
| `updatedDate` | ❌ | 更新日期 |
| `draft` | ❌ | 设为 `true` 时**不会发布**，适合先写一半 |

## 第二步：写正文

就是普通 Markdown，另外还支持：

````markdown
# 二级标题（H1 留给页面标题）

**加粗**、`行内代码`、[链接](https://example.com)

```js
// 代码块会自动高亮
console.log('hello');
```

> 引用块

- 列表项

| 表格 | 也支持 |
| --- | --- |
| 1 | 2 |

![图片描述](/images/demo.png)
````

### 插入图片

把图片放进 `public/` 目录，用**以 `/` 开头的绝对路径**引用：

```
public/images/demo.png  →  ![说明](/images/demo.png)
```

## 第三步：本地预览

在项目根目录打开终端（PowerShell）：

```powershell
# 进入项目目录
cd "C:\Users\Lwp\Documents\默认项目"

# 启动开发服务器（需要先装好 Node.js）
npm run dev
```

浏览器打开终端里显示的地址（一般是 `http://localhost:4321`），**保存文件后页面会自动刷新**。

## 第四步：发布到网站

确认内容没问题后，推送到 GitHub，剩下的交给 Actions：

```powershell
git add .
git commit -m "docs: 新增一篇文章"
git push
```

推送后 GitHub 会自动构建并部署，约 1 分钟后线上生效。可在仓库的 **Actions** 标签页查看构建进度。

> 小技巧：把 `draft: true` 留在 frontmatter 里，写完再改成 `false`，可以随时推送而不影响线上内容。

## 站内功能速览

这些功能开箱即用，知道在哪操作就行：

| 功能 | 在哪 / 怎么用 |
| --- | --- |
| 卡片 / 紧凑双视图 | 博客、笔记列表右上角切换，选择会记住 |
| 搜索 + 标签筛选 | 列表顶部搜索框实时过滤（跨分页），点标签即筛选 |
| 置顶文章 | frontmatter 加 `pinned: true` |
| 分页 | 博客列表每页 10 篇，自动分页 |
| 时间线 | 顶栏「时间线」，按年月倒序汇总所有内容 |
| 说说 | `src/content/says/` 新建 `.md`，正文即内容 |
| 标签云 | 「更多 → 标签」，按出现次数决定字号 |
| 友链 / 项目 | 改 `src/data/friends.json` 和 `src/data/projects.json` |
| RSS / 站点地图 | `/feed.xml`、`/sitemap-index.xml`，自动生成 |
| 落叶特效 | 顶栏 🍂 或页脚「显示」开关，状态会被记住 |
| 背景音乐 | 把音频放 `public/audio/`，在 `src/config/site.ts` 的 `music.tracks` 登记 |
| 评论区 | giscus，配置见 `src/config/site.ts` 的 `giscus` |
| 阅读数 | 不蒜子统计，文章页顶部自动显示（脚本加载失败会自动隐藏） |

## 常见问题

**Q：构建报错说字段缺失？**
A：看报错信息里的字段名，通常是 `pubDate` 格式写错（必须是 `2026-12-10` 这种，不能写 `2026/12/10`）或漏了 `description`。

**Q：文章列表里看不到我的新文章？**
A：检查 `draft` 是否为 `true`，以及文件是否真的放在了 `blog/` 或 `notes/` 目录下。

**Q：怎么删掉一篇已发布的文章？**
A：直接删除对应的 `.md` 文件并推送即可，页面会自动消失（建议留作历史可以设 `draft: true`）。
