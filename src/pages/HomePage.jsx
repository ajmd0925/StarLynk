import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import TagFilter from '../components/discovery/TagFilter';
import { useFavorites } from '../hooks/useFavorites';
import { filterCatalog } from '../utils/tags';
import CategoryBar from '../components/layout/CategoryBar';
import ComponentGrid from '../components/catalog/ComponentGrid';
import AboutSection from '../components/layout/AboutSection';
import CategoryGuide from '../components/layout/CategoryGuide';
import { displayCatalog, categories } from '../data/catalog';
export default function HomePage() {
  const [params,setParams]=useSearchParams();
  const selected=categories.includes(params.get('category'))?params.get('category'):'全部';
  const q=(params.get('q')||'').trim().toLocaleLowerCase();
  const tag=params.get('tag')||'', favoritesOnly=params.get('favorites')==='1';
  const {favorites}=useFavorites();
  const items=filterCatalog(displayCatalog,{category:selected,q,tag,favoritesOnly,favorites});
  function filter(name,value){const next=new URLSearchParams(params);value?next.set(name,value):next.delete(name);setParams(next,{replace:true,preventScrollReset:true});}
  useEffect(()=>{document.title='StarLynk · 星光落于按键之上，链路承载每一次相逢。';},[]);
  function select(category){const next=new URLSearchParams(params);category==='全部'?next.delete('category'):next.set('category',category);setParams(next,{replace:true,preventScrollReset:true});}
  return <main id="main-content" tabIndex={-1} className="home-page"><section className="hero"><div className="hero-content"><div className="welcome-pill"><span>欢迎</span><span className="pill-divider"> ｜ </span><span>浏览组件，复制即可使用</span></div><h1>星光落于按键之上，</h1><p className="hero-subtitle">链路承载每一次相逢。</p><div className="hero-actions"><a className="hero-primary" href="#catalog">开始浏览 <ArrowDown size={17}/></a><a className="hero-secondary" href="https://github.com/ajmd0925/StarLynk" target="_blank" rel="noopener noreferrer">前往GitHub <ArrowUpRight size={17}/></a></div></div><a href="#catalog" className="hero-scroll" aria-label="向下浏览组件"><span/><ArrowDown size={15}/></a><div className="hero-bottom"><span>小组件，大灵感。</span><span><Code2 size={13}/> 原创 · 开源 · 即取即用</span></div></section>
    <section id="catalog" className="catalog-section"><div className="catalog-heading"><div><span className="eyebrow">为下一次创造，准备好了</span><h2>发现一个好组件<span>。</span></h2></div><p>不止好看，还可以亲手试试。<br/><span>312 个原创组件，等待被你带走。</span></p></div><CategoryBar selected={selected} onSelect={select} count={items.length}/><div className="grid-container"><TagFilter tag={tag} onTag={value=>filter('tag',value)} favoritesOnly={favoritesOnly} onFavorites={()=>filter('favorites',favoritesOnly?'':'1')} favoriteCount={displayCatalog.filter(item=>favorites.includes(item.id)).length} count={items.length}/><ComponentGrid favoritesOnly={favoritesOnly} items={items} reset={()=>setParams({},{replace:true,preventScrollReset:true})}/>{items.length>0&&<div className="catalog-end"><span/><span>{q?`找到 ${items.length} 个相关组件`:'好用的灵感，会在这里继续生长。'}</span><span/></div>}</div></section><AboutSection/>
    <CategoryGuide/>
  </main>;
}
