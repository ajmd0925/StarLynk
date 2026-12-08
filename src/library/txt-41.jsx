// MIT · Copyright (c) 2026 StarLynk · 本站原创

export default function EditorialInitial({ title = '星光总在路上', dark = true } = {}) {
  const chars = Array.from(title);
  return <div className="ui-txt-41 grid place-items-center w-full h-full" style={{ '--sl-ink': dark ? 'color-mix(in srgb,var(--color-1,#FCAEFB) 12%,#fff5ff)' : 'color-mix(in srgb,var(--color-6,#430FC9) 18%,#30203f)', '--sl-light': dark ? 'var(--color-1,#FCAEFB)' : 'color-mix(in srgb,var(--color-6,#430FC9) 60%,#30203f)', '--sl-accent': dark ? 'color-mix(in srgb,var(--color-3,#C481FB) 70%,#fff5ff)' : 'color-mix(in srgb,var(--color-4,#A54BF8) 65%,#30203f)', '--sl-muted': dark ? '#d1bddb' : '#6d577a', '--sl-paper': dark ? '#30203f' : '#fff8ff' }}>
    <div className="sl-editorial"><span className="sl-initial" aria-hidden="true">{chars[0]}</span><div><p className="sl-issue">星联小刊 / 第一期</p><h2><span className="sl-sr">{chars[0]}</span>{chars.slice(1).join('')}</h2><p className="sl-copy">为每一个微小的发现<br/>留下一页明亮的注脚</p></div></div>
    <style>{`
.ui-txt-41{--sl-light:var(--color-1,#FCAEFB);--sl-accent:var(--color-3,#C481FB);--sl-deep:var(--color-6,#430FC9);position:relative;min-width:0;padding:18px;box-sizing:border-box;color:var(--sl-ink);font-family:ui-sans-serif,system-ui,sans-serif}
.ui-txt-41 *,.ui-txt-41 *::before,.ui-txt-41 *::after{box-sizing:border-box}
.ui-txt-41 h2,.ui-txt-41 p{margin:0}
.ui-txt-41 h2{font-size:clamp(23px,3vw,38px);font-weight:750;line-height:1.5;overflow-wrap:anywhere;text-wrap:balance}
.ui-txt-41 .sl-composition{width:100%;max-width:360px;text-align:center;min-width:0}
.ui-txt-41 .sl-note{margin-top:16px;font-size:10px;letter-spacing:.15em;color:var(--sl-muted);line-height:1.7}
.ui-txt-41 :focus-visible{outline:2px solid var(--sl-accent);outline-offset:7px}
.ui-txt-41 .sl-sr{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ui-txt-41 .sl-editorial{display:flex;gap:17px;align-items:center;width:100%;max-width:350px;min-width:0}
.ui-txt-41 .sl-initial{font-family:ui-serif,'Songti SC',serif;font-size:clamp(76px,10vw,116px);font-weight:400;line-height:1;color:transparent;-webkit-text-stroke:1px var(--sl-accent);flex-shrink:0}
.ui-txt-41 .sl-editorial>div{min-width:0;border-left:1px solid color-mix(in srgb,var(--sl-accent) 50%,transparent);padding-left:16px}
.ui-txt-41 .sl-issue{font-size:8px;letter-spacing:.13em;color:var(--sl-muted);margin-bottom:10px}
.ui-txt-41 h2{font-size:clamp(21px,2.6vw,29px);font-family:ui-serif,'Songti SC',serif;font-weight:550}
.ui-txt-41 .sl-copy{font-size:9px;line-height:1.9;color:var(--sl-muted);margin-top:12px}
.ui-txt-41 .sl-issue{font-size:10px;line-height:1.7} .ui-txt-41 .sl-copy{font-size:11px;line-height:1.8} .ui-txt-41 .sl-initial{font-size:clamp(64px,10vw,100px)}
@media(prefers-reduced-motion:reduce){
.ui-txt-41,.ui-txt-41 *,.ui-txt-41 *::before,.ui-txt-41 *::after{animation:none!important;transition:none!important}
.ui-txt-41 [data-sl-motion]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}

}
@media(prefers-reduced-motion:reduce){.ui-txt-41,.ui-txt-41::before,.ui-txt-41::after,.ui-txt-41 *,.ui-txt-41 *::before,.ui-txt-41 *::after{animation:none!important;transition:none!important}}`}</style>
  </div>;
}
