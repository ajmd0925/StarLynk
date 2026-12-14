import FavoriteButton from '../discovery/FavoriteButton';
import { catalogTagUrl } from '../../utils/tags';
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { backgroundPalettes, paletteCssVars } from '../../data/backgroundPalettes';
import { useColorScheme } from '../layout/ColorSchemeContext';
// Only one-shot entrances use the complete-exit / 20%-entry replay boundary.
const entranceIds = new Set([
  'txt-02', 'txt-04', 'txt-07', 'txt-08', 'txt-10', 'txt-12', 'txt-14', 'txt-18',
  'txt-21', 'txt-22', 'txt-23', 'txt-24', 'txt-25', 'txt-26', 'txt-27', 'txt-28', 'txt-29', 'txt-30', 'txt-31', 'txt-32', 'txt-33', 'txt-34', 'txt-44', 'txt-45', 'txt-46', 'txt-47', 'txt-48',
]);
// Reset local selections and replay one-shot feedback in the new interaction demos.
const replayableInteractionIds = new Set([
  'int-01', 'int-02', 'int-03',
  'int-21', 'int-22', 'int-23', 'int-24', 'int-25',
  'int-26', 'int-27', 'int-28', 'int-29', 'int-30',
  'int-31', 'int-32', 'int-33', 'int-34', 'int-35',
  'int-36', 'int-37', 'int-38', 'int-39', 'int-40',
  'int-41', 'int-42', 'int-43', 'int-44', 'int-45',
]);
export default function ComponentCard({ item }) {
  const { scheme } = useColorScheme();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const ref = useRef();
  const entrance = entranceIds.has(item.id);
  const background = item.category === '背景';
  const replayable = entrance || item.category === '加载' || replayableInteractionIds.has(item.id);
  const [paletteIndex, setPaletteIndex] = useState(() => (Number(item.id.split('-')[1]) - 1) % backgroundPalettes.length);
  const [replay,setReplay]=useState(0);
  const [visible,setVisible]=useState(false);
  // Load non-entrance previews near the viewport, then retain their local state.
  const [visited,setVisited]=useState(false);
  useEffect(()=>{
    if (entrance) return;
    const observer = new IntersectionObserver(entries=>{
      if (entries.some(entry=>entry.isIntersecting)) {
        setVisited(true);
        observer.disconnect();
      }
    },{rootMargin:'350px'});
    observer.observe(ref.current);
    return ()=>observer.disconnect();
  },[entrance]);
  useEffect(()=>{
    if (!entrance) return;
    let inside = false;
    const observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!inside && entry.intersectionRatio >= .2) {
          inside = true;
          setReplay(value=>value+1);
          setVisible(true);
        } else if (inside && entry.intersectionRatio === 0) {
          // Only a complete exit rearms the entrance; threshold jitter keeps the same preview.
          inside = false;
          setVisible(false);
        }
      }
    },{threshold:[0,.2]});
    observer.observe(ref.current);
    return ()=>observer.disconnect();
  },[entrance]);
  const Component = item.Component;
  const palette = backgroundPalettes[paletteIndex];
  const previewColors = background ? paletteCssVars(palette.colors) : undefined;
  return <article ref={ref} className="component-card" data-component={item.id}>
    <div className={`card-stage ${background?'stage-background ':''}category-${item.category}`} onClick={e=>{if(!e.target.closest('button,input,label,[tabindex],a'))navigate(`/component/${item.id}`);}}>
      <div className="card-stage-inner" style={previewColors}>{(entrance ? visible : visited) && <Component palette={background ? palette.label : undefined} key={replay} dark={!background && scheme==='black'} replay={replay} />}</div>
      {replayable && <button type="button" className="preview-replay" aria-label="重放" title="重放" onClick={e=>{e.stopPropagation();setReplay(value=>value+1);}}><RotateCcw size={14}/></button>}
      {background && <div className="background-palette" role="group" aria-label="背景配色" onClick={e=>e.stopPropagation()}>
        {backgroundPalettes.map((option, index) => <button key={option.label} type="button" aria-label={option.label} aria-pressed={paletteIndex===index} title={option.label} style={{'--swatch':`linear-gradient(135deg,${option.colors[0]},${option.colors[3]} 55%,${option.colors[5]})`}} onClick={()=>setPaletteIndex(index)}>{paletteIndex===index && <Check size={10} strokeWidth={3}/>}</button>)}
      </div>}
      <Link to={`/component/${item.id}`} className="preview-open" aria-label={`查看${item.name}详情`}><ArrowUpRight size={16}/></Link>
    </div>
    <div className="card-footer"><FavoriteButton item={item} compact/><Link to={`/component/${item.id}`} className="card-caption"><h3>{item.name}</h3><span className="card-category">{item.category}</span><ArrowUpRight className="card-arrow" size={15}/></Link></div>
    <div className="card-tags" aria-label={`${item.name}标签`}>{item.tags.slice(0,3).map(tag=><Link key={tag} to={catalogTagUrl(tag,params)}>#{tag}</Link>)}</div>
  </article>;
}
