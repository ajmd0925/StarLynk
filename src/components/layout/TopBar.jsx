import { Search, X, Command, Check } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { schemes, useColorScheme } from './ColorSchemeContext';
export default function TopBar() {
  const {scheme,setScheme} = useColorScheme();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const search = useRef();
  const value = params.get('q') || '';
  useEffect(() => {
    const listener = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.current?.focus(); } };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);
  function change(q) {
    // Router transitions may not have rendered the latest category selection yet.
    // Read the committed URL so typing cannot restore a stale filter.
    const location = window.location;
    if (location.pathname !== '/') navigate(`/?q=${encodeURIComponent(q)}#catalog`);
    else { const next = new URLSearchParams(location.search); q ? next.set('q', q) : next.delete('q'); navigate({ search: next.toString(), hash: location.hash }, { replace: true, preventScrollReset: true }); if (q) document.getElementById('catalog')?.scrollIntoView({ behavior: 'auto' }); }
  }
  return <header className="topbar"><div className="topbar-inner">
    <Link to="/" className="brand" aria-label="StarLynk首页"><span className="brand-mark" aria-hidden="true"><i/><i/><i/><i/></span><span>StarLynk</span></Link>
    <label className="site-search"><Search size={16}/><input ref={search} aria-label="搜索组件名称或标签" placeholder="搜索组件或标签…" value={value} onChange={e=>change(e.target.value)}/>{value ? <button onClick={()=>change('')} aria-label="清空搜索"><X size={15}/></button> : <kbd><Command size={10}/> K</kbd>}</label>
    <span className="topbar-note"><span/> 为灵感，留一个入口</span>
    <div className="scheme-switcher" role="group" aria-label="配色方案">
      <span className="scheme-label" aria-hidden="true">调色盘</span>
      {schemes.map(item=><button key={item.id} type="button" className="scheme-option" aria-label={item.label} aria-pressed={scheme===item.id} title={item.label} onClick={()=>setScheme(item.id)}>
        <span className="scheme-swatch" style={{background:item.color}} aria-hidden="true">{scheme===item.id&&<Check size={12} strokeWidth={3}/>}</span>
      </button>)}
    </div>
  </div></header>;
}
