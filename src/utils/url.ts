/** 拼接带 base 的站点路径，兼容 GitHub Pages 子路径部署 */
export function url(path: string = '/'): string {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');
  const p = path.replace(/^\/+/, '');
  return p ? `${base}/${p}` : `${base}/` || '/';
}

/** 格式化日期为 YYYY-MM-DD */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
