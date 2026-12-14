import { Heart } from 'lucide-react';
import { useFavorites } from '../../hooks/useFavorites.js';

export default function FavoriteButton({ item, compact = false }) {
  const { favorites, toggleFavorite } = useFavorites();
  const active = favorites.includes(item.id);
  return <button type="button" className={`favorite-button ${compact ? 'favorite-compact' : ''}`} aria-pressed={active} aria-label={`${active ? '取消收藏' : '收藏'}${item.name}`} title={active ? '取消收藏' : '收藏到本机'} onClick={() => toggleFavorite(item.id)}><Heart size={16} fill={active ? 'currentColor' : 'none'}/>{!compact && <span>{active ? '已收藏' : '收藏到本机'}</span>}</button>;
}
