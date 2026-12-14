// MIT · Copyright (c) 2026 StarLynk · 本站原创
export function getRelatedItems(item, catalog, limit = 3) {
  const tags = new Set(item.tags || []);
  return catalog.filter(candidate => candidate.id !== item.id).map(candidate => {
    const sharedTags = [...new Set(candidate.tags || [])].filter(tag => tags.has(tag));
    const sameCategory = candidate.category === item.category;
    return { item: candidate, sharedTags, sameCategory };
  }).filter(result => result.sharedTags.length || result.sameCategory)
    // Lexicographic rank: one extra shared tag always outweighs category.
    .sort((a, b) => b.sharedTags.length - a.sharedTags.length || Number(b.sameCategory) - Number(a.sameCategory)
      || (a.item.id < b.item.id ? -1 : a.item.id > b.item.id ? 1 : 0))
    .slice(0, Math.max(0, limit));
}
