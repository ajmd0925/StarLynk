import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import TopBar from './components/layout/TopBar';
import HomePage from './pages/HomePage';
import DetailRoute from './components/layout/DetailRoute';
import PageBackground from './components/hero/HeroBackground';
import { ColorSchemeProvider } from './components/layout/ColorSchemeContext';
const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage'));
function ScrollToHash(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'auto'}));}else window.scrollTo(0,0);},[pathname,hash]);return null;}
function Footer(){return <footer className="site-footer"><Link to="/" className="footer-brand">StarLynk<span>让灵感，落在界面上。</span></Link><span className="footer-license">312 个原创组件 · <a href="https://github.com/ajmd0925/StarLynk/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT 开源许可</a></span><Link to="/design" className="design-footer-link">设计体系</Link><a href="#" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}}>回到顶部 <ArrowUpRight size={14}/></a></footer>;}
function SkipLink(){
  function skip(event){
    event.preventDefault();
    // Keep the current hash so ScrollToHash cannot override the skip destination.
    const main=document.getElementById('main-content');
    main?.focus({preventScroll:true});
    main?.scrollIntoView({behavior:'instant'});
  }
  return <a className="skip-link" href="#main-content" onClick={skip}>跳到主要内容</a>;
}
function SiteLayout(){return <><SkipLink/><ScrollToHash/><PageBackground/><TopBar/><Routes><Route path="/" element={<HomePage/>}/><Route path="/design" element={<Suspense fallback={<main id="main-content" tabIndex={-1} className="design-page"><p role="status">设计体系加载中…</p></main>}><DesignSystemPage/></Suspense>}/><Route path="/component/:id" element={<DetailRoute/>}/><Route path="*" element={<main id="main-content" tabIndex={-1} className="not-found"><h1>这里暂时没有内容</h1><Link to="/">返回组件库</Link></main>}/></Routes><Footer/></>;}
export default function App(){return <BrowserRouter><ColorSchemeProvider><SiteLayout/></ColorSchemeProvider></BrowserRouter>;}
