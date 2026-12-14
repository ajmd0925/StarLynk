import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Code2, RotateCcw, Sun, Moon, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';
import { catalog } from '../data/catalog';
import prompts from 'virtual:catalog-prompts';
import { useColorScheme } from '../components/layout/ColorSchemeContext';
import { backgroundPalettes, paletteCssVars } from '../data/backgroundPalettes';
import { rewriteBackgroundPrompt, rewriteBackgroundSource } from '../utils/backgroundPaletteText';
import { createLiveExport, getPropConsoleModel } from '../utils/propConsole';
import { EXPORT_FORMATS } from '../utils/exportFormats';
import FavoriteButton from '../components/discovery/FavoriteButton';
import { catalogTagUrl } from '../utils/tags';
import { getRelatedItems } from '../utils/related';
import { createPreviewCallbacks } from '../utils/propDemos';
import PropConsole from '../components/detail/PropConsole';

// This module and its prompts are only requested when the detail route renders.
const detailCatalog = catalog.map(item => ({ ...item, prompt: prompts[item.id] }));

async function copyText(text) {
  if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return;}
  const area=document.createElement('textarea');area.value=text;area.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();if(!ok)throw new Error('copy failed');
}
export default function DetailPage() {
  const {id}=useParams();
  const item=detailCatalog.find(x=>x.id===id);
  const {scheme}=useColorScheme();
  const [stageSelection,setStageSelection]=useState(null),[replay,setReplay]=useState(0),[feedback,setFeedback]=useState(''),[error,setError]=useState(false),[tab,setTab]=useState('prompt'),[expanded,setExpanded]=useState(false);
  const [multiple,setMultiple]=useState(false),[callbackEvent,setCallbackEvent]=useState(null);
  const [exportFormat,setExportFormat]=useState('jsx');
  const selectedFormat=EXPORT_FORMATS.find(option=>option.id===exportFormat);
  const timer=useRef();
  const [loadedSource,setLoadedSource]=useState(null);
  const [paletteSelection,setPaletteSelection]=useState(null);
  const [knobState,setKnobState]=useState(null),[resetKey,setResetKey]=useState(0);
  const background=item?.category==='背景';
  const dark=stageSelection?.id===id && (background || stageSelection.scheme===scheme)
    ? stageSelection.dark : !background && scheme==='black';
  const setDark=dark=>setStageSelection({id,scheme,dark});
  useEffect(()=>{if(!background)setStageSelection(null);},[scheme]);
  const source=loadedSource?.id===id?loadedSource.text:'源码准备中…';
  const sourceReady=loadedSource?.id===id&&!loadedSource.error;
  const model=useMemo(()=>sourceReady?getPropConsoleModel(source,id):null,[source,sourceReady,id]);
  const previewCallbacks=useMemo(()=>createPreviewCallbacks(model,event=>setCallbackEvent({id,...event})),[model,id]);
  const knobValues=useMemo(()=>knobState?.id===id?{...model?.defaults,...knobState.values}:model?.defaults,[knobState,id,model]);
  const knobPaletteIndex=backgroundPalettes.findIndex(option=>option.label===knobValues?.palette);
  const paletteIndex=knobPaletteIndex>=0?knobPaletteIndex:paletteSelection?.id===id?paletteSelection.index:(Number(id.split('-')[1])-1)%backgroundPalettes.length;
  const palette=background?backgroundPalettes[paletteIndex]:null;
  const snapshot=useMemo(()=>model?createLiveExport({source,item,model,knobValues,dark,
    prompt:palette?rewriteBackgroundPrompt(item.prompt,palette):item.prompt,
    paletteRewriter:palette?s=>rewriteBackgroundSource(s,palette):undefined}):null,[source,item,model,knobValues,dark,palette]);
  const displayPrompt=snapshot?.generatedPrompt || item?.prompt;
  const displaySource=snapshot?.exports[exportFormat] || source;
  const usageSnippet=snapshot?.usageByFormat[exportFormat] || '';
  const previewKey=model?.controls.filter(c=>c.remount).map(c=>JSON.stringify(knobValues[c.name])).join('|') || '';
  function changeKnob(name,value){
    const values={...knobValues,[name]:value};
    for(const control of model?.controls || []){
      if(control.optionsFrom===name && values[control.name]!==undefined && !value.includes(values[control.name])) values[control.name]=undefined;
    }
    setKnobState({id,values});
    if(background && name==='palette'){
      const index=backgroundPalettes.findIndex(option=>option.label===value);
      if(index>=0)setPaletteSelection({id,index});
    }
    setFeedback('');
  }
  function resetKnobs(){
    setKnobState({id,values:{...model.defaults}});
    setPaletteSelection(null);
    const darkProp=model.api.props.find(p=>p.name==='dark');
    if(darkProp)setDark(darkProp.defaultValue==='true');
    setCallbackEvent(null);
    setResetKey(v=>v+1);setReplay(v=>v+1);setFeedback('');
  }
  async function retrySource(){try{const text=await item.loadSource();setLoadedSource({id:item.id,text});}catch{setLoadedSource({id:item.id,text:'源码暂时无法加载，请重试。',error:true});}}
  useEffect(()=>{
    if (!item) return;
    let active=true;
    item.loadSource().then(text=>{if(active)setLoadedSource({id:item.id,text});})
      .catch(()=>{if(active)setLoadedSource({id:item.id,text:'源码暂时无法加载，请点击复制源码重试。',error:true});});
    return()=>{active=false;};
  },[item]);
  useEffect(()=>{if(item){document.title=`${item.name} · StarLynk`;}setStageSelection(null);setMultiple(false);setCallbackEvent(null);setKnobState(null);setResetKey(0);setReplay(0);setExportFormat('jsx');setFeedback('');setError(false);setExpanded(false);window.scrollTo(0,0);return()=>clearTimeout(timer.current);},[id]);
  if(!item)return <main id="main-content" tabIndex={-1} className="not-found"><h1>这个组件还没到这里</h1><Link to="/">返回组件库 <ArrowRight size={16}/></Link></main>;
  const Component=item.Component;
  const related=getRelatedItems(item,catalog,3);
  async function copy(type) {
    try {
      let current=snapshot;
      if(!current){
        const raw=await item.loadSource();
        setLoadedSource({id:item.id,text:raw});
        const nextModel=getPropConsoleModel(raw,item.id);
        current=createLiveExport({source:raw,item,model:nextModel,knobValues:nextModel.defaults,dark,
          prompt:palette?rewriteBackgroundPrompt(item.prompt,palette):item.prompt,
          paletteRewriter:palette?s=>rewriteBackgroundSource(s,palette):undefined});
      }
      await copyText(type==='source'?current.exports[exportFormat]:current.generatedPrompt);
      setError(false);setFeedback(type);clearTimeout(timer.current);
      timer.current=setTimeout(()=>setFeedback(''),2400);
    } catch {setError(true);setExpanded(true);setTab(type);}
  }
  return <main id="main-content" tabIndex={-1} className="detail-page"><div className="detail-container"><Link to="/#catalog" className="back-link"><ArrowLeft size={15}/> 返回组件库</Link><div className="detail-heading"><div><div className="detail-meta"><span>{item.category}</span><span>{item.id.toUpperCase()}</span></div><h1>{item.name}<span>。</span></h1><div className="detail-tags">{item.tags.map(tag=><Link key={tag} to={catalogTagUrl(tag)}>#{tag}</Link>)}</div></div><div className="detail-tools"><FavoriteButton item={item}/><div className="detail-stack"><Code2 size={18}/><span>React + Tailwind</span><span className="stack-dot"/> 即取即用</div></div></div>
    <section className="preview-panel" aria-label={`${item.name}实时预览`}><div className="preview-toolbar"><span className="live-label"><i/> 实时预览</span><div className="preview-controls"><button type="button" className="multi-toggle" aria-pressed={multiple} onClick={()=>setMultiple(value=>!value)}>多实例{multiple?' · 2':''}</button><div className="stage-toggle" role="group" aria-label="舞台颜色"><button aria-label="浅色舞台" aria-pressed={!dark} className={!dark?'active':''} onClick={()=>setDark(false)}><Sun size={15}/><span>浅色</span></button><button aria-label="深色舞台" aria-pressed={dark} className={dark?'active':''} onClick={()=>setDark(true)}><Moon size={14}/><span>深色</span></button></div><span className="toolbar-divider"/><button className="replay-button" onClick={()=>setReplay(v=>v+1)}><RotateCcw size={14}/>重新播放</button></div></div><div className={`detail-stage ${dark?'stage-dark':'stage-light'} ${background?'stage-background full-background':''} ${multiple?'multi-instance':''}`}><div className="stage-coordinate top-left"/><div className="stage-coordinate bottom-right"/><div className="detail-stage-inner" style={palette?paletteCssVars(palette.colors):undefined}>{multiple ? [0,1].map(index=><div className="preview-instance" key={index} role="group" aria-label={`预览实例 ${index+1}`}><span className="instance-label">实例 {index+1}</span><Component key={`${id}-${replay}-${previewKey}`} {...knobValues} {...previewCallbacks} dark={dark} replay={replay}/></div>) : <Component key={`${id}-${replay}-${previewKey}`} {...knobValues} {...previewCallbacks} dark={dark} replay={replay}/>}</div>{background&&<div className="background-palette" role="group" aria-label="背景配色">{backgroundPalettes.map((option,index)=><button key={option.label} type="button" aria-label={option.label} aria-pressed={paletteIndex===index} title={option.label} style={{'--swatch':`linear-gradient(135deg,${option.colors[0]},${option.colors[3]} 55%,${option.colors[5]})`}} onClick={()=>{setPaletteSelection({id,index});changeKnob('palette',option.label);setFeedback('');clearTimeout(timer.current);}}>{paletteIndex===index&&<Check size={10} strokeWidth={3}/>}</button>)}</div>}<span className="stage-note">{item.category==='背景'?'全幅背景 · 自动循环':'移动指针、点击或聚焦，感受交互细节'}</span></div>{Object.keys(previewCallbacks).length>0&&<div className="callback-demo"><div><strong>回调演示</strong><span>{Object.keys(previewCallbacks).join(' / ')} · 在上方预览中交互</span><button type="button" onClick={()=>setCallbackEvent(null)}>清除记录</button></div><p role="status" aria-live="polite">{callbackEvent?.id===id?`已触发 ${callbackEvent.name} · ${callbackEvent.payload}`:'等待交互…'}</p><small>仅记录本页演示；导出保留原签名，回调由接入方提供。</small></div>}<PropConsole background={background} key={id} model={model} values={knobValues} onChange={changeKnob} onReset={resetKnobs} resetKey={resetKey} sourceError={loadedSource?.id===id&&loadedSource.error} onRetry={retrySource}/></section>
    <div className="detail-actions"><div className="license-line"><ShieldCheck size={17}/><span>MIT 许可 · 本站原创 <small>可用于商业项目</small></span></div><div className="copy-actions"><div className="export-format-selector" role="group" aria-label="导出格式">{EXPORT_FORMATS.map(option=><button key={option.id} type="button" aria-pressed={exportFormat===option.id} onClick={()=>{setExportFormat(option.id);setFeedback('');clearTimeout(timer.current);}}>{option.label}</button>)}</div><button className="copy-prompt" onClick={()=>copy('prompt')}>{feedback==='prompt'?<Check size={16}/>:<Sparkles size={16}/>}<span>{feedback==='prompt'?'提示词已复制':'复制提示词'}</span></button><button title={`复制完整 ${selectedFormat.label} 文件，含 MIT 许可${exportFormat==='html'?'（静态快照）':'与用法'}`} className="copy-source" onClick={()=>copy('source')}>{feedback==='source'?<Check size={16}/>:<Copy size={16}/>}<span>{feedback==='source'?`${selectedFormat.badge} 已复制`:'复制源码'}</span><ArrowUpRight size={15}/></button></div></div><p className="sr-only" role="status" aria-live="polite">{feedback?`${feedback==='prompt'?'提示词':selectedFormat.label}复制成功`:''}</p>{error&&<p className="copy-error" role="alert">浏览器未允许写入剪贴板。下方已展开正文，请选中内容手动复制。</p>}
    <section className="install-guide" aria-label="接入项目"><div className="install-guide-header"><h2 className="title-3">复制就能用</h2><p className="caption-2">{exportFormat==='html'?'静态 HTML+CSS 快照，交互状态按当前参数展开；完整交互请用 JSX/TSX。':`一键获得完整 ${selectedFormat.label}，文件头含用法、默认参数与 MIT 许可。`}</p></div><ol className="install-steps caption-2"><li>复制源码</li><li>保存为 <code>{`${id}.${selectedFormat.ext}`}</code></li><li>{exportFormat==='html'?'浏览器直接打开，或将样式与结构粘贴到页面':`在 React + Tailwind${exportFormat==='tsx'?' + TypeScript':''} 项目中引入`}</li></ol><pre className="install-snippet caption-2" aria-label="接入示例" tabIndex={0}>{usageSnippet||'源码加载后显示用法…'}</pre></section>
    <section className="source-disclosure"><div className="disclosure-header"><div className="content-tabs"><button className={tab==='prompt'?'active':''} onClick={()=>{setTab('prompt');setExpanded(true);}}>提示词</button><button className={tab==='source'?'active':''} onClick={()=>{setTab('source');setExpanded(true);}}>组件源码 <span>{selectedFormat.badge}</span></button></div><button className="expand-button" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?'收起':'展开查看'}<ChevronDown size={15} style={{transform:expanded?'rotate(180deg)':''}}/></button></div>{expanded?<pre tabIndex={0} className="source-content">{tab==='prompt'?displayPrompt:displaySource}</pre>:<p className="disclosure-hint">{tab==='prompt'?'把完整提示词交给 AI，继续创造你的版本。':exportFormat==='html'?'静态 HTML+CSS，含所需样式；React 交互不会运行。':`独立 ${selectedFormat.label} 组件，含所需样式。放入 React + Tailwind${exportFormat==='tsx'?' + TypeScript':''} 项目即可使用。`}</p>}</section>
    <section className="related-section"><div className="related-heading"><h2>同样值得试试</h2><Link to={`/?category=${encodeURIComponent(item.category)}#catalog`}>更多{item.category}<ArrowUpRight size={14}/></Link></div><div className="related-links">{related.map(({item:x,sharedTags})=><Link key={x.id} to={`/component/${x.id}`}><span><small>{x.category}</small>{x.name}<small className="related-reason">{sharedTags.length?`共同标签：${sharedTags.map(tag=>'#'+tag).join(' · ')}`:'相同分类'}</small></span><ArrowUpRight size={19}/></Link>)}</div></section>
  </div></main>;
}
