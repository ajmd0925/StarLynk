// MIT · Copyright (c) 2026 StarLynk · 本站原创
export function getTagCounts(items) {
  const counts = new Map();
  for (const item of items) for (const tag of new Set(item.tags || [])) counts.set(tag, (counts.get(tag) || 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0));
}

export function filterCatalog(items, { category = '全部', q = '', tag = '', favoritesOnly = false, favorites = [] } = {}) {
  const query = q.trim().toLocaleLowerCase(), saved = new Set(favorites);
  return items.filter(item => (category === '全部' || item.category === category)
    && (!tag || item.tags.includes(tag)) && (!favoritesOnly || saved.has(item.id))
    && (!query || [item.name, ...item.tags, item.id, item.category].join(' ').toLocaleLowerCase().includes(query)));
}

export function catalogTagUrl(tag, params) {
  const next = new URLSearchParams(params);
  tag ? next.set('tag', tag) : next.delete('tag');
  return `/?${next.toString()}#catalog`;
}
