import { getCollection, type CollectionEntry } from 'astro:content';
import { url } from './url';

export type BlogEntry = CollectionEntry<'blog'>;
export type NoteEntry = CollectionEntry<'notes'>;
export type SayEntry = CollectionEntry<'says'>;
export type AnyEntry = BlogEntry | NoteEntry;

/** 按日期倒序，并过滤草稿 */
export async function sortedEntries<T extends 'blog' | 'notes' | 'says'>(
  collection: T
) {
  const entries = await getCollection(collection, ({ data }) => !data.draft);
  return entries.sort(
    (a, b) =>
      (b.data.pubDate ?? b.data.date).valueOf() -
      (a.data.pubDate ?? a.data.date).valueOf()
  );
}

/** 置顶文章排最前，其余按日期倒序 */
export function pinFirst<T extends AnyEntry>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    const ap = a.data.pinned ? 1 : 0;
    const bp = b.data.pinned ? 1 : 0;
    if (ap !== bp) return bp - ap;
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

/** 生成条目详情页链接（博客带分类路径 /blog/tech/xxx/） */
export function entryUrl(entry: AnyEntry): string {
  if (entry.collection === 'blog') {
    return url(`blog/${entry.data.category}/${entry.id}/`);
  }
  return url(`notes/${entry.id}/`);
}

/** 分类显示名映射（URL 用英文 slug，展示用中文） */
export const CATEGORY_LABELS: Record<string, string> = {
  tech: '技术',
  misc: '杂谈',
  thinking: '思考',
  life: '生活',
};

export function categoryLabel(slug: string): string {
  return CATEGORY_LABELS[slug] ?? slug;
}

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

/** 中文日期：2026年12月10日 周三 */
export function formatDateCN(date: Date): string {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${
    WEEKDAYS[date.getDay()]
  }`;
}

/** 中文短星期 */
export function weekdayCN(date: Date): string {
  return WEEKDAYS[date.getDay()];
}

/** 两位月份数字 */
export function monthNum(date: Date): string {
  return String(date.getMonth() + 1).padStart(2, '0');
}

/** 日期中的“日” */
export function dayNum(date: Date): string {
  return String(date.getDate()).padStart(2, '0');
}

/** 汇总所有标签 → { 标签名: 数量 }，按数量倒序 */
export async function collectTags(collection: 'blog' | 'notes') {
  const entries = await getCollection(collection, ({ data }) => !data.draft);
  const map = new Map<string, number>();
  for (const e of entries) {
    for (const t of e.data.tags ?? []) {
      map.set(t, (map.get(t) ?? 0) + 1);
    }
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}

/** 估算阅读时长（中文按 500 字/分钟） */
export function readMinutes(body?: string): number {
  if (!body) return 1;
  const chars = body.replace(/```[\s\S]*?```/g, '').length;
  return Math.max(1, Math.round(chars / 500));
}
