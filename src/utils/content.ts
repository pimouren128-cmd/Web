import { getCollection, type CollectionEntry } from 'astro:content';
import { url } from './url';

type AnyEntry = CollectionEntry<'blog'> | CollectionEntry<'notes'>;

/** 按日期倒序，并过滤草稿 */
export async function sortedEntries<T extends 'blog' | 'notes'>(collection: T) {
  const entries = await getCollection(collection, ({ data }) => !data.draft);
  return entries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

/** 生成条目详情页链接 */
export function entryUrl(entry: AnyEntry): string {
  const section = entry.collection === 'blog' ? 'blog' : 'notes';
  return url(`${section}/${entry.id}`);
}
