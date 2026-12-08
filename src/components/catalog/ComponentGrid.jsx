import { SearchX, ArrowRight } from 'lucide-react';
import ComponentCard from './ComponentCard';
export default function ComponentGrid({ items, reset }) {
  return items.length ? <div className="component-grid">{items.map(item=><ComponentCard key={item.id} item={item}/>)}</div> : <div className="empty-state"><SearchX size={36} strokeWidth={1}/><h3>还没有找到这个灵感</h3><p>换一个名称或标签试试。</p><button onClick={reset}>查看全部组件 <ArrowRight size={15}/></button></div>;
}
