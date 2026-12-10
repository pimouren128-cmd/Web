import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** 博客：长文、技术分享（category 用于 URL 分类路径 /blog/tech/xxx） */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('misc'),
    tags: z.array(z.string()).default([]),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** 笔记：短文、速查、教程（Letter 风，支持心情/天气/封面） */
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('未分类'),
    mood: z.string().optional(),
    weather: z.string().optional(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** 说说：碎片化的碎碎念（/murmur/），只显示正文 */
const says = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/says' }),
  schema: z.object({
    date: z.coerce.date(),
    mood: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** 一言：名言收藏（/says/），大引号卡片 */
const quotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/quotes' }),
  schema: z.object({
    text: z.string(),
    /** 出处，如《人间失格》 */
    source: z.string().optional(),
    /** 作者，如 太宰治 */
    author: z.string().optional(),
    date: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, notes, says, quotes };
