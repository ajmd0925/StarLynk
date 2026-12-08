import { Grid2X2, MousePointer2, Type, Blend, PanelsTopLeft, LoaderCircle, SlidersHorizontal, Blocks } from 'lucide-react';
import { categories } from '../../data/catalog';
const icons = [Grid2X2, MousePointer2, Type, Blend, PanelsTopLeft, LoaderCircle, SlidersHorizontal, Blocks];
export default function CategoryBar({ selected, onSelect, count }) {
  return <div className="category-wrap"><div className="category-inner"><nav className="categories" aria-label="组件分类">{categories.map((category,i)=> {const Icon=icons[i]; return <button key={category} aria-pressed={selected===category} className={selected===category?'active':''} onClick={()=>onSelect(category)}><Icon size={15}/>{category}{category==='全部'&&<span>300</span>}</button>;})}</nav><span className="category-count">{count} 个组件</span></div></div>;
}
