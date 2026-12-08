import { ArrowUpRight, Eye, Copy, Sparkles } from 'lucide-react';
export default function AboutSection() {
  return <section id="about" className="about-section"><div className="about-title"><span className="eyebrow">从灵感到你的项目</span><h2>让好设计，更容易发生。</h2><p>一些认真做好的小组件。看见效果，带走灵感，<br className="desktop-break"/>也把代码带进你的下一个作品。</p><a href="#catalog">挑一个喜欢的组件 <ArrowUpRight size={17}/></a></div><div className="about-steps">{[{Icon:Eye,title:'先看效果',text:'直接交互，感受每一处细节。'},{Icon:Sparkles,title:'复制提示词',text:'交给 AI，改成你的想法。'},{Icon:Copy,title:'带走源码',text:'React + Tailwind，复制即可使用。'}].map(({Icon,title,text},i)=><div key={title}><span className="about-step-icon"><Icon size={21}/></span><div><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>;
}
