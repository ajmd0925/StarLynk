// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function SoftLift({title='轻一点，刚刚好',dark=false,className = '',description='好的设计，藏在细节里。'} = {}) {

  return <div className={`ui-card-04 ${className}`}>
    <div className={`soft-card ${dark?"dark":""}`} tabIndex={0}><div className="soft-icon">◇</div><h3>{title}</h3><p>{description}</p></div>
    <style>{`.ui-card-04{position:relative;display:grid;place-items:center;width:100%;height:100%;font-family:ui-sans-serif,system-ui,sans-serif;color:inherit;box-sizing:border-box} .ui-card-04 *{box-sizing:border-box} .ui-card-04 button,.ui-card-04 input{font:inherit} .ui-card-04 button{cursor:pointer} .ui-card-04 button:disabled{opacity:.45;cursor:not-allowed} .ui-card-04 :focus-visible{outline:2px solid #E86AFD;outline-offset:5px}
.ui-card-04 .soft-card{width:min(300px,85%);padding:24px;border-radius:16px;background:#fff;color:#2A1450;box-shadow:0 2px 4px #5A1FFB08;transition:transform .2s,box-shadow .2s}.ui-card-04 .soft-card.dark{background:#38205c;color:white}.ui-card-04 .soft-card:hover,.ui-card-04 .soft-card:focus-visible{transform:translateY(-6px);box-shadow:0 18px 36px #5A1FFB22,0 8px 18px #E86AFD15}.ui-card-04 .soft-card:active{transform:translateY(-1px)}.ui-card-04 .soft-icon{color:#A54BF8;font-size:28px}.ui-card-04 h3{font-size:17px;margin:18px 0 8px}.ui-card-04 p{font-size:12px;opacity:.6;margin:0}
@media(prefers-reduced-motion:reduce){.ui-card-04 *,.ui-card-04 *::before,.ui-card-04 *::after{animation:none!important;transition:none!important}.ui-card-04 .soft-card{transform:none!important}}.ui-card-04 .soft-card p{opacity:.8}@media(prefers-reduced-motion:reduce){.ui-card-04,.ui-card-04::before,.ui-card-04::after,.ui-card-04 *,.ui-card-04 *::before,.ui-card-04 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
