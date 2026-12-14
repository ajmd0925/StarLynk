import { useId, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { getTagCounts } from '../../utils/tags.js';
import { displayCatalog } from '../../data/catalog.js';

const tags = getTagCounts(displayCatalog);
export default function TagFilter({ tag, onTag, favoritesOnly, onFavorites, favoriteCount, count }) {
  const [expanded, setExpanded] = useState(false), [query, setQuery] = useState('');
  const panelId = useId();
  const matches = tags.filter(item => item.tag.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const visible = expanded ? matches.slice(0, 24) : tags.slice(0, 10);
  return <div className="discovery-filters" aria-label="发现筛选">
    <div className="discovery-heading"><span>按标签发现</span><button type="button" className="favorites-filter" aria-pressed={favoritesOnly} onClick={onFavorites}><Heart size={14} fill={favoritesOnly ? 'currentColor' : 'none'}/>只看收藏 <span>{favoriteCount}</span></button></div>
    <div className="tag-chips" role="group" aria-label="标签筛选"><button type="button" aria-pressed={!tag} onClick={() => onTag('')}>全部标签</button>{visible.map(item => <button type="button" key={item.tag} aria-pressed={tag === item.tag} onClick={() => onTag(tag === item.tag ? '' : item.tag)}>#{item.tag}<small>{item.count}</small></button>)}<button type="button" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded(value => !value)}>{expanded ? '收起标签' : '更多标签'}</button></div>
    <div id={panelId} hidden={!expanded}><label className="tag-search">查找标签<input aria-label="查找标签" placeholder={`搜索 ${tags.length} 个标签…`} value={query} onChange={event => setQuery(event.target.value)}/></label><p className="tag-search-note">{matches.length ? `显示 ${Math.min(matches.length, 24)} / ${matches.length} 个标签，可输入关键词缩小范围。` : '没有匹配的标签，试试其他关键词。'}</p></div>
    <div className="discovery-active" role="status"><span>{count} 个匹配组件{favoritesOnly ? ' · 本机收藏' : ''}</span>{tag && <button type="button" onClick={() => onTag('')} aria-label={`清除标签 ${tag}`}>#{tag}<X size={12}/></button>}{favoritesOnly && <button type="button" onClick={onFavorites}>退出收藏筛选<X size={12}/></button>}</div>
  </div>;
}
