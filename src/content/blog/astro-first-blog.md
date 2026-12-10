---
title: 用 Astro 搭建你的第一个静态博客
description: 从零开始，用 Astro 构建一个零 JS 开销、部署在 GitHub Pages 上的静态博客。
pubDate: 2026-12-01
category: tech
tags: [Astro, 静态站点, 教程]
---

## 为什么选择 Astro

大多数博客框架会往页面里塞进几十上百 KB 的 JavaScript，而 Astro 的核心理念是 **Islands Architecture（岛屿架构）**：

- 默认输出纯静态 HTML，**零运行时 JS**
- 组件按需"水合"，交互部分才加载脚本
- 内置内容集合（Content Collections），天然适合写博客

> 简单说：读者打开你的博客，看到的是几乎瞬间渲染完成的 HTML，而不是等待一堆 bundle 下载执行。

## 一个最小的页面

```astro
---
// src/pages/index.astro
const title = 'Hello, Astro';
---

<html>
  <body>
    <h1>{title}</h1>
  </body>
</html>
```

`---` 之间是服务端执行的代码，下面是模板。构建时它会被编译成纯 HTML。

## 内容集合

在 `src/content.config.ts` 中定义集合：

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
  }),
});

export const collections = { blog };
```

有了 schema，写错 frontmatter 会在**构建阶段**直接报错，而不是等到线上才发现标题是空的。

## 部署

Astro 构建产物在 `dist/` 目录，任何静态托管都能部署：

| 平台 | 命令 |
| --- | --- |
| GitHub Pages | `astro build` + Actions 自动部署 |
| Netlify | `astro build`，输出目录 `dist` |
| Vercel | 框架选 Astro 即可 |

本博客已经配置好了 GitHub Actions，推送到仓库后约一分钟就能上线。
