// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SkeletonShimmer({dark=false,className = '',label='加载中'} = {}) {

  return <div className={`ui-load-04 ${className}`}>
    <div aria-busy="true" className={`skeleton ${dark?"dark":""}`} role="status" aria-label={label}><div className="sk-top"><i className="avatar"/><div className="sk-text"><i/><i/></div></div><i className="sk-image"/></div>
    <style>{`.ui-load-04{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-load-04 *{box-sizing:border-box} .ui-load-04 button,.ui-load-04 input{font:inherit} .ui-load-04 button{cursor:pointer} .ui-load-04 button:disabled{opacity:.45;cursor:not-allowed} .ui-load-04 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-load-04 .skeleton{width:min(300px,82%);--sk:#e7dff1}.ui-load-04 .skeleton.dark{--sk:#523770}.ui-load-04 .sk-top{display:flex;gap:12px;align-items:center;margin-bottom:16px}.ui-load-04 i{display:block;position:relative;overflow:hidden;background:var(--sk);border-radius:7px}.ui-load-04 i::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#ffffff55,transparent);transform:translateX(-100%);animation:ui-skeleton 1.4s linear infinite}.ui-load-04 .avatar{width:38px;height:38px;border-radius:50%;flex-shrink:0}.ui-load-04 .sk-text{flex:1}.ui-load-04 .sk-text i{height:9px;margin:7px 0;width:85%}.ui-load-04 .sk-text i+ i{width:56%}.ui-load-04 .sk-image{height:72px}@keyframes ui-skeleton{to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){.ui-load-04 *,.ui-load-04 *::before,.ui-load-04 *::after{animation:none!important;transition:none!important}}@media(prefers-reduced-motion:reduce){.ui-load-04,.ui-load-04::before,.ui-load-04::after,.ui-load-04 *,.ui-load-04 *::before,.ui-load-04 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
