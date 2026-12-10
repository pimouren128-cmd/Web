import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { siteConfig } from '../config/site';

const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const notes = await getCollection('notes', ({ data }) => !data.draft);
  const says = await getCollection('says', ({ data }) => !data.draft);

  const items = [
    ...posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `${base}/blog/${p.data.category}/${p.id}/`,
    })),
    ...notes.map((n) => ({
      title: `[笔记] ${n.data.title}`,
      description: n.data.description,
      pubDate: n.data.pubDate,
      link: `${base}/notes/${n.id}/`,
    })),
    ...says.map((s) => ({
      title: `[说说] ${s.body?.trim().split('\n')[0] ?? '一条说说'}`,
      description: s.body?.trim().slice(0, 120),
      pubDate: s.data.date,
      link: `${base}/murmur/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: siteConfig.name,
    description: '技术博客 · 笔记 · 说说',
    site: context.site!,
    items,
    customData: '<language>zh-CN</language>',
  });
}
