import { Component, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';

const DetailPage = lazy(() => import('../../pages/DetailPage'));

class DetailLoadBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <main id="main-content" tabIndex={-1} className="detail-page"><div className="detail-container route-status">
        <div role="alert"><h1>详情暂时无法加载</h1><p>请检查网络连接，然后重新加载。</p></div>
        <button type="button" onClick={() => window.location.reload()}>重新加载</button>
        <Link to="/">返回组件库</Link>
      </div></main>;
    }
    return this.props.children;
  }
}

export default function DetailRoute() {
  return <DetailLoadBoundary><Suspense fallback={
    <main id="main-content" tabIndex={-1} className="detail-page"><div className="detail-container route-status" role="status" aria-live="polite">
      <h1>正在准备组件…</h1><p>预览、提示词与源码即将就绪。</p>
    </div></main>
  }><DetailPage/></Suspense></DetailLoadBoundary>;
}
