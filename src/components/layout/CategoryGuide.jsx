import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { catalog, categories } from '../../data/catalog';

const descriptions = {
  按钮: '按压、流光、长按蓄力与切换效果，为操作入口提供反馈。',
  文字: '逐字入场、扫光标题、数字变化与环形排字，呈现标题和重点文案。',
  背景: '渐变、网格、光斑与涟漪，为页面或区块营造动态氛围。',
  卡片: '倾斜、揭层、层叠与翻面，展示图文、清单和数据信息。',
  加载: '环形、点阵、骨架屏与进度动效，表达等待和加载状态。',
  交互: '开关、滑杆、提示、折叠与指针反馈，探索细节交互。',
  组件: '搜索、通知、步骤、标签、分页与表单，组合常见界面功能。',
};

export default function CategoryGuide() {
  function scrollToCatalog() {
    // The hash may already be #catalog after a previous category visit.
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'auto' });
  }

  return <section className="category-guide" aria-labelledby="category-guide-title">
    <div className="category-guide-heading">
      <h2 id="category-guide-title">组件分类说明</h2>
      <p>从一个用途出发，找到适合你的组件。选择分类即可前往目录。</p>
    </div>
    <ul className="category-guide-list">
      {categories.filter(category => category !== '全部').map(category => <li key={category}>
        <Link to={`/?category=${encodeURIComponent(category)}#catalog`} onClick={scrollToCatalog}>
          <div className="category-guide-label"><h3>{category}</h3><span>{catalog.filter(item => item.category === category).length} 个</span><ArrowUpRight size={15} aria-hidden="true"/></div>
          <p>{descriptions[category]}</p>
        </Link>
      </li>)}
    </ul>
  </section>;
}
