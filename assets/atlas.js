(function(){
'use strict';
const atlasStyle="* {\n  box-sizing: border-box;\n}\n#atlas-screen {\n  --paper: light-dark(#fff, #192a34);\n  --text: light-dark(#142f3c, #f1f5f4);\n  --soft: light-dark(#516571, #c1d1d6);\n  --muted: light-dark(#60717b, #a6bbc3);\n  --stroke: light-dark(#dbe3e4, #344853);\n  --shade: light-dark(#eef3f3, #233a46);\n  --accent: light-dark(#086d61, #79ddc4);\n  --accentInk: light-dark(#fff, #102820);\n  --quiet: light-dark(#e3f2ee, #19463f);\n  --warn: light-dark(#794f11, #f5d399);\n  --warnbg: light-dark(#fcf1d9, #4e3b28);\n  --round: 17px;\n  --lift: 0 6px 24px light-dark(#12313f07, transparent);\n  --top: light-dark(#fdfefe, #172831);\n  --blank: light-dark(#ced6dc, #455969);\n}\n#atlas-screen {\n  font-size: 16px;\n  scroll-padding-top: 14px;\n}\n#atlas-screen {\n  margin: 0;\n  background: var(--bg);\n  color: var(--text);\n  font:\n    400 15px/1.45 system-ui,\n    -apple-system,\n    sans-serif;\n  font-variant-numeric: tabular-nums;\n  -webkit-text-size-adjust: 100%;\n  text-size-adjust: 100%;\n}\n[hidden] {\n  display: none !important;\n}\nh1,\nh2,\nh3,\nh4,\np,\nol,\nul,\nfigure,\nfigcaption {\n  margin: 0;\n}\nh1,\nh2,\nh3,\nh4,\nb,\nstrong {\n  font-weight: 600;\n}\nh1,\nh2,\nh3,\nh4 {\n  line-height: 1.16;\n  text-wrap: balance;\n}\n.atlas-title {\n  font-size: clamp(28px, 3vw, 40px);\n  letter-spacing: -0.036em;\n}\nh2 {\n  font-size: 22px;\n  letter-spacing: -0.024em;\n}\nh3 {\n  font-size: 18px;\n  letter-spacing: -0.01em;\n}\nh4 {\n  font-size: 15px;\n}\np {\n  max-width: min(76ch, var(--measure, 640px));\n  text-wrap: pretty;\n}\nbutton,\nselect,\ninput {\n  font: inherit;\n  color: inherit;\n  accent-color: var(--accent);\n}\nbutton,\nselect {\n  cursor: pointer;\n  touch-action: manipulation;\n}\nbutton,\na {\n  -webkit-tap-highlight-color: transparent;\n}\nbutton {\n  border: none;\n  background: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 38px;\n  border-radius: 10px;\n  font-weight: 500;\n  line-height: 1.28;\n  padding: 7px 12px;\n}\nbutton:disabled,\nselect:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\na {\n  color: var(--accent);\n  text-decoration-thickness: 1px;\n  text-underline-offset: 2px;\n}\n:focus-visible {\n  outline: 3px solid #2892dc;\n  outline-offset: 2px;\n}\ncanvas:focus-visible {\n  outline-offset: -3px;\n}\nselect,\ninput:not([type='checkbox'], [type='range']) {\n  padding: 7px 8px;\n  min-height: 40px;\n  background: var(--paper);\n  border: 1px solid var(--stroke);\n  border-radius: 9px;\n  min-width: 0;\n  max-width: 100%;\n  text-overflow: ellipsis;\n}\ninput[type='range'] {\n  width: 100%;\n  min-height: 32px;\n  cursor: pointer;\n  margin: 0;\n  padding: 0;\n}\nselect:focus {\n  border-color: var(--accent);\n}\n.icon {\n  width: 19px;\n  height: 19px;\n  flex-shrink: 0;\n  vertical-align: middle;\n}\n.icon-btn {\n  flex: none;\n  padding: 0;\n  width: 38px;\n  height: 38px;\n  color: var(--soft);\n}\n.icon-btn[aria-pressed='true'] {\n  color: var(--accent);\n  background: var(--quiet);\n}\n.sr {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n.wrap {\n  width: min(1420px, 100%);\n  margin: 0 auto;\n  padding-inline: clamp(16px, 3.8vw, 56px);\n}\n.mast {\n  background: var(--top);\n  border-bottom: 1px solid var(--stroke);\n}\n.mast-in,\n.mast-actions,\n.inline,\n.map-head,\n.map-name,\n.links,\n.cases,\n.head-row,\n#actions,\n#controls,\n#heading,\n.line-top,\n.scale-labels,\n.toggle,\n.explain > button,\nfooter {\n  display: flex;\n  align-items: center;\n}\n.mast-in {\n  height: 60px;\n  justify-content: space-between;\n}\n.tag,\n.overline {\n  font-size: 12px;\n  line-height: 1.28;\n  font-weight: 600;\n}\n.mast-actions,\n#actions,\n.inline {\n  gap: 6px;\n}\n.share,\n.outline {\n  border: 1px solid var(--stroke);\n  color: var(--text);\n  background: var(--paper);\n}\n.solid {\n  background: var(--accent);\n  color: var(--accentInk);\n}\n#tabs {\n  display: flex;\n  align-items: center;\n  gap: clamp(10px, 3.1vw, 48px);\n  border-bottom: 1px solid var(--stroke);\n}\n#tabs a {\n  display: flex;\n  color: var(--soft);\n  font-size: 16px;\n  font-weight: 500;\n  text-decoration: none;\n  padding: 16px 1px 14px;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  position: relative;\n}\n#tabs a[aria-current='page'] {\n  color: var(--accent);\n  font-weight: 600;\n}\n#tabs a[aria-current='page']:after {\n  content: '';\n  position: absolute;\n  inset: auto 0 -1px;\n  height: 3px;\n  background: var(--accent);\n  border-radius: 4px 4px 0 0;\n}\n#tabs .icon {\n  width: 21px;\n  height: 21px;\n}\n#heading {\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 18px;\n  padding: 24px 0 17px;\n}\n#lead {\n  font-size: 16px;\n  color: var(--soft);\n  margin-top: 7px;\n}\n#actions {\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n#controls {\n  flex-wrap: wrap;\n  gap: 10px 14px;\n  padding-bottom: 16px;\n  align-items: end;\n}\n.seg {\n  display: inline-flex;\n  gap: 3px;\n  padding: 3px;\n  background: var(--shade);\n  box-shadow: inset 0 0 0 1px var(--stroke);\n  border-radius: 12px;\n  max-width: 100%;\n}\n.seg button {\n  flex: 1 1 auto;\n  padding: 6px 13px;\n  border-radius: 9px;\n  color: var(--soft);\n  min-height: 34px;\n  white-space: nowrap;\n}\n.seg button[aria-pressed='true'] {\n  background: var(--paper);\n  box-shadow: 0 1px 4px #0f304415;\n  color: var(--accent);\n  font-weight: 600;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n  flex: 0 1 auto;\n  max-width: 100%;\n}\n.field > span,\n.label,\n.muted,\nsmall,\n.fine {\n  color: var(--muted);\n  font-size: 13px;\n  font-weight: 400;\n}\n.field > span {\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.2;\n}\n.field select {\n  width: 100%;\n  font-weight: 500;\n}\n.field.grow {\n  flex: 1 1 152px;\n  min-width: 0;\n}\n.field.branch {\n  min-width: 130px;\n  max-width: 320px;\n  flex: 1 1 160px;\n}\n.field.short {\n  max-width: 172px;\n}\n.toggle {\n  cursor: pointer;\n  gap: 8px;\n  font-size: 14px;\n  min-height: 40px;\n  line-height: 1.25;\n}\n.toggle input {\n  flex-shrink: 0;\n  appearance: none;\n  width: 34px;\n  height: 20px;\n  margin: 0;\n  border-radius: 14px;\n  background: var(--muted);\n  cursor: pointer;\n  padding: 3px;\n}\n.toggle input:before {\n  display: block;\n  content: '';\n  border-radius: 50%;\n  width: 14px;\n  height: 14px;\n  background: #fff;\n}\n.toggle input:checked {\n  background: var(--accent);\n}\n.toggle input:checked:before {\n  transform: translateX(14px);\n  background: var(--accentInk);\n}\n.grid {\n  display: grid;\n  grid-template-columns: minmax(0, 2.25fr) minmax(316px, 1fr);\n  align-items: start;\n  gap: 18px;\n}\n.grid > *,\n#tools > *,\n.stats > *,\n.story > *,\n.pair-top > *,\n.cell > *,\n#extra > *,\n.moregrid > * {\n  min-width: 0;\n}\n.map-column {\n  min-width: 0;\n}\n#stage,\n#panel,\n.story,\n.card {\n  border: 1px solid var(--stroke);\n  background: var(--paper);\n  border-radius: var(--round);\n  box-shadow: var(--lift);\n}\n#stage {\n  overflow: clip;\n  display: flex;\n  flex-direction: column;\n}\n.map-head {\n  min-height: 57px;\n  gap: 7px;\n  padding: 7px 10px 7px 18px;\n}\n.map-name {\n  flex: 1;\n  align-items: start;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n#map-title {\n  font-size: 16px;\n  font-weight: 600;\n  line-height: 1.21;\n  overflow-wrap: anywhere;\n}\n#map-meta {\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1.25;\n}\n.area-picker {\n  min-width: 0;\n  max-width: 40%;\n  flex-shrink: 0;\n}\n.area-picker select {\n  font-size: 14px;\n  min-height: 36px;\n  border-color: transparent;\n  background: var(--shade);\n  padding: 4px 5px;\n}\n.scene {\n  position: relative;\n  height: clamp(398px, 36vw, 562px);\n  overflow: hidden;\n  isolation: isolate;\n  border-block: 1px solid var(--stroke);\n}\n#canvas {\n  display: block;\n  width: 100%;\n  height: 100%;\n  cursor: grab;\n  touch-action: none;\n  user-select: none;\n  -webkit-user-select: none;\n}\n#canvas.moving {\n  cursor: grabbing;\n}\n#watermark {\n  position: absolute;\n  left: 8px;\n  bottom: 6px;\n  font-size: 11px;\n  letter-spacing: 0.02em;\n  font-weight: 500;\n  background: color-mix(in srgb, var(--paper) 85%, transparent);\n  padding: 1px 6px;\n  border-radius: 4px;\n  color: var(--soft);\n  pointer-events: none;\n}\n#tip,\n#pick {\n  position: absolute;\n  pointer-events: none;\n  max-width: min(256px, 80%);\n  padding: 7px 11px;\n  background: var(--text);\n  color: var(--paper);\n  border-radius: 9px;\n  box-shadow: var(--lift);\n  line-height: 1.35;\n  font-size: 13px;\n  white-space: pre-line;\n}\n#pick {\n  left: 10px;\n  bottom: 8px;\n}\n#pick:not([hidden]) + #watermark {\n  display: none;\n}\n#tools:empty {\n  display: none;\n}\n#tools {\n  display: grid;\n  gap: 8px;\n  padding: 12px 17px;\n  border-bottom: 1px solid var(--stroke);\n}\n#legend {\n  display: flex;\n  gap: 5px 16px;\n  align-items: center;\n  flex-wrap: wrap;\n  padding: 12px 17px 14px;\n  font-size: 13px;\n}\n.legend-item,\n.legbtn {\n  display: inline-flex;\n  align-items: center;\n  line-height: 1.24;\n  gap: 6px;\n  padding: 4px 0;\n}\n.legbtn {\n  font-size: 14px;\n  border-bottom: 1px solid var(--stroke);\n  border-radius: 0;\n  min-height: 32px;\n}\n.legbtn em {\n  font-size: 12px;\n  font-style: normal;\n  color: var(--muted);\n}\n.legbtn .icon {\n  width: 13px;\n  height: 13px;\n  color: var(--muted);\n}\n.sw {\n  display: inline-block;\n  background: var(--sw);\n  flex: none;\n  width: 13px;\n  height: 13px;\n  border-radius: 4px;\n}\n.wide {\n  width: 100%;\n}\n#hint {\n  margin: 9px 3px;\n  color: var(--muted);\n  font-size: 13px;\n}\n#panel {\n  padding: 19px;\n  display: grid;\n  gap: 14px;\n  overflow-wrap: anywhere;\n}\n#panel .seg {\n  flex-wrap: wrap;\n}\n#panel .seg button {\n  padding-inline: 7px;\n  font-size: 14px;\n}\n#panel select {\n  width: 100%;\n}\n.head-row,\n.line-top,\n.scale-labels {\n  justify-content: space-between;\n  gap: 10px;\n}\n.line-top {\n  font-size: 14px;\n}\n.scale-labels {\n  font-size: 12px;\n  color: var(--muted);\n}\n.overline {\n  color: var(--accent);\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.overline small {\n  color: var(--muted);\n  text-transform: none;\n  letter-spacing: normal;\n}\n.stats,\n.metrics {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.stat,\n.metric {\n  display: grid;\n  gap: 3px;\n  align-content: start;\n}\n.stat b,\n.metric strong {\n  font-size: 25px;\n  line-height: 1.1;\n  letter-spacing: -0.025em;\n}\n.stat > span,\n.metric > span {\n  font-size: 13px;\n  color: var(--soft);\n  line-height: 1.25;\n}\n.tag {\n  color: var(--accent);\n  border-radius: 7px;\n  background: var(--quiet);\n  padding: 5px 8px;\n  white-space: nowrap;\n}\n.sep {\n  border: 0;\n  border-top: 1px solid var(--stroke);\n  margin: 0;\n}\n.stack {\n  display: flex;\n  height: 13px;\n  border-radius: 5px;\n  overflow: hidden;\n  background: var(--shade);\n}\n.stack span {\n  height: 100%;\n}\n.callout {\n  border-radius: 12px;\n  background: var(--shade);\n  padding: 12px 14px;\n  font-size: 14px;\n  line-height: 1.42;\n}\n.callout strong {\n  font-weight: 600;\n}\n.callout p {\n  font-size: 14px;\n  color: var(--soft);\n  margin-top: 4px;\n}\n.warn {\n  padding: 9px 12px;\n  border-radius: 10px;\n  background: var(--warnbg);\n  color: var(--warn);\n  font-size: 14px;\n}\n#extra {\n  display: grid;\n  gap: 16px;\n  margin: 14px 0;\n}\n.cases {\n  gap: 14px;\n  flex-wrap: wrap;\n}\n.links {\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.linkbtn {\n  background: var(--paper);\n  border: 1px solid var(--stroke);\n  border-radius: 30px;\n  font-size: 14px;\n}\n.story,\n.card {\n  padding: 20px;\n}\n.story > h2,\n.card > h2 {\n  margin-bottom: 10px;\n}\n.moregrid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 16px;\n}\n.explain {\n  margin-top: 22px;\n  border-block: 1px solid var(--stroke);\n}\n.explain > button {\n  padding: 13px 0;\n  color: var(--accent);\n}\n.explain > button[aria-expanded='true'] .icon:last-child {\n  transform: rotate(180deg);\n}\n#method {\n  padding: 5px 0 21px;\n  display: grid;\n  gap: 18px;\n  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));\n}\n.method h3 {\n  margin-bottom: 7px;\n  font-size: 16px;\n}\n.method p {\n  color: var(--soft);\n  font-size: 14px;\n}\nfooter {\n  justify-content: space-between;\n  gap: 12px;\n  color: var(--muted);\n  font-size: 13px;\n  line-height: 1.5;\n  padding: 17px 0 36px;\n  flex-wrap: wrap;\n}\n#notice {\n  position: fixed;\n  bottom: 14px;\n  left: 50%;\n  transform: translateX(-50%);\n  max-width: 92vw;\n  z-index: 60;\n}\n#notice {\n  background: var(--text);\n  color: var(--paper);\n  padding: 10px 15px;\n  border-radius: 10px;\n  pointer-events: none;\n  width: max-content;\n}\ndialog {\n  background: var(--paper);\n  color: var(--text);\n  border: 1px solid var(--stroke);\n  border-radius: var(--round);\n  padding: 24px;\n  width: min(410px, 90%);\n}\ndialog form {\n  display: grid;\n  gap: 1em;\n}\n#atlas-screen.expanded {\n  overflow: hidden;\n}\n.expanded #stage {\n  position: fixed;\n  inset: 0;\n  z-index: 50;\n  display: flex;\n  max-height: 100dvh;\n  border: 0;\n  border-radius: 0;\n  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);\n}\n.expanded .scene {\n  flex: 1 1 auto;\n  min-height: 100px;\n}\n.expanded #legend,\n.expanded #tools {\n  overflow: auto;\n  max-height: 24dvh;\n  flex: none;\n}\n.expanded #tip {\n  display: none;\n}\n@media (hover: hover) {\n  button:not(:disabled):hover,\n  .linkbtn:hover,\n  .seg button:hover,\n  #tabs a:hover {\n    color: var(--accent);\n    background: var(--quiet);\n  }\n  .solid:not(:disabled):hover {\n    background: color-mix(in srgb, var(--accent), var(--accentInk) 14%);\n    color: var(--accentInk);\n  }\n  .legbtn:not(:disabled):hover {\n    border-color: var(--accent);\n  }\n}\n@media (max-width: 1050px) {\n  .grid {\n    gap: 12px;\n    grid-template-columns: minmax(0, 1.9fr) minmax(298px, 1fr);\n  }\n  #panel {\n    padding: 15px;\n  }\n  .wrap {\n    padding-inline: 20px;\n  }\n}\n@media (max-width: 860px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n  .scene {\n    height: clamp(320px, 61vw, 478px);\n  }\n  #panel {\n    padding: 18px;\n  }\n  .mast-in {\n    height: 54px;\n  }\n  .moregrid {\n    grid-template-columns: 1fr;\n  }\n  #heading {\n    padding: 17px 0 13px;\n  }\n  #lead {\n    font-size: 15px;\n  }\n  #tabs {\n    justify-content: space-between;\n    gap: 5px;\n  }\n  #tabs a {\n    font-size: 15px;\n  }\n  #actions .acttxt {\n    display: none;\n  }\n  .area-picker select {\n    max-width: 165px;\n  }\n  .wrap {\n    padding-inline: 16px;\n  }\n  .field.branch {\n    max-width: 100%;\n  }\n  .story,\n  .card {\n    padding: 16px;\n  }\n}\n@media (max-width: 600px) {\n  #atlas-screen {\n    font-size: 14px;\n  }\n  .wrap {\n    padding-inline: 12px;\n  }\n  .mast-in {\n    height: 51px;\n  }\n  .share {\n    padding: 8px;\n    border: 0;\n    background: transparent;\n  }\n  .share span {\n    display: none;\n  }\n  #tabs {\n    gap: 0;\n    display: grid;\n    grid-template-columns: 0.82fr 1.19fr 1.08fr 0.95fr;\n  }\n  #tabs a {\n    flex-direction: column;\n    gap: 4px;\n    padding: 9px 0;\n    font-size: clamp(11px, 3.2vw, 14px);\n    white-space: nowrap;\n  }\n  #tabs .icon {\n    height: 21px;\n    width: 21px;\n  }\n  #heading {\n    gap: 6px;\n    position: relative;\n    padding: 15px 0 13px;\n  }\n  #heading .atlas-title {\n    font-size: clamp(23px, 6.1vw, 29px);\n    padding-right: 44px;\n  }\n  #lead {\n    margin-top: 6px;\n    line-height: 1.35;\n    font-size: 14px;\n  }\n  #actions {\n    position: absolute;\n    right: 0;\n    top: 9px;\n  }\n  #actions button {\n    padding: 4px;\n    width: 38px;\n    min-height: 36px;\n  }\n  #controls {\n    gap: 9px;\n    padding-bottom: 12px;\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    align-items: stretch;\n  }\n  .seg {\n    width: 100%;\n    gap: 1px;\n  }\n  .seg button {\n    padding-inline: 4px;\n    font-size: 14px;\n    min-width: 0;\n    min-height: 36px;\n  }\n  .seg.source button {\n    font-size: 13px;\n  }\n  .field select,\n  select,\n  input {\n    font-size: 16px;\n  }\n  .field.short {\n    max-width: none;\n  }\n  .field.branch {\n    min-width: 0;\n    max-width: 100%;\n  }\n  .scene {\n    height: clamp(293px, 81vw, 380px);\n  }\n  .map-head {\n    padding: 7px 6px 7px 11px;\n    gap: 4px;\n  }\n  #map-title {\n    font-size: 14px;\n  }\n  #map-meta {\n    font-size: 11px;\n  }\n  .area-picker {\n    max-width: 36%;\n  }\n  .area-picker select {\n    width: 100%;\n    font-size: 14px;\n    padding: 3px;\n    min-height: 38px;\n  }\n  #legend {\n    padding: 9px 12px;\n    gap: 3px 12px;\n  }\n  .legbtn {\n    min-height: 35px;\n    font-size: 13px;\n  }\n  #tools {\n    padding: 10px 12px;\n  }\n  #panel {\n    padding: 14px;\n    gap: 13px;\n  }\n  .allcol {\n    grid-column: 1/-1;\n  }\n  .stat b,\n  .metric strong {\n    font-size: 21px;\n  }\n  #hint {\n    font-size: 12px;\n    margin: 7px 1px 1px;\n  }\n  .cases {\n    gap: 7px;\n  }\n  .story,\n  .card {\n    padding: 14px;\n  }\n  .links {\n    gap: 5px;\n  }\n  .links button {\n    font-size: 13px;\n    padding: 6px 10px;\n  }\n  .expanded #legend {\n    max-height: 21dvh;\n  }\n  .inline {\n    flex-wrap: wrap;\n  }\n  footer {\n    font-size: 12px;\n  }\n}\n@media (max-width: 365px) {\n  .wrap {\n    padding-inline: 8px;\n  }\n  #controls {\n    gap: 6px;\n  }\n  .seg button {\n    font-size: 13px;\n  }\n  .seg.source button {\n    font-size: 12px;\n  }\n  .area-picker {\n    max-width: 34%;\n  }\n  #panel {\n    padding: 11px;\n  }\n  .map-head {\n    padding-left: 8px;\n  }\n}\n@media (max-height: 500px) and (orientation: landscape) {\n  .expanded #legend,\n  .expanded #tools {\n    max-height: 19dvh;\n    padding: 4px 12px;\n  }\n  .expanded .map-head {\n    min-height: 42px;\n    padding-block: 2px;\n  }\n}\n\n.legend-foot {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 14px;\n  align-items: center;\n  color: var(--muted);\n  font-size: 12px;\n  width: 100%;\n  margin-top: 5px;\n}\n.legend-foot > span {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.sw.hatched {\n  background: repeating-linear-gradient(-45deg, var(--stroke), var(--stroke) 2px, var(--paper) 2px, var(--paper) 4px);\n}\n.crumbs {\n  display: flex;\n  gap: 4px;\n  align-items: center;\n  flex-wrap: wrap;\n  font-size: 14px;\n  overflow-wrap: anywhere;\n}\n.crumbs > .icon {\n  width: 14px;\n  height: 14px;\n  color: var(--muted);\n}\n.quiet {\n  color: var(--accent);\n  min-height: 32px;\n  padding: 4px 6px;\n}\n.callbtn {\n  color: var(--text);\n  background: var(--shade);\n  padding: 10px;\n  font-size: 14px;\n}\n.numcol {\n  text-align: right;\n  display: grid;\n  align-content: center;\n  line-height: 1.28;\n}\n.numcol small {\n  font-size: 12px;\n}\n.tree-row {\n  display: grid;\n  grid-template-columns: 1fr minmax(54px, auto);\n  align-items: center;\n  gap: 6px;\n  min-height: 45px;\n  border-bottom: 1px solid var(--stroke);\n}\n.tree-row:last-child {\n  border-bottom: 0;\n}\n.tree-row.paired {\n  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, 1fr);\n}\n.tree-row.list-head {\n  min-height: 32px;\n  padding: 4px 0;\n}\n.list-head small {\n  font-size: 12px;\n  text-align: right;\n}\n.list-head small:first-child {\n  text-align: left;\n}\n.row-button {\n  display: flex;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 7px;\n  min-width: 0;\n  padding: 5px 0;\n  overflow-wrap: anywhere;\n  font-size: 14px;\n}\nbutton.row-button {\n  color: var(--accent);\n}\n.row-button > .icon {\n  width: 14px;\n  height: 14px;\n}\n.pair-name {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  gap: 4px;\n}\n.pair-name strong {\n  font-size: 23px;\n}\n.pair-name .stack {\n  margin-top: 3px;\n}\n.parts .line-top {\n  margin-bottom: 5px;\n}\n@media (min-width: 861px) {\n  .map-column {\n    position: sticky;\n    top: 10px;\n  }\n  .expanded .map-column {\n    position: static;\n  }\n}\n@media (max-width: 600px) {\n  .pair-name strong {\n    font-size: 21px;\n  }\n  .row-button {\n    font-size: 14px;\n  }\n  .crumbs strong {\n    max-width: 100%;\n  }\n  #panel .callbtn {\n    min-height: 44px;\n  }\n}\n\n.range-head,\n.options,\n.ticks,\n.histogram,\n.peers {\n  display: flex;\n  align-items: center;\n}\n.range-head,\n.ticks {\n  justify-content: space-between;\n}\n.range-head strong {\n  font-size: 18px;\n  color: var(--accent);\n}\n.options {\n  gap: 4px 16px;\n  flex-wrap: wrap;\n}\n.tick {\n  font-size: 13px;\n  font-weight: 500;\n  min-height: 32px;\n  padding: 4px 10px;\n  color: var(--soft);\n}\n.tick[aria-pressed='true'],\n.peer[aria-pressed='true'],\n.kin-row[aria-pressed='true'] {\n  color: var(--accent);\n  background: var(--quiet);\n}\n.kin-row {\n  width: 100%;\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 3px;\n  align-items: center;\n  text-align: left;\n  padding: 9px 5px;\n}\n.kin-row .line-top b {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  min-width: 0;\n}\n.kin-row .line-top.fine {\n  font-size: 13px;\n}\n.kin-row + .kin-row {\n  border-top: 1px solid var(--stroke);\n}\n.histogram {\n  margin-top: 16px;\n  gap: 5px;\n  align-items: end;\n  justify-content: space-between;\n}\n.hist-col {\n  flex: 1;\n  min-width: 0;\n  display: grid;\n  align-content: end;\n  grid-template-columns: minmax(0, 1fr);\n  justify-items: center;\n  min-height: 135px;\n  font-size: 12px;\n  padding: 4px 2px;\n}\n.v-bar {\n  background: var(--blank);\n  width: 74%;\n  border-radius: 4px 4px 0 0;\n}\n.hist-col[aria-pressed='true'] {\n  color: var(--accent);\n  background: var(--quiet);\n}\n.hist-col[aria-pressed='true'] .v-bar {\n  background: var(--accent);\n}\n.peers {\n  flex-direction: column;\n  align-items: stretch;\n  margin-top: 8px;\n}\n.peer {\n  justify-content: space-between;\n  text-align: left;\n}\n@media (max-width: 600px) {\n  .histogram {\n    gap: 1px;\n  }\n  .hist-col {\n    font-size: 11px;\n  }\n  .hist-col:not([aria-pressed='true']) .v-val {\n    visibility: hidden;\n  }\n  .range-head strong {\n    font-size: 16px;\n  }\n  .tick {\n    padding: 4px 7px;\n  }\n  .options {\n    gap: 0 12px;\n  }\n  .options .toggle {\n    font-size: 13px;\n  }\n  .hist-col .v-val {\n    white-space: nowrap;\n    position: relative;\n    min-width: max-content;\n  }\n}\n\n.points-controls,\n.off-list {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.pill-check {\n  font-size: 13px;\n  border: 1px solid var(--stroke);\n  border-radius: 8px;\n  min-height: 36px;\n  text-align: left;\n}\n.pill-check[aria-pressed='true'] {\n  color: var(--accent);\n  background: var(--quiet);\n  border-color: transparent;\n}\n.dash-circle {\n  border-radius: 50%;\n  border: 1.5px dashed var(--soft);\n  width: 14px;\n  height: 14px;\n}\n.legend-score {\n  margin-left: auto;\n  font-size: 14px;\n}\n.bar {\n  margin-top: 5px;\n  height: 10px;\n  border-radius: 4px;\n  background: var(--shade);\n  overflow: hidden;\n}\n.bar i {\n  display: block;\n  height: 100%;\n}\n.arch-row {\n  display: grid;\n  grid-template-columns: 1fr 0.95fr 1fr 1.4fr;\n  align-items: center;\n  gap: 5px;\n  text-align: right;\n  width: 100%;\n  padding: 5px 8px;\n  min-height: 39px;\n}\n.arch-row > :first-child {\n  text-align: left;\n}\n.arch-row[aria-pressed='true'] {\n  background: var(--quiet);\n  color: var(--accent);\n}\n.arch-title {\n  font-size: 13px;\n  color: var(--soft);\n}\n.score {\n  width: 100%;\n  padding-inline: 6px;\n  border-bottom: 1px solid var(--stroke);\n  text-align: left;\n}\n.score b {\n  white-space: nowrap;\n}\n.score[aria-pressed='true'] {\n  color: var(--accent);\n  background: var(--quiet);\n}\n.site-move button:first-child {\n  flex: 1;\n}\n.off-list .linkbtn {\n  font-size: 13px;\n}\n@media (min-width: 861px) {\n  .field.culture {\n    max-width: 455px;\n  }\n}\n@media (max-width: 600px) {\n  .field.culture {\n    grid-row: 2;\n  }\n  .cut-primary {\n    grid-column: 1/-1;\n  }\n  .points-controls button {\n    font-size: 13px;\n    min-height: 36px;\n  }\n  .arch-row {\n    font-size: 13px;\n    padding: 5px 3px;\n  }\n  .legend-score {\n    margin: 0;\n    width: 100%;\n  }\n}\n\n.flow-scale {\n  width: 100%;\n}\n.ramp {\n  position: relative;\n  height: 12px;\n  border-radius: 4px;\n  background: linear-gradient(90deg, #00867f, #fbf1cf, #d1782f);\n  margin: 7px 0;\n}\n.ramp i {\n  position: absolute;\n  height: 20px;\n  top: -4px;\n  width: 3px;\n  border-radius: 2px;\n  background: var(--text);\n  box-shadow: 0 0 0 1px var(--paper);\n  transform: translateX(-1px);\n}\n.profile-radius {\n  margin: 8px 0;\n}\n.radius-row {\n  width: 100%;\n  display: grid;\n  grid-template-columns: 52px 1fr 54px;\n  font-size: 13px;\n  gap: 7px;\n  align-items: center;\n  text-align: left;\n  padding: 6px;\n  min-height: 36px;\n}\n.radius-row[aria-pressed='true'] {\n  background: var(--quiet);\n  color: var(--accent);\n}\n.radius-row b {\n  text-align: right;\n}\n.meter {\n  height: 9px;\n  border-radius: 4px;\n  background: linear-gradient(90deg, #00867f 0 var(--pct), var(--lr) var(--pct));\n}\n@media (max-width: 600px) {\n  .field.pair {\n    grid-row: 2;\n  }\n  #atlas-screen[data-mode='flow'] #controls .seg {\n    grid-column: 1/-1;\n  }\n}\n\n.select-plus {\n  display: flex;\n  align-items: end;\n  gap: 4px;\n  flex: 1 1 200px;\n  max-width: 315px;\n  min-width: 0;\n}\n.select-plus .field.branch {\n  flex: auto;\n  min-width: 0;\n}\n.select-plus .icon-btn {\n  height: 40px;\n}\n#finder {\n  padding: 14px 16px;\n  margin-bottom: 12px;\n  border: 1px solid var(--stroke);\n  border-radius: var(--round);\n  background: var(--paper);\n  display: grid;\n  gap: 8px;\n}\n#finder label {\n  font-size: 16px;\n  font-weight: 600;\n}\n#query {\n  flex: 1;\n  min-width: 0;\n  width: 100%;\n  font-size: 16px;\n}\n#matches {\n  display: grid;\n  gap: 6px;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 284px), 1fr));\n}\n.found {\n  justify-content: flex-start;\n  background: var(--shade);\n  padding: 9px 10px;\n  overflow-wrap: anywhere;\n  min-height: 44px;\n  text-align: left;\n}\n.found small {\n  margin-left: auto;\n}\n.found .icon {\n  width: 15px;\n  height: 15px;\n}\n#quick {\n  display: none;\n  align-items: center;\n  justify-content: space-between;\n  text-align: left;\n  border-radius: 0;\n  font-size: 14px;\n  padding: 8px 12px;\n  color: var(--accent);\n  font-weight: 600;\n  background: var(--quiet);\n  text-wrap: pretty;\n  line-height: 1.32;\n}\n@media (min-width: 861px) {\n  #panel .field.grow {\n    flex: none;\n  }\n  .map-column {\n    top: 8px;\n  }\n}\n@media (max-width: 860px) {\n  #quick {\n    display: flex;\n  }\n  .map-name {\n    min-width: 0;\n  }\n  #map-title {\n    font-size: 15px;\n  }\n  #legend {\n    gap: 4px 12px;\n  }\n  #legend .legbtn {\n    min-height: 39px;\n  }\n}\n@media (max-width: 600px) {\n  #heading {\n    padding: 12px 0;\n  }\n  #heading .atlas-title {\n    font-size: clamp(21px, 5.75vw, 28px);\n    letter-spacing: -0.026em;\n  }\n  #lead {\n    margin-top: 5px;\n  }\n  .select-plus {\n    max-width: none;\n    gap: 3px;\n  }\n  .select-plus .icon-btn {\n    height: 40px;\n    width: 37px;\n  }\n  .select-plus .field > span {\n    white-space: nowrap;\n    letter-spacing: -0.015em;\n    font-size: 11.5px;\n  }\n  .map-head {\n    min-height: 52px;\n    padding-block: 6px;\n  }\n  .map-name {\n    flex: 1;\n  }\n  #map-title {\n    font-size: 14px;\n  }\n  .area-picker {\n    max-width: 34%;\n  }\n  #controls .toggle {\n    min-height: 33px;\n    grid-column: 1/-1;\n  }\n  #controls {\n    gap: 7px 8px;\n    padding-bottom: 10px;\n  }\n  #tools:not(:empty) {\n    padding: 9px 12px;\n  }\n  .circle-tools .toggle,\n  .options .toggle {\n    min-height: 39px;\n  }\n  .points-controls button {\n    min-height: 40px;\n  }\n  #finder {\n    padding: 12px;\n  }\n  .linkbtn {\n    min-height: 40px;\n  }\n  .kin-row {\n    min-height: 48px;\n  }\n  #quick {\n    font-size: 13px;\n  }\n}\n@media (max-width: 365px) {\n  .select-plus {\n    grid-column: 1/-1;\n  }\n  #atlas-screen[data-mode='tree'] #controls .toggle {\n    grid-column: auto;\n  }\n  .select-plus .field > span {\n    font-size: 12px;\n  }\n}\n\n.gallery-open {\n  font-size: 13px;\n  border: 1px solid var(--stroke);\n  min-height: 34px;\n  background: var(--shade);\n  padding: 5px 10px;\n  color: var(--accent);\n  border-radius: 8px;\n}\n.gallery-open .icon {\n  width: 16px;\n  height: 16px;\n}\n#atlas-screen[data-mode='overview'] #atlas,\n#atlas-screen[data-mode='overview'] .gallery-open {\n  display: none;\n}\n.gallery-title {\n  padding: 24px 0 20px;\n  display: grid;\n  gap: 8px;\n}\n.gallery-title p,\n.story-bottom p {\n  color: var(--soft);\n  font-size: 16px;\n}\n.stories {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n}\n.story-link {\n  display: flex;\n  flex-direction: column;\n  background: var(--paper);\n  overflow: hidden;\n  box-shadow: var(--lift);\n  border-radius: var(--round);\n  border: 1px solid var(--stroke);\n  color: var(--text);\n  text-decoration: none;\n}\n.story-link:hover,\n.story-link:focus-visible {\n  border-color: var(--accent);\n}\n.story-link canvas {\n  display: block;\n  width: 100%;\n  height: clamp(195px, 19.5vw, 292px);\n  border-block: 1px solid var(--stroke);\n}\n.story-top,\n.story-bottom {\n  padding: 17px 20px;\n}\n.story-top,\n.story-go,\n.story-top .overline {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.story-top {\n  justify-content: space-between;\n  padding-block: 12px;\n}\n.story-top .fine {\n  text-align: right;\n}\n.story-bottom {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  gap: 10px;\n}\n.story-bottom p b {\n  color: var(--text);\n}\n.story-go {\n  margin-top: auto;\n  color: var(--accent);\n  font-weight: 600;\n}\n.gallery-foot {\n  font-size: 14px;\n  color: var(--muted);\n  max-width: 85ch;\n  line-height: 1.55;\n  padding: 20px 0 36px;\n}\n@media (max-width: 720px) {\n  .stories {\n    grid-template-columns: 1fr;\n    gap: 15px;\n  }\n  .gallery-title {\n    padding: 16px 0 14px;\n    gap: 6px;\n  }\n  .gallery-title h2 {\n    font-size: 26px;\n  }\n  .story-bottom p,\n  .gallery-title p {\n    font-size: 15px;\n  }\n  .story-link canvas {\n    height: clamp(195px, 55vw, 290px);\n  }\n  .story-top,\n  .story-bottom {\n    padding: 12px 14px;\n  }\n  .story-top .fine {\n    font-size: 12px;\n  }\n  .gallery-open {\n    margin-left: 3px;\n    white-space: nowrap;\n    gap: 4px;\n    padding-inline: 8px;\n  }\n}\n@media (max-width: 345px) {\n  .gallery-open {\n    font-size: 12px;\n    padding: 4px 6px;\n  }\n}\n\n.gallery-foot {\n  padding-bottom: 18px;\n}\n@media (max-width: 600px) {\n  .area-picker select {\n    font-size: 16px;\n    min-height: 40px;\n  }\n  .map-head {\n    padding-right: 4px;\n  }\n  #map-meta {\n    font-size: 12px;\n  }\n  #quick {\n    font-size: 14px;\n  }\n  #hint {\n    font-size: 13px;\n  }\n}\n.tree-tools {\n  display: flex;\n  gap: 6px;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.tree-tools .toggle {\n  min-height: 32px;\n}\n#tools:has(.tree-tools) {\n  padding-block: 5px;\n}\n.wing-row {\n  width: 100%;\n  display: grid;\n  grid-template-columns: 3.4em minmax(0, 1fr) 5.2em minmax(0, 1fr) 3.4em;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 0;\n  font-size: 14px;\n  min-height: 46px;\n  border-radius: 4px;\n  text-align: center;\n  border-bottom: 1px solid var(--stroke);\n}\n.wing-row .numcol:first-child {\n  text-align: left;\n}\n.wing-row small {\n  font-weight: 400;\n}\n.wing {\n  height: 13px;\n  border-radius: 3px;\n  overflow: hidden;\n  background: var(--shade);\n  display: flex;\n}\n.wing i {\n  height: 100%;\n}\n.wing-row .wing:nth-child(2) {\n  justify-content: end;\n}\n.wing-label {\n  line-height: 1.15;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 0;\n  gap: 1px;\n  overflow-wrap: anywhere;\n}\nbutton.wing-row .wing-label {\n  color: var(--accent);\n}\n.wing-label .icon {\n  width: 12px;\n  height: 12px;\n}\n.wing-top {\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  padding-block: 4px;\n}\n.wing-top small:last-child {\n  text-align: right;\n}\n.diff-note {\n  font-size: 14px;\n  color: var(--soft);\n}\n.diff-note strong {\n  color: var(--text);\n}\n@media (max-width: 370px) {\n  .wing-row {\n    gap: 4px;\n    font-size: 13px;\n  }\n  .wing-top small {\n    font-size: 12px;\n  }\n}\n\n.geo-coordinate {\n  display: block;\n  color: var(--muted);\n  font-size: 12px;\n  line-height: 1.32;\n}\n.geo-coordinate:only-child {\n  margin-top: 1px;\n}\n.rank-block h2 {\n  margin-bottom: 4px;\n}\n.rank-block .head-row button {\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.rank-row {\n  display: grid;\n  grid-template-columns: minmax(0, 1.15fr) minmax(90px, 1fr) minmax(145px, 0.4fr);\n  gap: 16px;\n  justify-content: stretch;\n  align-items: center;\n  width: 100%;\n  text-align: left;\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--stroke);\n  border-radius: 8px;\n}\n.rank-key,\n.rank-values {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  overflow-wrap: anywhere;\n  min-width: 0;\n}\n.rank-values {\n  text-align: right;\n}\n.rank-row[aria-pressed='true'] {\n  background: var(--quiet);\n}\n.rank-table {\n  margin-block: 14px;\n}\n.delta-bar {\n  position: relative;\n  display: block;\n  height: 18px;\n  border-radius: 4px;\n  background: var(--shade);\n}\n.delta-bar:after {\n  content: '';\n  position: absolute;\n  top: -3px;\n  bottom: -3px;\n  width: 1px;\n  left: 50%;\n  background: var(--soft);\n}\n.delta-bar i {\n  position: absolute;\n  height: 100%;\n}\n.negative {\n  right: 50%;\n  border-radius: 4px 0 0 4px;\n  background: #d67c32;\n}\n.positive {\n  left: 50%;\n  border-radius: 0 4px 4px 0;\n  background: #277cb2;\n}\n@media (max-width: 640px) {\n  .rank-row {\n    grid-template-columns: 1fr minmax(112px, 0.65fr);\n    gap: 6px;\n    padding: 12px 6px;\n  }\n  .rank-block .head-row {\n    align-items: flex-start;\n  }\n  .rank-block .head-row h2 {\n    font-size: 19px;\n  }\n  .rank-values {\n    grid-column: 2;\n    grid-row: 1;\n  }\n  .delta-bar {\n    grid-row: 2;\n    grid-column: 1/-1;\n    height: 8px;\n  }\n}\n\n.to-map {\n  display: none;\n}\n@media (max-width: 860px) {\n  .to-map {\n    display: flex;\n    min-height: 44px;\n  }\n  #panel {\n    scroll-margin-top: 10px;\n  }\n  #quick {\n    min-height: 42px;\n  }\n}\n@media (prefers-reduced-motion: no-preference) {\n  button,\n  a {\n    transition:\n      background-color 0.12s,\n      border-color 0.12s,\n      color 0.12s;\n  }\n}\n\n:host {\n  display: block;\n  min-width: 0;\n}\n#atlas-screen {\n  border-radius: 16px;\n  background: var(--bg);\n  font-family: system-ui, sans-serif;\n}\n#atlas-screen .wrap {\n  padding-inline: 0;\n  max-width: none;\n  width: 100%;\n}\n#atlas-screen .mast-in {\n  min-height: 44px;\n  height: auto;\n  justify-content: space-between;\n}\n#atlas-screen .mast {\n  background: transparent;\n  border: 0;\n}\n#atlas-screen .mast-in {\n  gap: 6px;\n}\n#atlas-screen .mast-actions {\n  flex-shrink: 0;\n}\n#atlas-screen .gallery-open {\n  display: inline-flex;\n  min-height: 40px;\n}\n@media (max-width: 600px) {\n  #atlas-screen .mast-actions {\n    gap: 2px;\n  }\n  #atlas-screen .mast-actions button {\n    width: 39px;\n    height: 40px;\n    padding: 4px;\n    margin: 0;\n  }\n  #atlas-screen .gallery-open .icon {\n    width: 19px;\n    height: 19px;\n  }\n  #atlas-screen .gallery-open span {\n    display: none;\n  }\n}\n#atlas-screen .gallery-title h2 {\n  font-size: clamp(23px, 3vw, 30px);\n}\n#atlas-screen .gallery-title {\n  padding-block: 15px;\n}\n#atlas-screen .atlas-title {\n  margin: 0;\n}\n#atlas-screen #heading {\n  padding: 16px 0;\n}\n#atlas-screen .map-column {\n  top: 68px;\n}\n#atlas-screen #tabs {\n  gap: clamp(6px, 2.1vw, 30px);\n}\n#atlas-screen #tabs a {\n  min-height: 44px;\n}\n#atlas-screen #tabs a[aria-current='page'] {\n  font-weight: 600;\n}\n#atlas-screen #map-top,\n#atlas-screen #panel {\n  scroll-margin-top: 114px;\n}\n#atlas-screen footer {\n  padding-bottom: 10px;\n}\n#load-state {\n  padding: 14px;\n  min-height: 80px;\n  line-height: 2;\n}\n@media (max-width: 600px) {\n  #atlas-screen .map-column {\n    position: static;\n  }\n  #atlas-screen #tabs {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: space-around;\n    gap: 3px;\n  }\n  #atlas-screen #tabs a {\n    flex: 1;\n    padding: 7px 0;\n    white-space: normal;\n    text-align: center;\n    line-height: 1.15;\n    min-width: 54px;\n  }\n  #atlas-screen #heading {\n    padding-block: 12px;\n  }\n  #atlas-screen .gallery-title {\n    padding: 12px 0;\n  }\n}\n\n#stage #actions.map-actions {\n  position: static;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 8px 10px;\n  white-space: normal;\n  border-top: 1px solid var(--stroke);\n}\n#stage #actions.map-actions button {\n  width: auto;\n  min-height: 40px;\n  gap: 6px;\n  padding: 6px 11px;\n  font-size: 14px;\n}\n#stage .map-actions button:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n#stage .map-actions .export-png {\n  color: var(--accent);\n}\n#stage .map-actions svg {\n  width: 17px;\n  height: 17px;\n}\n#heading .atlas-title,\n#heading h1 {\n  padding-right: 0;\n}\n@media (max-width: 370px) {\n  #stage #actions.map-actions {\n    padding-inline: 7px;\n    gap: 4px;\n  }\n  #stage #actions.map-actions button {\n    font-size: 13px;\n    padding-inline: 8px;\n  }\n}\n@media (max-height: 500px) and (orientation: landscape) {\n  .expanded #stage #actions.map-actions {\n    padding-block: 3px;\n  }\n  .expanded #stage #actions.map-actions button {\n    min-height: 32px;\n  }\n}\n\n#stage > .map-ui {margin: 0 12px 10px;flex-shrink: 0}\n#stage .map-layers {max-height: 23dvh;overflow-y: auto}\n.expanded #stage {overflow-y:auto}\n.expanded #stage .map-ui {margin-block:0 6px}\n@media (max-width: 450px) {#stage > .map-ui {margin-inline:8px}}\n",atlasShell="<div class=\"wrap\">\n<section id=\"gallery\" hidden></section><div id=\"atlas\">\n<section id=\"heading\"><div><h2 class=\"atlas-title\" id=\"title\"></h2><p id=\"lead\"></p></div></section>\n<div id=\"controls\"></div>\n<section id=\"finder\" hidden>\n<label for=\"query\" data-en=\"Find a branch\">Найти ветку</label>\n<div class=\"inline\"><input type=\"search\" id=\"query\" autocapitalize=\"characters\" spellcheck=\"false\" autocomplete=\"off\" maxlength=\"32\"><button class=\"outline\" type=\"button\" id=\"close-search\" data-en=\"Close\">Закрыть</button></div>\n<span id=\"match-info\" class=\"fine\" role=\"status\"></span>\n<div id=\"matches\"></div>\n</section>\n<div class=\"grid\">\n<div class=\"map-column\" id=\"map-top\">\n<figure id=\"stage\">\n<div class=\"map-head\"><div class=\"map-name\"><span id=\"map-title\"></span><span id=\"map-meta\"></span></div>\n<label class=\"area-picker\"><span class=\"sr\" data-en=\"Map view\">Часть света</span><select id=\"region\" aria-label=\"Часть света или масштаб\" data-en-aria=\"Map view\" autocomplete=\"off\"></select></label>\n</div>\n<div class=\"scene\">\n<canvas id=\"canvas\" tabindex=\"0\" role=\"img\" aria-describedby=\"hint\"></canvas>\n<div id=\"tip\" hidden></div>\n<div id=\"pick\" hidden></div>\n<span id=\"watermark\" data-en=\"ftdnastat　·　Atlas\">ftdnastat　·　Атлас</span>\n</div>\n<div id=\"actions\" class=\"map-actions\"></div>\n<button id=\"quick\" type=\"button\" title=\"Перейти к подробностям\" aria-label=\"Перейти к подробностям\" data-en-aria=\"View details\" hidden></button>\n<div id=\"tools\"></div>\n<figcaption id=\"legend\"></figcaption>\n</figure>\n<div id=\"hint\"></div>\n</div>\n<aside id=\"panel\" aria-label=\"Подробности\" data-en-aria=\"Details\" tabindex=\"-1\"></aside>\n</div>\n<section id=\"extra\"></section>\n<div class=\"explain\"><button id=\"info\" type=\"button\" aria-controls=\"method\"></button><div id=\"method\" hidden></div></div>\n<footer><span id=\"source\"></span><span>Natural Earth 5.1.2 · Equal Earth</span></footer>\n</div></div>\n<div id=\"notice\" role=\"status\" hidden></div>\n";
// The generated wrapper supplies the shell, scoped stylesheet and client entry point.
                                                     
                                                     
                                
const hostElement = document.getElementById('atlas-host') ;
const manifest = JSON.parse(document.getElementById('atlas-manifest') .textContent || '{}')     
                    
                   
                                
 ;
const english = manifest.lang === 'en';
const tr = (ru        , en        ) => (english ? en : ru);
const locale = tr('ru-RU', 'en-US');
const ui = hostElement.attachShadow({ mode: 'open' });
const skin = document.createElement('style');
skin.textContent = atlasStyle;
const shell = document.createElement('div');
shell.id = 'atlas-screen';
const message = document.createElement('div');
message.id = 'load-state';
message.setAttribute('role', 'status');
const viewport = document.createElement('section');
viewport.id = 'atlas-viewport';
ui.append(skin, shell);
shell.append(message, viewport);
const dataCache = new Map                 ();
const inflight = new Map                       ();
let fallback                           ;
const dataKey = (view        , dna        ) =>
  view === 'overview' || view === 'ancient' ? view : (view === 'flow' ? 'surface' : view) + '-' + dna;
const exists = (key        ) => Object.hasOwn(manifest.files, key);
class AtlasUpdated extends Error {}
function progress(error                                         ) {
  const outdated = error?.cause instanceof AtlasUpdated;
  shell.classList.remove('expanded');
  document.documentElement.classList.remove('atlas-expanded');
  viewport.hidden = true;
  message.hidden = false;
  message.textContent = outdated
    ? tr('Данные карты обновились. ', 'New map data are available. ')
    : error
      ? tr('Не удалось загрузить карту. ', 'Could not load the map. ')
      : tr('Загружаем карту…', 'Loading map…');
  if (error) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'outline';
    button.textContent = outdated ? tr('Обновить страницу', 'Reload page') : tr('Повторить', 'Try again');
    button.onclick = () => (!outdated && error.retry ? error.retry() : location.reload());
    message.append(button);
    const link = document.createElement('a');
    link.textContent = tr('Карта мира', 'World map');
    link.href = '/' + manifest.lang + '/map/';
    message.append(' ', link);
  }
}
function ready() {
  message.hidden = true;
  viewport.hidden = false;
}
async function inflate(bytes                         ) {
  if (bytes[0] !== 31 || bytes[1] !== 139) return new TextDecoder().decode(bytes);
  if ('DecompressionStream' in globalThis) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).text();
  }
  fallback ??= new Promise      ((ok, fail) => {
    const s = document.createElement('script');
    s.src = '/assets/atlas-inflate.js';
    s.onload = () => ok();
    s.onerror = () => {
      fallback = undefined;
      s.remove();
      fail(Error('gzip decoder'));
    };
    document.head.append(s);
  });
  await fallback;
  const decoder = (window                                                                       ).fflate;
  if (!decoder) throw Error('Missing gzip decoder');
  return new TextDecoder().decode(decoder.gunzipSync(bytes));
}
function translateData(key        , rawValue         ) {
  if (!english) return;
  if (key === 'overview') {
    for (const [k, v] of Object.entries(rawValue                           )) translateData(k, v);
  } else if (key === 'base' || key === 'ancient') {
    const collection = key === 'base' ? (rawValue            ).units : (rawValue               ).cultures;
    for (const x of collection) if (x.en) x.name = x.en;
  } else if (key.startsWith('kin-')) {
    for (const s of Object.values(rawValue                          )) {
      for (const a of s.areas) {
        a.name = a.en || a.name;
        a.country = a.ccEn;
      }
    }
  } else if (key.startsWith('surface-')) {
    for (const p of rawValue                 ) p.title = regionTitle(p.title);
  }
}
function loadPart(key        ) {
  if (!exists(key)) return Promise.reject(Error('Missing data: ' + key));
  if (dataCache.has(key)) return Promise.resolve();
  const waiting = inflight.get(key);
  if (waiting) return waiting;
  const work = (async () => {
    const r = await fetch('/data/atlas/' + key + '.json.gz?v=' + manifest.files[key]);
    if (!r.ok) throw Error('Atlas ' + r.status);
    const packet = JSON.parse(await inflate(new Uint8Array(await r.arrayBuffer())));
    if (typeof packet?.revision !== 'string' || !packet.value) throw Error('Invalid map data');
    // A cached page must fetch the new manifest before requesting another generation of data.
    if (packet.revision !== manifest.revision) throw new AtlasUpdated();
    translateData(key, packet.value);
    dataCache.set(key, packet.value);
  })().finally(() => inflight.delete(key));
  inflight.set(key, work);
  return work;
}
async function bootAtlas() {
  progress();
  try {
    const [geometry] = await Promise.all([window.ftdJson('/assets/map-world.json'), loadPart('base')]);
    if (!geometry) throw Error('Missing world map');
    const baseData = dataCache.get('base')            ;
    baseData.geo = geometry             ;
    viewport.innerHTML = atlasShell;
    for (const el of viewport.querySelectorAll             ('[data-en]')) {
      if (english) el.textContent = el.dataset.en || '';
    }
    for (const el of viewport.querySelectorAll             ('[data-en-aria]')) {
      if (english) {
        el.setAttribute('aria-label', el.dataset.enAria || '');
        if (el.hasAttribute('title')) el.title = el.dataset.enAria || '';
      }
    }
    startAtlas(baseData);
  } catch (cause) {
    progress({ cause });
  }
}

function regionTitle(name        ) {
  const names                         = {
    'Кавказ и Аравия': 'Caucasus and Arabia',
    Кавказ: 'Caucasus',
    'Восточная Европа': 'Eastern Europe',
    'По берегам Балтики': 'Baltic shores',
    'Западная Европа': 'Western Europe',
    'От Балкан до Кавказа': 'Balkans to the Caucasus',
    Средиземноморье: 'Mediterranean',
    'Атлантическое побережье': 'Atlantic coast',
    'Британские острова и континент': 'British Isles and mainland Europe',
    'Западное Средиземноморье': 'Western Mediterranean',
    'От Балтики до Индии': 'Baltic to India',
    'Восточный Кавказ': 'Eastern Caucasus',
    Европа: 'Europe',
    'Север Европы': 'Northern Europe',
    'Южный Кавказ': 'South Caucasus',
    Аравия: 'Arabia',
    'Север Африки': 'North Africa',
    'По сторонам Европы': 'Across Europe',
    'На Северном Кавказе': 'North Caucasus',
  };
  return (
    names[name] ||
    name
      .replace(/^Внутри /, 'Inside ')
      .replace(/^Две ветки /, 'Two branches of ')
      .replace(/^Подветки /, 'Branches of ')
  );
}

function startAtlas(initial){
// Aggregates are loaded on demand. Country and region counts stay separate.
                              
                                             
                          
                                 
                                                
                                     
                                                    
                                                                                                     
                                       
                                                                           
                  
                 
                                  
            
            
                  
                        
                              
  
                
                
                     
                    
                 
                  
                            
                              
  
                 
                                                     
                               
                                                              
             
                 
                     
  
                                                                                           
                 
                                       
                 
                    
                  
                                        
                                     
  
                                  
                                                                                                                                 
                                                                                               
                                                                            
                                                                                                                                
                                                                                         
                                                                                                                
                                                                                        
                                                                                                                           
                                                                     
                   
            
            
               
                 
                          
                      
                
  
                                             
                                          
             
                
               
                   
                 
                   
               
                 
                
                
                
                 
            
                              
                           
                              
                                                   
                                                       
                
                  
                      
                         
  
                        
                                                                 
                                                                        
  
function byId                                     (id        )    {
  const x = ui.getElementById(id);
  if (!x) throw Error('Missing element ' + id);
  return x     ;
}
const base = initial,
  geo = base.geo,
  ver = base.v;
const units = base.units,
  placeBySlug = new Map(units.map((u, i) => [u.slug, i]));
const simpleDate = (iso        ) => (english ? iso : iso.split('-').reverse().join('.'));
const integer = new Intl.NumberFormat(locale),
  decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
const fmt = (n        ) => integer.format(n),
  dec = (n        ) => decimal.format(n);
const pct = (fraction        , digits = 1) =>
  !Number.isFinite(fraction) ? '—' : (fraction * 100).toFixed(digits).replace('.', english ? '.' : ',') + '%';
const percent = (n        , whole        ) => (whole ? pct(n / whole) : '—');
const guard = (val        , a        , b        ) => Math.max(a, Math.min(val, b));
const esc = (v         ) =>
  String(v).replace(/[&<>"']/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[k] );
const ruSort = (a        , b        ) => a.localeCompare(b, locale);
const dateLine = (d         ) => (d === 'y' ? tr('Y-ДНК', 'Y-DNA') : tr('мтДНК', 'mtDNA'));
const getArea = (slug        ) => units[placeBySlug.get(slug) ?? -1];
const areaName = (slug        ) => getArea(slug)?.name || slug;
const zones                                 = {
  world: [tr('Весь мир', 'World'), [0, 0, 1000, 445]],
  europe: [tr('Европа', 'Europe'), [436, 22, 157, 105]],
  caucasus: [tr('Кавказ', 'Caucasus'), [563, 82, 30, 20]],
  highland: [tr('Северный Кавказ', 'North Caucasus'), [565, 84, 24, 12.5]],
  westasia: [tr('Кавказ и Аравия', 'Caucasus and Arabia'), [529, 76, 108, 119]],
  middle: [tr('Ближний Восток', 'Middle East'), [531, 91, 104, 86]],
  eastEU: [tr('Восточная Европа', 'Eastern Europe'), [483, 38, 95, 67]],
  baltic: [tr('Балтика', 'Baltic'), [464, 13, 111, 85]],
  atlantic: [tr('Атлантика', 'Atlantic'), [427, 34, 90, 90]],
  med: [tr('Средиземноморье', 'Mediterranean'), [432, 64, 167, 90]],
  asia: [tr('Евразия', 'Eurasia'), [459, 20, 288, 165]],
  north: [tr('Северная Америка', 'North America'), geo.views['north-america']],
  south: [tr('Южная Америка', 'South America'), geo.views['south-america']],
  africa: [tr('Африка', 'Africa'), geo.views.africa],
  southAsia: [tr('Южная Азия', 'South Asia'), geo.views['south-asia']],
  eastAsia: [tr('Восточная Азия', 'East Asia'), geo.views['east-asia']],
  central: [tr('Средняя Азия', 'Central Asia'), [590, 60, 137, 80]],
};
const iconPaths                         = {
  download: 'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
  search: 'M11 3a7 7 0 1 0 .1 0M16 16l5 5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  tree: 'M12 3v6m-7 5V9h14v5M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4zM12 9v5M10 2h4v3h-4z',
  kin: 'M3 16C6 1 18 1 21 16M5 16c3-7 11-7 14 0M3 16a2 2 0 1 0 .1 0M21 16a2 2 0 1 0 .1 0',
  ancient: 'M12 2a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7ZM12 6a3 3 0 1 0 .1 0Z',
  flow: 'M2 7c7 0 5-6 12-3s3 4 8 3M2 13c6 0 7-7 12-4s4 5 8 4M2 19c6 0 6-7 12-4s3 5 8 4',
  copy: 'M9 9h11v12H9zM15 5V3H4v12h2',
  pin: 'M12 3v3m0 12v3M3 12h3m12 0h3M12 5a7 7 0 1 0 .1 0M12 11a1 1 0 1 0 .1 0',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  collapse: 'M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  back: 'M19 12H5m7-7-7 7 7 7',
  info: 'M12 2a10 10 0 1 0 .1 0M12 11v6M12 7v.25',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM12 10a3.5 3.5 0 1 0 .1 0Z',
  reset: 'M4 6v5h5M4 11a8 8 0 1 1 2 7',
  labels: 'M3 18 8 5l5 13M5 14h6m4-4a3 3 0 0 1 6 1v7m0-5h-3a2.5 2.5 0 1 0 3 3',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  check: 'm4 12 5 5L20 6',
  close: 'M5 5l14 14m0-14L5 19',
};
const ico = (k        ) =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  iconPaths[k] +
  '"/></svg>';
const palette = ['#2475b8', '#d0752f', '#138775', '#8959b1', '#cd5767', '#779129', '#218fa3', '#a36248'];
const inkBlue = '#1771af',
  inkWarm = '#ce6430';
const dot = (fill        ) => '<i aria-hidden="true" class="sw" style="--sw:' + esc(fill) + '"></i>';
function metric(label        , value        , note = '') {
  return (
    '<div class="metric"><span>' +
    esc(label) +
    '</span><strong>' +
    esc(value) +
    '</strong>' +
    (note ? '<small>' + esc(note) + '</small>' : '') +
    '</div>'
  );
}
const note = (title        , body        ) => '<div class="method"><h3>' + esc(title) + '</h3><p>' + body + '</p></div>';
const lineChoices           = [
  ['y', tr('Y-ДНК', 'Y-DNA')],
  ['mt', tr('мтДНК', 'mtDNA')],
];
const modes                       = {
  tree: tr('Ветки', 'Branches'),
  kin: tr('Общие линии', 'Shared lines'),
  ancient: tr('Памятники', 'Ancient sites'),
  flow: tr('Переходы', 'Transitions'),
};

const proj = (lat        , lon        ) => EqEarth.toMap(geo.proj, lon, lat);
const toRad = Math.PI / 180;
function parallel(y        )        {
  const c = geo.proj,
    m = Math.sqrt(3) / 2;
  const north = (c.y1 - y / c.k) / 6378137;
  let p = north / 1.34,
    d = 0;
  for (let i = 0; i < 5; i++) {
    const q = p * p,
      w = q * q * q;
    d = 1.340264 - 3 * 0.081106 * q + w * (7 * 0.000893 + 9 * 0.003796 * q);
    p -= (p * (1.340264 - 0.081106 * q + w * (0.000893 + 0.003796 * q)) - north) / d;
  }
  if (Math.abs(Math.sin(p) / m) > 1 || Math.abs(p) > 1.05) return [NaN, NaN];
  return [Math.asin(Math.sin(p) / m) / toRad, (m * d) / Math.cos(p) / toRad / c.k / 6378137];
}
const wrap = (lon        ) => ((((lon + 540) % 360) + 360) % 360) - 180;
function unproject(xy       )        {
  const [lat, k] = parallel(xy[1]),
    p = geo.proj;
  const l = (xy[0] + p.x0 * p.k) * k;
  return Math.abs(l) > 180 + 1e-8 ? [NaN, NaN] : [lat, wrap(l + p.lon0)];
}
function km(lat        , lon        , b        , c        ) {
  const a =
    Math.sin(((b - lat) * toRad) / 2) ** 2 + Math.cos(lat * toRad) * Math.cos(b * toRad) * Math.sin(((c - lon) * toRad) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(a)));
}
const coordinateNumber = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
const coordinates = (lat        , lon        ) =>
  coordinateNumber.format(Math.abs(lat)) +
  '° ' +
  (lat < 0 ? tr('ю.', 'S') : tr('с.', 'N')) +
  tr(' ш. · ', ' · ') +
  coordinateNumber.format(Math.abs(lon)) +
  '° ' +
  (lon < 0 ? tr('з.', 'W') : tr('в.', 'E')) +
  tr(' д.', '');
function fitBox(pts         , min = 6, pad = 0.2)       {
  if (!pts.length) return zones.world[1];
  let x = Infinity,
    y = Infinity,
    x2 = -Infinity,
    y2 = -Infinity;
  for (const [a, b] of pts) {
    x = Math.min(x, a);
    y = Math.min(y, b);
    x2 = Math.max(x2, a);
    y2 = Math.max(y2, b);
  }
  const w = Math.min(1000, Math.max(min, (x2 - x) * (1 + 2 * pad)));
  const h = Math.min(445, Math.max(min * 0.66, (y2 - y) * (1 + 2 * pad)));
  return [(x + x2 - w) / 2, (y + y2 - h) / 2, w, h];
}
const clipBox = (r      )       => {
  const w = guard(r[2], 0.75, 1000),
    h = guard(r[3], 0.5, 650);
  return [guard(r[0], -w * 0.45, 1000 - w * 0.55), guard(r[1], -h * 0.45, 445 - h * 0.55), w, h];
};
function moveBox(r      , scale        , anchor        )       {
  const center        = [r[0] + r[2] / 2, r[1] + r[3] / 2];
  return clipBox(mapZoomBox(r, scale, anchor || center, [0.75, 0.5], [1000, 650]));
}
const rectState = mapBoxText;
const sum = (values          ) => values.reduce((a, b) => a + b, 0);
function sparseCount(series          , u        , width        , offset        ) {
  let lo = 0,
    hi = series.length / width;
  while (lo < hi) {
    const mid = (lo + hi) >> 1,
      key = series[mid * width];
    if (key === u) return series[mid * width + offset];
    if (key < u) lo = mid + 1;
    else hi = mid;
  }
  return 0;
}
function mix(a        , b        , f        ) {
  const n = parseInt(a.slice(1), 16),
    m = parseInt(b.slice(1), 16),
    t = guard(f, 0, 1);
  return (
    '#' +
    [16, 8, 0]
      .map((shift) =>
        Math.round(((n >> shift) & 255) * (1 - t) + ((m >> shift) & 255) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

                                                                                      
                                                
const intersects = (a         , b         ) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
const geometry = geo.units
  .map((u) => ({ id: u.id, path: new Path2D(u.d) }))
  .sort(
    (a, b) => Number(!!geo.parents[a.id] || !!getArea(a.id)?.parent) - Number(!!geo.parents[b.id] || !!getArea(b.id)?.parent),
  );
const polygons = new Map(geometry.map((g) => [g.id, g.path]));
const coast = new Path2D();
for (const u of geometry) coast.addPath(u.path);
const borders = new Path2D(geo.borders);
const landMask = document.createElement('canvas').getContext('2d') ;
const onLandCache = new Map                 ();
function onLand(at       ) {
  const k = at.join(',');
  if (!onLandCache.has(k)) onLandCache.set(k, landMask.isPointInPath(coast, ...proj(...at)));
  return onLandCache.get(k) ;
}
function landAt(lat        , lon        )               {
  const xy = gridPoint(lat, lon);
  if (onLand(xy)) return xy;
  const nearby          = [];
  for (const a of [-0.25, 0, 0.25])
    for (const b of [-0.25, 0, 0.25]) {
      const v        = [xy[0] + a, wrap(xy[1] + b)];
      if (onLand(v)) nearby.push(v);
    }
  return nearby.sort((a, b) => km(...a, lat, lon) - km(...b, lat, lon))[0] || null;
}
const nameCache = new Map                ();
function unitAtPoint(at       ) {
  const k = at.join(',');
  if (nameCache.has(k)) return nameCache.get(k) ;
  const [x, y] = proj(...at);
  let name = '';
  for (let i = geometry.length - 1; i >= 0; i--) {
    const u = geometry[i],
      b = bounds.get(u.id);
    if (b && b[2] && (x < b[0] || x > b[0] + b[2] || y < b[1] || y > b[1] + b[3])) continue;
    if (landMask.isPointInPath(u.path, x, y)) {
      name = getArea(u.id)?.name || '';
      break;
    }
  }
  nameCache.set(k, name);
  return name;
}
const bounds = new Map              ();
function findBounds() {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('width', '0');
  s.setAttribute('height', '0');
  s.style.position = 'absolute';
  document.body.append(s);
  for (const u of geo.units) {
    const p = document.createElementNS(s.namespaceURI, 'path')                  ;
    p.setAttribute('d', u.d);
    s.append(p);
    const { x, y, width, height } = p.getBBox();
    bounds.set(u.id, [x, y, width, height]);
  }
  s.remove();
}
function themeColors(night         ) {
  return night
    ? {
        sea: '#142735',
        land: '#334655',
        line: '#526775',
        halo: '#101c27',
        ink: '#f6f7ed',
        soft: '#bed0d9',
        panel: '#1a2e3b',
        edge: '#263942',
        hatch: '#5e7180',
        grid: '#2e4352',
        active: '#fbd56a',
      }
    : {
        sea: '#dfeff3',
        land: '#fcfbf6',
        line: '#a4b9bf',
        halo: '#fffef8',
        ink: '#142e3a',
        soft: '#435d6b',
        panel: '#ffffff',
        edge: '#f9fbfc',
        hatch: '#b5c5c6',
        grid: '#c9e1e6',
        active: '#193440',
      };
}
class Painter {
  ctx                          ;
  w        ;
  h        ;
  box      ;
  scale        ;
  left        ;
  top        ;
  colors                                ;
  night         ;
  occupied            = [];
  spots            = [];
  ratio        ;
  labels         ;
  blocked            = [];
  constructor(
    canvas                   ,
    box      ,
    width        ,
    height        ,
    ratio        ,
    night         ,
    labels         ,
    off = false,
  ) {
    this.w = width;
    this.h = height;
    this.box = box;
    this.night = night;
    this.colors = themeColors(night);
    this.labels = labels;
    this.ratio = ratio;
    this.scale = Math.min(width / box[2], height / box[3]);
    this.left = box[0] - (width / this.scale - box[2]) / 2;
    this.top = box[1] - (height / this.scale - box[3]) / 2;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const ctx = (this.ctx = canvas.getContext('2d') );
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.fillStyle = this.colors.sea;
    ctx.fillRect(0, 0, width, height);
    if (!off)
      this.blocked = [
        [0, height - 25, 140, height],
      ];
    this.occupied = this.blocked.slice();
  }
  xy([x, y]       )        {
    return [(x - this.left) * this.scale, (y - this.top) * this.scale];
  }
  world(x        , y        )        {
    return [this.left + x / this.scale, this.top + y / this.scale];
  }
  on(x        , y        , m = 0) {
    return x >= -m && x <= this.w + m && y >= -m && y <= this.h + m;
  }
  get dark() {
    return this.night;
  }
  visible(id        ) {
    const b = bounds.get(id);
    return (
      !b ||
      b[2] === 0 ||
      (b[0] < this.left + this.w / this.scale &&
        b[0] + b[2] > this.left &&
        b[1] < this.top + this.h / this.scale &&
        b[1] + b[3] > this.top)
    );
  }
  baseTransform() {
    const k = this.scale * this.ratio;
    this.ctx.setTransform(k, 0, 0, k, -this.left * k, -this.top * k);
  }
  clipLand() {
    const g = this.ctx;
    this.baseTransform();
    g.clip(coast);
    g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
  }
  graticule() {
    const g = this.ctx;
    const step =
      this.scale < 1.6 ? 30 : this.scale < 5 ? 15 : this.scale < 14 ? 5 : this.scale < 45 ? 2 : this.scale < 120 ? 1 : 0.5;
    const se = this.colors.grid;
    g.save();
    g.strokeStyle = se;
    g.lineWidth = 0.65;
    g.beginPath();
    for (let i = -85; i <= 85; i += step) {
      const a = Math.round(i / step) * step;
      if (Math.abs(a) >= 90) continue;
      const [x, y] = this.xy(proj(a, geo.proj.lon0 - 179.99));
      if (y < 0 || y > this.h) continue;
      g.moveTo(x, y);
      g.lineTo(this.xy(proj(a, geo.proj.lon0 + 179.99))[0], y);
    }
    const [south] = parallel(this.top + this.h / this.scale),
      [north] = parallel(this.top);
    const lo = Number.isFinite(south) ? south - 2 : -90,
      hi = Number.isFinite(north) ? north + 2 : 90;
    for (let j = -180; j < 180; j += step) {
      const o = wrap(j);
      const n = guard(Math.ceil((hi - lo) / 1.8), 8, 110);
      let started = false;
      for (let i = 0; i <= n; i++) {
        const [x, y] = this.xy(proj(guard(lo + ((hi - lo) * i) / n, -90, 90), o));
        if (!started) {
          g.moveTo(x, y);
          started = true;
        } else g.lineTo(x, y);
      }
    }
    g.stroke();
    g.restore();
  }
  land(styles                         , fillHoles = true) {
    if (gridLines) this.graticule();
    const g = this.ctx,
      c = this.colors;
    g.save();
    this.baseTransform();
    const active                                   = [];
    const hatchPaths           = [];
    for (const u of geometry) {
      if (!this.visible(u.id)) continue;
      const st = styles?.get(u.id);
      if (st?.fill === 'inherit') continue;
      g.fillStyle = st?.fill && st.fill !== 'hatch' ? st.fill : c.land;
      g.fill(u.path);
      if (st?.fill === 'hatch' || (fillHoles && u.id === 'x-ru-ua')) hatchPaths.push(u.path);
      if (st?.selected) active.push({ path: u.path, edge: st.edge || c.active });
      g.lineWidth = (this.scale > 12 ? 0.86 : 0.5) / this.scale;
      g.strokeStyle = styles && st?.fill && st.fill !== 'hatch' ? c.edge : c.line;
      if (borderLines) g.stroke(u.path);
    }
    if (hatchPaths.length) {
      g.save();
      const p = new Path2D();
      for (const path of hatchPaths) p.addPath(path);
      g.clip(p);
      g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
      g.strokeStyle = c.hatch;
      g.lineWidth = 1;
      g.beginPath();
      for (let x = -this.h; x < this.w; x += 6) {
        g.moveTo(x, this.h);
        g.lineTo(x + this.h, 0);
      }
      g.stroke();
      g.restore();
    }
    g.strokeStyle = c.line;
    g.lineWidth = 0.65 / this.scale;
    if (borderLines) g.stroke(borders);
    for (const it of active) {
      g.strokeStyle = c.halo;
      g.lineWidth = 4.1 / this.scale;
      g.stroke(it.path);
      g.strokeStyle = it.edge;
      g.lineWidth = 2.1 / this.scale;
      g.stroke(it.path);
    }
    g.restore();
  }
  contains(path        , world       ) {
    const g = this.ctx;
    g.save();
    g.resetTransform();
    const inside = g.isPointInPath(path, ...world);
    g.restore();
    return inside;
  }
  territory(xy       ) {
    for (let i = geometry.length - 1; i >= 0; i--) {
      const u = geometry[i],
        b = bounds.get(u.id);
      if (b && b[2] && (xy[0] < b[0] || xy[0] > b[0] + b[2] || xy[1] < b[1] || xy[1] > b[1] + b[3])) continue;
      if (this.contains(u.path, xy)) return u.id;
    }
    return null;
  }
  circle(x        , y        , r        , fill        , stroke = '', lw = 1) {
    const g = this.ctx;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.lineWidth = lw;
      g.strokeStyle = stroke;
      g.stroke();
    }
  }
  mark(x        , y        , r        , title        , action            ) {
    this.spots.push({ x, y, r: Math.max(10, r), title, action });
  }
  find(x        , y        ) {
    let best                     ,
      dist = Infinity;
    for (const s of this.spots) {
      const d = Math.hypot(s.x - x, s.y - y);
      if (d <= s.r && d < dist) {
        dist = d;
        best = s;
      }
    }
    return best;
  }
  text(
    { x, y, text, size = 13, color, align = 'center', important = false }            ,
    pad = 3,
    permit                                    ,
  ) {
    const g = this.ctx;
    g.font = (important ? '600 ' : '500 ') + size + 'px Atlas, system-ui, sans-serif';
    const width = g.measureText(text).width;
    const x0 = align === 'left' ? x : align === 'right' ? x - width : x - width / 2;
    const rect          = [x0 - pad, y - size * 0.61 - pad, x0 + width + pad, y + size * 0.61 + pad];
    if (
      rect[0] < 1 ||
      rect[2] > this.w - 1 ||
      rect[1] < 1 ||
      rect[3] > this.h - 1 ||
      this.occupied.some((b) => intersects(b, rect))
    )
      return false;
    if (permit && !permit(x, y)) return false;
    g.save();
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.strokeStyle = this.colors.halo;
    g.lineWidth = important ? 3.8 : 3;
    g.strokeText(text, x, y);
    g.fillStyle = color || this.colors.ink;
    g.fillText(text, x, y);
    g.restore();
    this.occupied.push(rect);
    return true;
  }
  names(limit = 24, ignore = new Set        ()) {
    if (!this.labels) return;
    const chosen = units
      .filter((u) => u.pt && this.visible(u.slug) && !ignore.has(u.slug))
      .sort((a, b) => area(b.slug) - area(a.slug));
    let n = 0;
    for (const u of chosen) {
      const [x, y] = this.xy(u.pt );
      if (!this.on(x, y) || area(u.slug) * this.scale * this.scale < 550) continue;
      if (this.text({ x, y, text: u.name, size: this.w < 500 ? 11 : 12, color: this.colors.soft }, 5) && ++n >= limit) break;
    }
  }
}
function area(id        ) {
  const b = bounds.get(id);
  return b ? b[2] * b[3] : 0;
}

let mode       = 'tree',
  dark = false,
  big = false,
  labels = true,
  borderLines = true,
  gridLines = true,
  showLegend = true,
  layerMenu = false,
  info = false;
let raw                 , canonical                 , card      , painter         ;
let chosenZone = '',
  customRect              = null;
let handlers = new Map                             ();
let rangeCallback                                   ;
const media = matchMedia('(prefers-color-scheme: dark)');
function bind(name        , fn                     ) {
  if (handlers.has(name)) throw Error('Repeated action ' + name);
  handlers.set(name, fn);
  return ' data-action="' + esc(name) + '"';
}
function use(k        , fallback        , accept                         = (v) => v !== '') {
  const str = raw.get(k);
  const val = str !== null && accept(str) ? str : fallback;
  canonical.set(k, val);
  return val;
}
function oneOf                  (k        , values              , fallback   )    {
  return use(k, fallback, (v) => values.includes(v     ))     ;
}
function numeric(k        , values          , fallback        ) {
  return Number(use(k, String(fallback), (s) => values.map(String).includes(s)));
}
function flag(k        , on = false) {
  return oneOf(k, ['0', '1'], on ? '1' : '0') === '1';
}
function save(push         ) {
  const query = new URLSearchParams(canonical);
  query.delete('v');
  query.sort();
  const h = '#v=' + mode + '&' + query.toString();
  if (h === location.hash) return;
  try {
    history[push ? 'pushState' : 'replaceState'](null, '', h);
    currentHash = location.hash;
  } catch {
    location.hash = h;
  }
}
function change(values       , opts                                                           = {}) {
  const params = new URLSearchParams(canonical);
  if (opts.reset) {
    params.delete('area');
    params.delete('cam');
  }
  for (const [k, v] of Object.entries(values)) {
    if (v === null) params.delete(k);
    else params.set(k, String(v));
  }
  update(params, !opts.replace, opts.scroll);
}
function openMode(m      , values        = {}) {
  const params = new URLSearchParams({ v: m, labels: canonical.get('labels') || '1' });
  for (const [k, v] of Object.entries(values)) if (v !== null) params.set(k, String(v));
  update(params, true, false);
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function btn(id        , html        , fn            , cls = '', active          , title         ) {
  return (
    '<button type="button" class="' +
    cls +
    '"' +
    bind(id, fn) +
    (active !== undefined ? ' aria-pressed="' + active + '"' : '') +
    (title ? ' aria-label="' + esc(title) + '" title="' + esc(title) + '"' : '') +
    '>' +
    html +
    '</button>'
  );
}
function segment(id        , title        , values          , selected        , fn                     , cls = '') {
  return (
    '<div class="seg ' +
    cls +
    '" role="group" aria-label="' +
    esc(title) +
    '">' +
    values
      .map(([k, label]) =>
        btn(
          id + '-' + k,
          esc(label),
          () => {
            if (k !== selected) fn(k);
          },
          '',
          k === selected,
        ),
      )
      .join('') +
    '</div>'
  );
}
function selectField(id        , title        , values          , selected        , fn                     , cls = '') {
  return (
    '<label class="field ' +
    cls +
    '"><span>' +
    esc(title) +
    '</span><select autocomplete="off"' +
    bind(id, fn) +
    '>' +
    values
      .map(
        ([k, label]) => '<option value="' + esc(k) + '"' + (selected === k ? ' selected' : '') + '>' + esc(label) + '</option>',
      )
      .join('') +
    '</select></label>'
  );
}
function toggle(id        , title        , checked         , fn            ) {
  return (
    '<label class="toggle"><input type="checkbox" autocomplete="off"' +
    (checked ? ' checked' : '') +
    bind(id, fn) +
    '><span>' +
    esc(title) +
    '</span></label>'
  );
}
function pills(title        , values                                            , prefix = 'case') {
  return (
    '<div class="cases"><span class="overline">' +
    esc(title) +
    '</span><div class="links">' +
    values.map(([s, fn], i) => btn(prefix + i, esc(s), fn, 'linkbtn')).join('') +
    '</div></div>'
  );
}
function legendChip(label        , color        ) {
  return '<span class="legend-item">' + dot(color) + esc(label) + '</span>';
}
function stat(label        , v        , detail        ) {
  return (
    '<div class="stat"><div class="label">' + esc(label) + '</div><b>' + esc(v) + '</b><span>' + esc(detail) + '</span></div>'
  );
}
function territorySelect(id        , caption        , slug        , fn                     , allowed = (_s        ) => true) {
  const options = units
    .filter((x) => allowed(x.slug))
    .map        ((u) => [u.slug, u.name])
    .sort((a, b) => ruSort(a[1], b[1]));
  if (slug === 'none') options.unshift(['none', tr('Выберите территорию', 'Choose a place')]);
  return selectField(id, caption, options, slug, fn, 'grow');
}
function jumpToPoint(pt              , minSpan = 45)        {
  if (!pt) return {};
  const b = currentBox(),
    pad = b[2] * 0.08;
  if (pt[0] > b[0] + pad && pt[0] < b[0] + b[2] - pad && pt[1] > b[1] + pad && pt[1] < b[1] + b[3] - pad) return {};
  return { cam: rectState(fitBox([pt], minSpan)), area: null };
}
function currentBox()       {
  return customRect || (chosenZone ? zones[chosenZone][1] : card.box);
}
// Removing a selection must not recalculate a camera fitted to the old selection.
function unselect(values       ) {
  change({ ...(!customRect && !chosenZone ? { cam: rectState(currentBox()) } : {}), ...values });
}
function setCamera(r      , push         ) {
  customRect = clipBox(r);
  chosenZone = '';
  canonical.delete('area');
  canonical.set('cam', rectState(customRect));
  save(push);
  byId                   ('region').value = 'custom';
  redraw();
}
function resetCamera() {
  change({ cam: null, area: null });
}
function focusStage() {
  if (!big && window.innerWidth < 900) byId('map-top').scrollIntoView({ block: 'start', behavior: 'instant' });
}
function tone(hex        ) {
  return dark ? mix(hex, '#efffff', 0.13) : hex;
}
function callout(title        , html        ) {
  return '<div class="callout"><strong>' + esc(title) + '</strong><p>' + html + '</p></div>';
}
function stackBar(parts                                             , total        ) {
  return (
    '<div class="stack">' +
    parts
      .filter((s) => s.n > 0 && total > 0)
      .map(
        (x) =>
          '<span style="background:' +
          x.fill +
          ';width:' +
          (100 * x.n) / total +
          '%" title="' +
          esc(x.text + ' · ' + fmt(x.n)) +
          '"></span>',
      )
      .join('') +
    '</div>'
  );
}

                                                                             
                                                                                      
const searchIndexes = new Map                      ();
const tokenize = (s        ) => s.toUpperCase().replace(/[-_ .’']/g, '');
function treeCatalog(d         , src        )               {
  const key = d + src;
  if (!searchIndexes.has(key)) {
    const { data } = treeIndex(d);
    const items = data.nodes
      .map(([id, tag, up, , counts]) => {
        let n = 0;
        for (let j = 0; j < counts.length; j += 3) if (!src || !units[counts[j]].parent) n += counts[j + 1 + src];
        const tags = [id, tag];
        if (d === 'y' && up) tags.push(id.replace(/^[A-Z]+-/, ''));
        const title = tag && tag !== id && up ? tag + ' · ' + id : id;
        return { id, title, n, tokens: [...new Set(tags.filter(Boolean).map(tokenize))] };
      })
      .sort((a, b) => b.n - a.n || a.title.localeCompare(b.title, 'en'));
    searchIndexes.set(key, items);
  }
  return searchIndexes.get(key) ;
}
function findBranches(items              , s        ) {
  const prefix = tokenize(s);
  const hits = items.filter((x) => x.tokens.some((t) => t.startsWith(prefix)));
  hits.sort((a, b) => Number(b.tokens.includes(prefix)) - Number(a.tokens.includes(prefix)));
  return hits;
}
function searchMatches(search        , value        ) {
  const target = byId('matches');
  const hits = value === '~' ? [] : findBranches(search.items, value);
  const group = hits.slice(0, 8);
  byId('match-info').textContent = hits.length
    ? tr('Показано ', 'Showing ') + group.length + tr(' из ', ' of ') + fmt(hits.length)
    : tr('Такой ветки в этом срезе нет. Попробуйте другое обозначение.', 'No match in this dataset. Try another branch name.');
  target.replaceChildren();
  for (const entry of group) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'found';
    button.innerHTML = '<span>' + esc(entry.title) + '</span><small>' + fmt(entry.n) + '</small>' + ico('right');
    button.onclick = () => search.pick(entry.id);
    target.append(button);
  }
  return hits.length;
}
function drawSearch(search         ) {
  const box = byId('finder');
  box.hidden = !search;
  if (!search) return;
  const query = raw.get('q') || '';
  const ok = query.length <= 32 && /^[a-zA-Z0-9._’' -]*$/.test(query) && searchMatches(search, query) > 0;
  if (!ok) searchMatches(search, '~');
  const input = byId                  ('query');
  input.value = ok ? query : '';
  input.placeholder = search.placeholder;
  if (query) canonical.set('q', ok ? query : '~');
  input.oninput = () => {
    const q = input.value;
    const valid = q.length <= 32 && /^[a-zA-Z0-9._’' -]*$/.test(q);
    const n = searchMatches(search, valid ? q : '~');
    // Keep free text off links. Only known tree prefixes survive.
    if (!q) canonical.delete('q');
    else canonical.set('q', valid && n > 0 ? q : '~');
    save(false);
  };
  input.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      change({ find: 0, q: null });
    }
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      const first = byId('matches').querySelector('button');
      if (!first) return;
      e.preventDefault();
      if (e.key === 'Enter') first.click();
      else first.focus();
    }
  };
  byId('close-search').onclick = () => change({ find: 0, q: null });
}

const trees = new Map                                                        ();
function treeIndex(d         ) {
  let x = trees.get(d);
  if (!x) {
    const data = block          ('tree-' + d);
    x = { data, nodes: new Map(data.nodes.map((a) => [a[0], a])) };
    trees.set(d, x);
  }
  return x;
}
const shades                         = {
  R: '#377bc4',
  R1a: '#4999dc',
  R1b: '#245fad',
  R2: '#5a60bc',
  J: '#1b9b77',
  J1: '#138668',
  J2: '#46bd90',
  I: '#e9783b',
  I1: '#f39955',
  I2: '#d95c26',
  G: '#996139',
  G1: '#b77e4c',
  G2a: '#805235',
  E: '#db9b20',
  E1: '#ebb12c',
  E2: '#b88715',
  N: '#d86893',
  C: '#59863b',
  C2: '#467c38',
  O: '#9f3c82',
  O2: '#bb458b',
  T: '#cc4443',
  L: '#9055b6',
  Q: '#5e55b3',
  H: '#268caa',
  A: '#b34257',
  D: '#146583',
  B: '#a95399',
};
const mtPalette = [
  '#397dc3',
  '#d97532',
  '#18a37b',
  '#c69323',
  '#ce649b',
  '#a55e34',
  '#6042ad',
  '#cf5558',
  '#ac3778',
  '#49812b',
  '#865db0',
  '#217994',
  '#aa4233',
  '#966097',
  '#178c84',
  '#936722',
  '#657bac',
  '#906a44',
  '#be6851',
  '#5a854d',
  '#9d7958',
  '#6473a1',
  '#b65b80',
  '#a48b43',
  '#316b4d',
  '#586a94',
  '#d6884c',
];
function fillGroup(key        , d         , letters          ) {
  return tone(d === 'y' && shades[key] ? shades[key] : mtPalette[Math.max(0, letters.indexOf(key)) % mtPalette.length]);
}
function shortBranch(name        , tag        ) {
  return /^[A-Z][0-9][ab]?$/.test(tag) ? tag : name.replace(/^[A-Z]+-/, '');
}
function pathTo(n       , nodes                    ) {
  const chain = [n[0]];
  let k = n;
  while (k[2] && chain.length < 150) {
    k = nodes.get(k[2]) ;
    chain.push(k[0]);
  }
  const out = [chain[0]];
  let index = 0;
  while (index < chain.length - 1) {
    const from = chain[index];
    let best = index + 1;
    for (let i = chain.length - 1; i > index; i--)
      if (nodes.get(chain[i]) [3].includes(from)) {
        best = i;
        break;
      }
    out.push(chain[best]);
    index = best;
  }
  return out.reverse();
}
                   
                
               
                   
                  
                 
                
                
                   
                
                     
                         
                 
                    
  
function treeCard()       {
  const d = oneOf         ('dna', ['y', 'mt'], 'y');
  const { data, nodes } = treeIndex(d),
    root = 'all';
  const hasProjects = Boolean(ver.geo.snapshot) && data.totals.some(([, total]) => total > 0);
  const src = oneOf            ('src', hasProjects ? ['tree', 'geo'] : ['tree'], 'tree'),
    s = src === 'tree' ? 0 : 1;
  const given = raw.get('branch');
  if (given && !nodes.has(given) && Object.hasOwn(data.letterTags, given)) raw.set('branch', data.letterTags[given]);
  const key = use('branch', root, (id) => id === root || nodes.has(id));
  const find = flag('find', false);
  const top = key === root,
    n = nodes.get(key);
  const titleOf = (id        ) => (id === root ? tr('Все группы', 'All groups') : shortBranch(id, nodes.get(id)?.[1] || ''));
  const full = (id        ) => {
    const label = titleOf(id);
    return id === root || label === id || id.endsWith('-' + label) ? (id === root ? label : id) : label + ' · ' + id;
  };
  const branchTitle = titleOf(key);
  const kids = top ? data.letters : n [3];
  const canSplit = top || kids.length > 0;
  const share = canSplit && !top ? oneOf('paint', ['split', 'share'], 'split') === 'share' : !canSplit;
  const threshold = numeric('min', [3, 5, 10, 20, 50, 100, 200], top ? 50 : 20);
  const regions = flag('regions', true);
  const owner = (id        ) => (regions ? id : getArea(id)?.parent || id);
  for (const param of ['place', 'other']) if (raw.get(param)) raw.set(param, owner(raw.get(param) ));
  const empty = raw.get('place') === 'none';
  const clear = () => change({ place: 'none', other: null, compare: 0 });
  const selected = use('place', d === 'y' ? 'poland' : 'italy', (v) => placeBySlug.has(v));
  const other = use('other', selected === 'germany' ? 'poland' : 'germany', (v) => v !== selected && placeBySlug.has(v));
  const compare = !empty && flag('compare', !top),
    shaded = top && d === 'y' ? flag('shades', true) : true;
  if (empty) {
    canonical.set('place', 'none');
    canonical.delete('other');
    canonical.set('compare', '0');
  }
  const idx = placeBySlug.get(selected) ,
    bi = placeBySlug.get(other) ;
  const count = (id        , i        ) => (id === root ? data.totals[i][s] : sparseCount(nodes.get(id) [4], i, 3, s + 1));
  const tagColor = (k        ) =>
    top || (['R', 'I', 'J', 'G', 'E', 'O'].includes(key) && d === 'y' && shades[titleOf(k)])
      ? fillGroup(titleOf(k), d, data.letters)
      : tone(palette[Math.max(0, kids.indexOf(k)) % palette.length]);
  const unknown = dark ? '#526470' : '#cbd4da',
    tied = dark ? '#978b9a' : '#827989';
  const scale = dark
    ? ['#355462', '#426e79', '#548e8a', '#54b1a1', '#6bdbc0']
    : ['#d5ebe8', '#9cd8cd', '#51b79f', '#158571', '#00584d'];
  const pctLabel = (v        ) =>
    v > 0 && v < 0.000005 ? tr('менее 0,001%', 'under 0.001%') : pct(v, v > 0 && v < 0.001 ? 3 : v > 0 && v < 0.01 ? 2 : 1);
  const branchPercent = (n        , total        ) => (total ? pctLabel(n / total) : '—');
  const values               = units.map((_u, i) => {
    const total = count(root, i),
      baseN = count(key, i),
      parts = kids.map((k) => count(k, i));
    const max = Math.max(0, ...parts),
      leaders = kids.filter((_k, j) => parts[j] === max && max > 0);
    const residual = baseN - sum(parts);
    const group = leaders.length === 1 ? leaders[0] : '';
    const detail = top && group && data.detail[i][s] && data.detail[i][s] [0][0] === group ? data.detail[i][s] : null;
    const winner = group ? (detail ? data.letterTags[detail[0]] : group) : '';
    const shade =
      leaders.length > 1 ? tied : !group ? unknown : detail && shaded ? fillGroup(detail[0], d, data.letters) : tagColor(group);
    const denom = share ? total : baseN,
      ratio = denom ? (share ? baseN : max) / denom : 0;
    const leaderText = group ? titleOf(winner) : leaders.length > 1 ? leaders.map(titleOf).join('/') : '—';
    const leaderFraction = baseN ? max / baseN : 0;
    const headline = share ? pctLabel(ratio) : group && detail && !shaded ? titleOf(group) : leaderText;
    return {
      total,
      base: baseN,
      residual,
      parts,
      winner,
      group,
      shade,
      headline,
      ratio,
      leaderText,
      leaderFraction,
      detail: detail?.[1] || 0,
      eligible: denom >= threshold,
    };
  });
  const val = values[idx],
    valB = values[bi];
  const visible = [...new Set(units.filter((u) => polygons.has(u.slug)).map((u) => placeBySlug.get(owner(u.slug)) ))];
  const present = visible.filter((i) => values[i].eligible);
  const peak = Math.max(0, ...present.map((i) => values[i].ratio));
  const bp = [0.04, 0.16, 0.36, 0.64].map((x) => x * peak);
  const edgeLabel = (v        ) => pct(v, peak < 0.01 ? 3 : peak < 0.1 ? 2 : 1);
  const shadeShare = (r        ) => (!r ? unknown : scale[bp.filter((x) => r > x).length]);
  const colors = new Map                   (),
    legend = new Map                                                                ();
  const selectPlace = (id        , fly = false) => {
    if (id === 'none') {
      clear();
      return;
    }
    if (!getArea(id)) return;
    const delta        = { place: id, ...(id === other ? { other: selected } : {}), ...(fly ? jumpToPoint(getArea(id).pt) : {}) };
    change(delta);
  };
  for (const i of visible) {
    const u = units[i],
      r = values[i];
    const color = r.eligible ? (share ? shadeShare(r.ratio) : r.shade) : (share ? r.total : r.base) === 0 ? '' : 'hatch';
    colors.set(u.slug, {
      fill: color,
      selected: !empty && (i === idx || (compare && i === bi)),
      edge: i === idx ? undefined : tone('#a04b27'),
    });
    if (!r.eligible || share) continue;
    const id = r.winner ? (top && !shaded ? r.group : r.winner) : r.headline === '—' ? 'none' : 'tie';
    const l = legend.get(id) || {
      name: id === 'tie' ? tr('Поровну', 'Tied') : id === 'none' ? tr('Без уточнения', 'Unresolved') : titleOf(id),
      n: 0,
      color,
      go: r.winner ? id : '',
    };
    l.n++;
    legend.set(id, l);
  }
  if (!regions) {
    for (const u of units) if (u.parent && polygons.has(u.slug)) colors.set(u.slug, colors.get(u.parent) );
  }
  const jump = (id        ) => {
    const defaultMin = id === root ? 50 : 20;
    const support = id !== root ? Math.max(...visible.map((i) => count(id, i))) : 0;
    const limit = raw.has('min') ? threshold : defaultMin;
    const minimum =
      id === root ? 50 : Math.min(limit, defaultMin, support >= 20 ? 20 : support >= 10 ? 10 : support >= 5 ? 5 : 3);
    const candidates = visible.filter((i) => count(id, i) >= minimum).sort((a, b) => count(id, b) - count(id, a));
    const suggested = candidates.find((i) => i !== bi) ?? candidates[0];
    const focus = !empty && suggested !== undefined && count(id, idx) < minimum ? units[suggested] : null;
    const region = focus && focus.pt ? jumpToPoint(focus.pt) : {};
    change(
      {
        branch: id,
        find: 0,
        q: null,
        ...(focus?.slug === other ? { other: selected } : {}),
        paint: support < 3 && id !== root ? 'share' : null,
        min: minimum,
        compare: empty || id === root ? 0 : 1,
        shades: null,
        place: empty ? 'none' : focus?.slug || selected,
        ...region,
      },
      { scroll: true },
    );
  };
  const groups = [...legend.entries()].sort((a, b) => b[1].n - a[1].n || ruSort(a[1].name, b[1].name));
  const lowLabel = share
    ? tr('Выборка меньше ', 'Sample below ') + threshold
    : top
      ? tr('Меньше ', 'Fewer than ') + threshold + tr(' образцов', ' samples')
      : tr('Меньше ', 'Fewer than ') + threshold + (english ? ' ' + branchTitle + ' samples' : ' образцов ' + branchTitle);
  const flatSwatches           = share
    ? peak
      ? [
          ['0%', unknown],
          ...scale.map        ((c, i) => [
            i === 0
              ? tr('до ', 'up to ') + edgeLabel(bp[0])
              : i === 4
                ? tr('свыше ', 'over ') + edgeLabel(bp[3])
                : edgeLabel(bp[i - 1]) + ' – ' + edgeLabel(bp[i]),
            c,
          ]),
        ]
      : [['0%', unknown]]
    : groups.map(([, r]) => [r.name + ' · ' + fmt(r.n), r.color]);
  const legendHtml =
    (share
      ? flatSwatches.map(([l, c]) => legendChip(l, c)).join('')
      : groups
          .map(([k, r]) => {
            const inner = dot(r.color) + esc(r.name) + ' <em>' + fmt(r.n) + '</em>';
            return r.go
              ? btn('lg-' + k, inner + ico('right'), () => jump(r.go), 'legbtn', undefined, tr('Открыть ', 'Open ') + r.name)
              : '<span class="legend-item">' + inner + '</span>';
          })
          .join('')) +
    '<div class="legend-foot"><span><i class="sw hatched"></i>' +
    esc(lowLabel) +
    '</span><span>' +
    dot(dark ? '#334655' : '#f0f0eb') +
    tr('Нет данных</span>', 'No data</span>') +
    (share ? '' : tr('<span>Числа в легенде — территории</span>', '<span>Numbers count countries and regions</span>')) +
    '</div>';
  const trail = top ? [] : pathTo(n , nodes);
  const excluded = top ? [] : data.restricted[key] || [];
  const scopeWarning = excluded.length
    ? tr('Считаем только образцы группы ', 'Only samples in group ') +
      trail[0] +
      tr('. Отдельно в дереве сайта — ', '. The site counts these separately — ') +
      excluded.join(', ') +
      '.'
    : '';
  const route = trail.filter((_v, i) => i < 1 || i >= trail.length - 3);
  const crumbs =
    '<div class="crumbs">' +
    (top
      ? tr('<strong>Все группы</strong>', '<strong>All groups</strong>')
      : btn('home', tr('Все группы', 'All groups'), () => jump(root), 'quiet') +
        route
          .map(
            (k, i) =>
              ico('right') +
              (i === 1 && trail.length > route.length ? '<span>…</span>' + ico('right') : '') +
              (k === key ? '<strong>' + esc(full(k)) + '</strong>' : btn('bc' + i, esc(titleOf(k)), () => jump(k), 'quiet')),
          )
          .join('')) +
    '</div>';
  const defaults =
    d === 'y'
      ? ['R-M343', 'R-M420', 'J-M267', 'J-M172', 'J-Z1842', 'I-M253', 'I-P215', 'G-P15', 'E', 'N', 'O']
      : ['H', 'H1', 'U', 'U5', 'J', 'T', 'K', 'V', 'A', 'B', 'L'];
  const shortcuts = [...new Set([root, ...defaults, ...data.letters, ...(!top ? trail : []), ...kids])].filter(
    (x) => x === root || nodes.has(x),
  );
  const layerSwitch = toggle('regions', tr('Регионы отдельно', 'Show regions separately'), regions, () =>
    change({ regions: regions ? 0 : 1 }),
  );
  const showNames = raw.get('names') !== '0';
  if (!showNames) canonical.set('names', '0');
  const nameToggle = toggle('countryNames', tr('Названия стран', 'Country names'), labels && showNames, () =>
    change({ names: labels && showNames ? 0 : null, labels: 1 }),
  );
  const mapTools =
    '<div class="tree-tools">' +
    (top ? '' : crumbs) +
    layerSwitch +
    nameToggle +
    '</div>' +
    (scopeWarning ? '<div class="warn">' + esc(scopeWarning) + '</div>' : '');
  const finder                     = find
    ? {
        items: treeCatalog(d, s),
        pick: jump,
        placeholder:
          d === 'y'
            ? tr('Например, J1, Z1842 или R-M269', 'Try J1, Z1842 or R-M269')
            : tr('Например, H1a или U5b', 'Try H1a or U5b'),
      }
    : undefined;
  const controls =
    segment(
      'dna',
      tr('Линия', 'Line'),
      lineChoices.filter(([line]) => exists(dataKey('tree', line))),
      d,
      (k) => change({ dna: k, branch: null, paint: null, shades: null, min: 50, compare: 0 }),
    ) +
    (hasProjects
      ? segment(
          'src',
          tr('Источник', 'Source'),
          [
            ['tree', tr('Дерево', 'Tree')],
            ['geo', tr('Проекты', 'Projects')],
          ],
          src,
          (k) => change({ src: k }),
          'source',
        )
      : '') +
    '<div class="select-plus">' +
    selectField(
      'branch',
      tr('Группа или ветка', 'Group or branch'),
      shortcuts.map((id) => [id, full(id)]),
      key,
      jump,
      'branch',
    ) +
    btn(
      'treeSearch',
      ico('search'),
      () => {
        change({ find: find ? 0 : 1, q: null });
        if (!find) byId('query').focus();
      },
      'outline icon-btn',
      find,
      tr('Найти ветку', 'Find a branch'),
    ) +
    '</div>' +
    selectField(
      'min',
      tr('Минимум образцов', 'Minimum sample'),
      [3, 5, 10, 20, 50, 100, 200].map((x) => [String(x), tr('От ', 'At least ') + x]),
      String(threshold),
      (x) => change({ min: x }),
      'short',
    ) +
    (top && d === 'y'
      ? toggle('shade', tr('Оттенки и подписи веток', 'Branch shades and labels'), shaded, () =>
          change({ shades: shaded ? 0 : 1 }),
        )
      : !top && canSplit
        ? segment(
            'paint',
            tr('Раскраска', 'Colour by'),
            [
              ['split', tr('Подветки', 'Sub-branches')],
              ['share', branchTitle.length > 10 ? tr('Доля в выборке', 'Sample share') : tr('Доля ', 'Share of ') + branchTitle],
            ],
            share ? 'share' : 'split',
            (x) => change({ paint: x }),
            'allcol',
          )
        : '');
  const colorAt = (k        , i        ) => {
    const r = values[i];
    return top && r.detail && r.group === k && shaded ? r.shade : tagColor(k);
  };
  const summary = (r            ) => {
    if (!r.total) return tr('Нет данных', 'No data');
    if (!r.base && !share) return tr('В этой выборке ветка не найдена', 'Branch absent from this sample');
    if (share) return branchTitle + ' · ' + fmt(r.base) + tr(' из ', ' of ') + fmt(r.total) + ' · ' + pctLabel(r.ratio);
    if (!r.group)
      return r.headline === '—' ? tr('Нет разбивки', 'No breakdown') : r.headline + tr(' · по ', ' · each ') + pctLabel(r.ratio);
    const part = titleOf(r.group) + ' · ' + pctLabel(r.ratio);
    return part + (r.detail ? '   /   ' + r.leaderText + ' · ' + branchPercent(r.detail, r.total) : '');
  };
  const describe = (i        ) => {
    const v = values[i];
    return (
      units[i].name +
      ' · ' +
      summary(v) +
      (v.total
        ? '\n' +
          (top ? tr('Всего ', 'Total ') : branchTitle + ' · ') +
          fmt(v.base) +
          (v.eligible ? '' : tr(' · ниже порога', ' · below cutoff'))
        : '')
    );
  };
  const partInfo = (r            ) => {
    if (top)
      return (
        metric(
          tr('Всего ', 'Total ') + dateLine(d),
          fmt(r.total),
          src === 'geo' ? tr('на картах проектов', 'on project maps') : tr('в дереве FTDNA', 'in the FTDNA tree'),
        ) +
        metric(
          r.group ? tr('Доля ', 'Share of ') + titleOf(r.group) : tr('Первая группа', 'Leading group'),
          r.group ? pctLabel(r.ratio) : r.headline,
          r.detail ? r.leaderText + ' · ' + branchPercent(r.detail, r.total) : '',
        )
      );
    return (
      metric(
        branchTitle + tr(' в выборке', ' in sample'),
        branchPercent(r.base, r.total),
        fmt(r.base) + tr(' из ', ' of ') + fmt(r.total),
      ) +
      metric(
        tr('Среди ', 'Within ') + branchTitle,
        r.base && kids.length ? r.leaderText : '—',
        r.leaderFraction ? (r.group ? '' : tr('по ', 'each ')) + pctLabel(r.leaderFraction) : '',
      )
    );
  };
  const orderedKids = kids
    .map((k, i) => ({ k, i, a: val.parts[i], b: valB.parts[i] }))
    .filter((x) => !top || x.a > 0 || (compare && x.b > 0))
    .sort((x, y) => y.a - x.a || (compare ? y.b - x.b : 0));
  const drawStack = (i        ) =>
    stackBar(
      [
        ...orderedKids.map((x) => ({ text: titleOf(x.k), n: values[i].parts[x.i], fill: colorAt(x.k, i) })),
        { text: tr('Остаток', 'Other'), n: values[i].residual, fill: unknown },
      ],
      values[i].base,
    );
  const showKids = orderedKids.slice(0, top ? 8 : orderedKids.length);
  const bodyRow = (k        , a        , b        ) => {
    const title = k ? titleOf(k) : tr('Остаток', 'Other');
    if (compare) {
      const metric = (n        , v            ) =>
        '<span class="numcol"><b>' + branchPercent(n, v.base) + '</b><small>' + fmt(n) + '</small></span>';
      const meter = (n        , v            , i        ) =>
        '<span class="wing"><i style="width:' +
        (v.base ? (100 * n) / v.base : 0) +
        '%;background:' +
        (k ? colorAt(k, i) : unknown) +
        '"></i></span>';
      const contents =
        metric(a, val) +
        meter(a, val, idx) +
        '<span class="wing-label">' +
        esc(title) +
        (k ? ico('right') : '') +
        '</span>' +
        meter(b, valB, bi) +
        metric(b, valB);
      return k
        ? btn(
            'row-' + k,
            contents,
            () => jump(k),
            'wing-row',
            undefined,
            full(k) +
              ' · ' +
              areaName(selected) +
              ' ' +
              branchPercent(a, val.base) +
              ' · ' +
              areaName(other) +
              ' ' +
              branchPercent(b, valB.base),
          )
        : '<div class="wing-row">' + contents + '</div>';
    }
    const part = (n        , v            ) =>
      '<span class="numcol"><b>' + branchPercent(n, v.base) + '</b><small>' + fmt(n) + '</small></span>';
    return (
      '<div class="tree-row">' +
      (k
        ? btn(
            'row-' + k,
            dot(colorAt(k, idx)) + '<span>' + esc(title) + '</span>' + ico('right'),
            () => jump(k),
            'row-button',
            undefined,
            tr('Раскрыть ', 'Explore ') + full(k),
          )
        : '<span class="row-button">' + dot(unknown) + title + '</span>') +
      part(a, val) +
      '</div>'
    );
  };
  const extremes =
    compare && val.base && valB.base && kids.length
      ? orderedKids
          .slice()
          .sort((x, y) => Math.abs(y.a / val.base - y.b / valB.base) - Math.abs(x.a / val.base - x.b / valB.base))[0]
      : null;
  const delta = extremes ? Math.abs(extremes.a / val.base - extremes.b / valB.base) : 0;
  // The largest gap can belong to a group that is rare in the first sample.
  const extraRow = extremes && delta >= 0.001 && !showKids.includes(extremes) ? extremes : null;
  const difference =
    extremes && delta >= 0.001
      ? tr(
          '<p class="diff-note">Наибольшая разница среди сравниваемых веток — <strong>',
          '<p class="diff-note">Largest gap among the branches shown — <strong>',
        ) +
        esc(titleOf(extremes.k)) +
        ' · ' +
        dec(delta * 100) +
        tr(' п. п.</strong></p>', ' pp</strong></p>')
      : '';
  const topDetail =
    top && val.detail
      ? btn(
          'detail',
          dot(val.shade) +
            tr('Внутри ', 'Within ') +
            titleOf(val.group) +
            ' · ' +
            esc(val.leaderText) +
            ' ' +
            branchPercent(val.detail, val.parts[kids.indexOf(val.group)]) +
            ico('right'),
          () => jump(val.winner),
          'callbtn',
        )
      : '';
  const pairOptions           = !top
    ? base.pairs[d]
        .filter((x) => kids.includes(x.a) && kids.includes(x.b))
        .map((x) => [x.a + '~' + x.b, titleOf(x.a) + ' / ' + titleOf(x.b)])
    : [];
  const toFlow = (pair        ) => openMode('flow', { dna: d, pair });
  const flowLink = !pairOptions.length
    ? ''
    : pairOptions.length === 1
      ? btn(
          'goFlow',
          ico('flow') + tr('Переходы · ', 'Transitions · ') + esc(pairOptions[0][1]),
          () => toFlow(pairOptions[0][0]),
          'solid',
        )
      : selectField(
          'goFlow',
          tr('Открыть карту переходов', 'Open the transition map'),
          [['', tr('Сравнить две ветки…', 'Compare two branches…')], ...pairOptions],
          '',
          (x) => {
            if (x) toFlow(x);
          },
        );
  const panel = empty
    ? territorySelect(
        'place',
        tr('Страна или регион', 'Country or region'),
        'none',
        (id) => selectPlace(id, true),
        (id) => regions || !getArea(id).parent,
      ) +
      '<p class="fine">' +
      tr(
        'Выберите территорию на карте или в списке, чтобы увидеть состав выборки.',
        'Select a place on the map or in the list to see the sample breakdown.',
      ) +
      '</p>' +
      flowLink
    : '<div class="head-row"><span class="overline">' +
      (compare ? tr('Две выборки', 'Two samples') : tr('Выборка', 'Sample')) +
      '</span>' +
      btn(
        'compare',
        compare ? tr('Одна территория', 'One place') : tr('Сравнить', 'Compare'),
        () => change({ compare: compare ? 0 : 1 }),
        'linkbtn',
        compare,
      ) +
      '</div>' +
      territorySelect(
        'place',
        tr('Территория', 'Country or region'),
        selected,
        (id) => selectPlace(id, true),
        (id) => regions || !getArea(id).parent,
      ) +
      (compare
        ? territorySelect(
            'other',
            tr('Сравнить с', 'Compare with'),
            other,
            (id) => change({ other: id }),
            (id) => id !== selected && (regions || !getArea(id).parent),
          )
        : '') +
      (compare
        ? '<div class="metrics">' +
          [idx, bi]
            .map(
              (i) =>
                '<div class="pair-name"><b>' +
                esc(units[i].name) +
                '</b><strong>' +
                (top ? fmt(values[i].total) : branchPercent(values[i].base, values[i].total)) +
                '</strong><small>' +
                (top ? dateLine(d) : branchTitle + ' · ' + fmt(values[i].base) + tr(' из ', ' of ') + fmt(values[i].total)) +
                '</small>' +
                drawStack(i) +
                '</div>',
            )
            .join('') +
          '</div>'
        : '<div class="metrics">' + partInfo(val) + '</div>' + drawStack(idx)) +
      (!polygons.has(selected) || (compare && !polygons.has(other))
        ? tr(
            '<div class="warn">У выбранной территории нет отдельного контура. Показатели доступны в таблице.</div>',
            '<div class="warn">One of the selected places has no separate outline. You can still see its figures in the table.</div>',
          )
        : '') +
      (!val.eligible || (compare && !valB.eligible)
        ? tr(
            '<div class="warn">Серая штриховка означает малую выборку. Ниже видны и значения под порогом.</div>',
            '<div class="warn">Hatching marks small samples. The figures below include results below the cutoff.</div>',
          )
        : '') +
      topDetail +
      (kids.length
        ? '<div class="parts"><div class="line-top"><b>' +
          (top ? tr('Группы', 'Groups') : tr('Доли внутри ', 'Shares within ') + esc(branchTitle)) +
          '</b><small>' +
          (extraRow
            ? tr('Первые 8 и ', 'Top 8 and ') + esc(titleOf(extraRow.k))
            : top && orderedKids.length > showKids.length ? tr('Первые ', 'Top ') + showKids.length : '') +
          '</small></div>' +
          (compare
            ? '<div class="line-top wing-top"><small>' +
              esc(areaName(selected)) +
              '</small>' +
              btn(
                'swapPlace',
                ico('swap'),
                () => selectPlace(other),
                'icon-btn',
                undefined,
                tr('Поменять выборки местами', 'Swap samples'),
              ) +
              '<small>' +
              esc(areaName(other)) +
              '</small></div>'
            : '') +
          showKids.map((x) => bodyRow(x.k, x.a, x.b)).join('') +
          (extraRow ? bodyRow(extraRow.k, extraRow.a, extraRow.b) : '') +
          (!top && kids.length ? bodyRow('', val.residual, valB.residual) : '') +
          '</div>'
        : tr(
            '<p class="fine">Для этой ветки нет разбивки по подветкам. Карта показывает её долю в выборке.</p>',
            '<p class="fine">This branch has no further breakdown. The map shows its share of each sample.</p>',
          )) +
      difference +
      (!top && kids.length
        ? tr(
            '<p class="fine">Остаток — прочие ветки и образцы без уточнения.</p>',
            '<p class="fine">Other includes unlisted branches and samples with no finer assignment.</p>',
          )
        : '') +
      flowLink;
  const preset = (dna        , id        , a        , b        , area        ) => () =>
    openMode('tree', { dna, branch: id, place: a, other: b, area, compare: 1, min: 20, src });
  const examples = pills(tr('Проверить на примере', 'Try a comparison'), [
    [
      tr('J1 · Дагестан и Аравия', 'J1 · Dagestan and Arabia'),
      preset('y', 'J-M267', 'russia-dagestan', 'saudi-arabia', 'westasia'),
    ],
    [tr('R1b · Нидерланды и Испания', 'R1b · Netherlands and Spain'), preset('y', 'R-M343', 'netherlands', 'spain', 'atlantic')],
    [tr('R1a · Норвегия и Украина', 'R1a · Norway and Ukraine'), preset('y', 'R-M420', 'norway', 'ukraine', 'europe')],
    [tr('мт H · Италия и Португалия', 'mt H · Italy and Portugal'), preset('mt', 'H', 'italy', 'portugal', 'med')],
    [tr('J-Z1842 · Кавказ', 'J-Z1842 · Caucasus'), preset('y', 'J-Z1842', 'russia-dagestan', 'russia-chechnya', 'caucasus')],
  ]);
  const caption = areaName(selected) + ' · ' + summary(val);
  return {
    title: top
      ? tr('Какая ветка встречается чаще', 'Which branch leads?')
      : (share ? tr('Где встречается ', 'Where to find ') : tr('Какие ветки входят в ', 'Branches within ')) + branchTitle,
    lead: top
      ? d === 'y'
        ? (shaded
            ? tr(
                'Цвет показывает ведущую группу, оттенок — её ветку. ',
                'Colour shows the leading group. Its shade identifies a branch. ',
              )
            : tr('Цвет показывает ведущую группу. ', 'Colour shows the leading group. ')) +
          tr('Нажмите на обозначение в легенде, чтобы раскрыть ветку.', 'Select a label in the legend to explore its branches.')
        : tr(
            'Цвет показывает ведущую материнскую группу. Выберите её в легенде, чтобы увидеть ветки внутри.',
            'Colour shows the leading maternal group. Select it in the legend to see its branches.',
          )
      : share
        ? tr(
            'Долю ветки считаем среди всех образцов страны или региона. Диапазоны показаны под картой.',
            'We calculate the branch’s share of all samples from each country or region. The legend shows the ranges.',
          )
        : tr(
            'Цвет показывает самую частую из выбранных подветок. Доли считаем среди всех образцов ',
            'Colour shows the most frequent of the selected branches. Each share uses all ',
          ) +
          branchTitle +
          tr(' на территории.', ' samples from that place.'),
    controls,
    finder,
    tools: mapTools,
    mapTitle: top
      ? tr('Гаплогруппы · ', 'Haplogroups · ') + dateLine(d)
      : full(key) + ' · ' + (share ? tr('доля в выборке', 'share of the sample') : tr('подветки', 'branches')),
    meta: tr('Окрашено территорий · ', 'Places in colour · ') + present.length,
    legend: legendHtml,
    panel,
    extra: examples,
    source:
      (src === 'tree'
        ? tr('Дерево FTDNA · ', 'FTDNA tree · ') + simpleDate(d === 'y' ? ver.yPublished : ver.mtFetched)
        : tr('Карты геопроектов FTDNA · ', 'FTDNA project maps · ') + simpleDate(ver.geo.snapshot)) +
      ' · ' +
      dateLine(d),
    notes:
      note(
        tr('Что означает выборка', 'Who is in the sample?'),
        src === 'tree'
          ? tr(
              'Берём образцы, для которых участники FTDNA указали страну или регион предка. Если участник указал регион, его образец учитываем только в выборке региона. Если выключить регионы, цвет страны займёт и их контуры. Региональные выборки к ней не прибавляем.',
              'We count samples where FTDNA customers reported a country or region of origin. Regional records are separate from country totals. When you hide regions, the country colour covers them too, but we keep the counts separate.',
            )
          : tr(
              'Участники сами отмечают места предков на картах проектов. В выборку входят записи с найденной в дереве веткой. В итог страны включены её регионы. Родственников считаем по отдельности.',
              'Members mark their ancestors’ places on project maps. We include records with a branch on the tree. Each country total includes its regions. Relatives count separately.',
            ),
      ) +
      note(
        tr('Цвет и подпись', 'Colours and labels'),
        tr(
          'В обзоре выбираем самую частую группу верхнего уровня. Для ряда веток Y-ДНК уточняем подпись, когда одна из них занимает больше половины группы. Оттенок обозначает ветку. В легенде у ничьих своя строка.',
          'The overview shows the most frequent top-level group. For some Y-DNA branches we give a more precise label if the branch accounts for more than half of that group. A shade identifies the branch. Ties have their own legend entry.',
        ),
      ) +
      note(
        tr('Как спускаемся по дереву', 'Exploring the tree'),
        tr(
          'Для крупных групп сравниваем выбранные непересекающиеся ветки. Дальше берём до восьми крупнейших подветок. Поиск охватывает ',
          'For major groups we compare selected branches that do not overlap. Further down, we show up to eight of the largest sub-branches. Search covers ',
        ) +
          fmt(data.nodes.length) +
          tr(
            ' групп и узлов. Обычно это ветки, у которых по миру от 20 образцов в одном из источников. Поиск находит имя узла и его основное обозначение. Остальные и неуточнённые образцы входят в знаменатель. Подветки другой буквенной группы считаем отдельно. Например, на карте мтДНК в U не включаем K. Для древних развилок Y-ДНК следуем группировке FTDNA. Доли тестов нельзя переносить на всё население.',
            ' groups and nodes. Most have at least 20 samples worldwide in one source. Search recognises the node name and its main label. All samples in the group count towards the total, even if their branch is not shown. We count groups with a different letter separately, so mtDNA group U excludes K. We use FTDNA’s grouping for ancient Y splits. These shares describe the tested samples, not the general population.',
          ),
      ),
    exportNote:
      (scopeWarning ? scopeWarning + ' ' : '') +
      (top
        ? tr('Цвет — самая частая группа', 'Colour shows the leading group') +
          (d === 'y' && shaded ? tr(', оттенок — её ветка. ', '. The shade identifies its branch. ') : '. ')
        : share
          ? tr('Доля ветки от всех образцов территории. ', 'Branch share of the entire local sample. ')
          : tr(
              'Цвет показывает, какая из выбранных веток встречается чаще внутри ',
              'Colour shows the leading branch among those compared within ',
            ) +
            branchTitle +
            '. ') +
      (regions ? tr('Страны и регионы', 'Countries and regions') : tr('Страны', 'Countries')) +
      tr(' · порог ', ' · cutoff ') +
      threshold +
      '.',
    box: zones.europe[1],
    selectedCaption: empty ? '' : caption,
    clearSelection: empty ? undefined : clear,
    paint: (p) => {
      p.land(colors);
      if (!p.labels) return;
      const size = p.w < 500 ? 11.8 : 13.6;
      const nameSize = p.w < 500 ? 11 : 12;
      const targets                  = [];
      for (const i of visible) {
        const u = units[i],
          v = values[i],
          box = bounds.get(u.slug);
        if (!u.pt || !box || !p.visible(u.slug)) continue;
        const [x, y] = p.xy(u.pt);
        if (!p.on(x, y, size * 2)) continue;
        const code = v.eligible && v.headline !== '—' && (!share || v.base) ? v.headline : '';
        const name = showNames && (v.eligible || !u.parent) ? u.name : '';
        if (!code && !name) continue;
        targets.push({
          id: u.slug,
          x,
          y,
          code,
          name,
          width: box[2] * p.scale,
          height: box[3] * p.scale,
          selected: !empty && (i === idx || (compare && i === bi)),
          contains: (xx, yy) => owner(p.territory(p.world(xx, yy)) || '') === u.slug,
        });
      }
      const result = placeMapLabels(
        targets,
        [1, 1, p.w - 1, p.h - 1],
        size,
        (s, isName) => {
          const fontSize = isName ? nameSize : size;
          p.ctx.font = (isName ? '500 ' : '600 ') + fontSize + 'px Atlas, system-ui, sans-serif';
          return [p.ctx.measureText(s).width, fontSize * 1.22];
        },
        p.blocked,
      );
      for (const { x, y, text, isName } of result) {
        p.text({ x, y, text, size: isName ? nameSize : size, important: !isName }, 0);
      }
    },
    onMap: (_, id) => {
      if (!id || !placeBySlug.has(id)) return;
      const place = owner(id);
      if (!empty && place === selected) clear();
      else if (compare && place === other) change({ compare: 0, other: null });
      else selectPlace(place);
    },
    onHover: (_, id) => (id && placeBySlug.has(id) ? describe(placeBySlug.get(owner(id)) ) : ''),
  };
}

                                                                                                  
                                                                                                                                
function pairWord(n        ) {
  if (english) return n === 1 ? 'pair' : 'pairs';
  const tail = n % 10;
  return n % 100 >= 11 && n % 100 <= 14 ? 'пар' : tail === 1 ? 'пара' : tail >= 2 && tail <= 4 ? 'пары' : 'пар';
}
const kinYears = Array.from({ length: 31 }, (_, i) => 500 + i * 250);
const kinColors = ['#166eaa', '#df7b30', '#19856b', '#945abf', '#9da7b7'];
const kinSettings                          = { region: ['RU-KB', 'RU-KC'], country: ['PL', 'UA'] };
function kinSlice(data         , age        , strictAge = false) {
  const kept             = [];
  for (let i = 0; i < data.groups.length; ) {
    const row = data.groups[i];
    if ((strictAge ? (row[3][1] ?? Infinity) : row[1]) <= age) {
      kept.push(row);
      i = row[2];
    } else i++;
  }
  return kept;
}
function sharedPart(row          , l        , r        )         {
  return { name: row[0], age: row[1], ci: row[3], left: l, right: r, n: l * r };
}
function orderedShared(a        , b        ) {
  return b.n - a.n || a.name.localeCompare(b.name, 'en');
}
function kinCompare(rows            , a        , b        ) {
  const out           = [];
  for (const row of rows) {
    const l = sparseCount(row[4], a, 2, 1);
    if (!l) continue;
    const r = sparseCount(row[4], b, 2, 1);
    if (r) out.push(sharedPart(row, l, r));
  }
  return out.sort(orderedShared);
}
function kinStats(data         , cut            , source        , drop         ) {
  const targets            = data.areas.map((_a, id) => ({
    id,
    branches: [],
    pairs: 0,
    weight: 0,
    used: 0,
    leader: 0,
    removed: 0,
  }));
  for (const row of cut) {
    const series = row[4],
      l = sparseCount(series, source, 2, 1);
    if (!l) continue;
    for (let i = 0; i < series.length; i += 2) {
      const id = series[i],
        r = series[i + 1];
      if (id === source) continue;
      targets[id].branches.push(sharedPart(row, l, r));
    }
  }
  for (const t of targets) {
    t.branches.sort(orderedShared);
    t.pairs = sum(t.branches.map((z) => z.n));
    t.leader = t.branches[0]?.n || 0;
    t.removed = Number(drop && t.pairs > 0);
    t.used = t.pairs - t.removed * t.leader;
    t.weight = t.used / (data.areas[source].n * data.areas[t.id].n);
  }
  return targets;
}
function kinPicker(d         , scope       , data         )       {
  const { areas } = data;
  const first = areas.find((x) => x.code === raw.get('from'));
  const second = areas.find((x) => x.code === raw.get('to') && x !== first);
  const picked = first || second;
  canonical.set('from', first?.code || 'none');
  canonical.set('to', second?.code || 'none');
  numeric('years', kinYears, 2000);
  flag('near', true);
  flag('upper');
  flag('omit');
  const reset = () => unselect({ from: 'none', to: 'none', line: null });
  const pick = (code        , side                = first ? 'to' : 'from') => {
    if (code === picked?.code) {
      reset();
      return;
    }
    const complete = !!(code !== 'none' && (side === 'from' ? second : first));
    change({ [side]: code, line: null }, { reset: complete });
  };
  const names           = areas
    .map        ((x) => [x.code, x.name + (x.country ? ' · ' + x.country : '') + ' (' + fmt(x.n) + ')'])
    .sort((a, b) => ruSort(a[1], b[1]));
  names.unshift(['none', tr('Выберите территорию', 'Choose a place')]);
  const controls =
    segment(
      'dna',
      tr('Линия', 'Line'),
      lineChoices.filter(([line]) => exists(dataKey('kin', line))),
      d,
      (k) => change({ dna: k, from: 'none', to: 'none' }),
    ) +
    segment(
      'scope',
      tr('Уровень', 'Compare'),
      [
        ['region', tr('Регионы', 'Regions')],
        ['country', tr('Страны', 'Countries')],
      ],
      scope,
      (k) => change({ scope: k, from: 'none', to: 'none' }, { reset: true }),
    ) +
    selectField(
      'kinFrom',
      tr('Первая выборка', 'First sample'),
      names.filter((x) => x[0] !== second?.code),
      first?.code || 'none',
      (x) => pick(x, 'from'),
      'grow',
    ) +
    selectField(
      'kinTo',
      tr('Вторая выборка', 'Second sample'),
      names.filter((x) => x[0] !== first?.code),
      second?.code || 'none',
      (x) => pick(x, 'to'),
      'grow',
    );
  const helper = tr('Выберите две территории на карте или в списках.', 'Choose two places on the map or in the lists.');
  const source = 'YFull · ' + simpleDate(ver.yfull.snapshot) + ' · ' + dateLine(d);
  return {
    title: tr('Общие линии двух территорий', 'Shared lines between two places'),
    lead: helper,
    controls,
    mapTitle: tr('Современные образцы YFull', 'Modern YFull samples'),
    meta:
      dateLine(d) +
      ' · ' +
      (scope === 'region' ? tr('регионов', 'regions') : tr('стран', 'countries')) +
      ' · ' +
      fmt(areas.length),
    legend: tr('Точками отмечены выборки от 20 образцов.', 'Dots mark places with at least 20 samples.'),
    panel:
      (picked ? '<h3>' + esc(picked.name) + '</h3><span>n = ' + fmt(picked.n) + '</span>' : '') +
      '<p class="fine">' +
      helper +
      '</p>',
    extra: '',
    notes: note(
      tr('Как сравнить выборки', 'Comparing samples'),
      tr(
        'Выберите две выборки, затем задайте порог возраста общего предка.',
        'Choose two samples, then set an age cutoff for the common ancestor.',
      ),
    ),
    source,
    box: zones.world[1],
    selectedCaption: picked ? picked.name + ' · n = ' + fmt(picked.n) : '',
    clearSelection: picked ? reset : undefined,
    paint: (p) => {
      p.land();
      const others = areas.filter((x) => x !== picked);
      for (const row of picked ? [...others, picked] : others) {
        const [x, y] = p.xy(row.pt);
        if (!p.on(x, y)) continue;
        const active = row === picked;
        p.circle(x, y, active ? 6 : 3, active ? tone('#cd6323') : p.colors.soft, p.colors.panel, 1.3);
        p.mark(x, y, active ? 10 : 4, row.name + ' · ' + fmt(row.n), () => pick(row.code));
        if (active && p.labels) p.text({ x, y: y - 18, text: row.name, important: true });
      }
      p.names(14, new Set([picked?.slug || '']));
    },
    onMap: (_, id) => {
      const u = areas.find((x) => x.slug === id);
      if (u) pick(u.code);
    },
    onHover: (_, id) => (id && getArea(id) ? areaName(id) : ''),
  };
}

function kinCard()       {
  const d = oneOf         ('dna', ['y', 'mt'], 'y');
  const scope = oneOf       ('scope', ['region', 'country'], 'region');
  const all = block                        ('kin-' + d);
  const data = all[scope],
    m = data.areas,
    ids = new Map(m.map((a, i) => [a.code, i]));
  if (raw.get('from') === 'none' || raw.get('to') === 'none') return kinPicker(d, scope, data);
  const clear = () => unselect({ from: 'none', to: 'none', line: null });
  const [df, dt] = kinSettings[scope];
  const from = use('from', ids.has(df) ? df : m[0].code, (x) => ids.has(x));
  const to = use('to', from !== dt && ids.has(dt) ? dt : m.find((p) => p.code !== from) .code, (x) => x !== from && ids.has(x));
  const a = ids.get(from) ,
    b = ids.get(to) ,
    A = m[a],
    B = m[b];
  const years = numeric('years', kinYears, 2000);
  const drop = flag('omit'),
    network = flag('near', true),
    strictAge = flag('upper');
  const cut = kinSlice(data, years, strictAge),
    stats = kinStats(data, cut, a, drop);
  const t = stats[b],
    top = t.branches[0],
    rows = t.branches.slice(t.removed);
  const key = use('line', '', (k) => rows.some((r) => r.name === k));
  if (!key) canonical.delete('line');
  const selected = rows.find((it) => it.name === key),
    cnt = A.n * B.n;
  const title = A.name + tr(' и ', ' and ') + B.name;
  const choose = (code        , side               ) => {
    if ((side === 'from' && code === to) || (side === 'to' && code === from))
      change({ from: to, to: from, line: null }, { reset: true });
    else change({ [side]: code, line: null }, { reset: true });
  };
  const names           = m
    .map        ((x) => [x.code, x.name + (x.country ? ' · ' + x.country : '') + ' (' + fmt(x.n) + ')'])
    .sort((a, b) => ruSort(a[1], b[1]));

  const swapSet = (k        ) => {
    if (k === d) return;
    const alt = base.coverage[k           ]?.[scope] || [];
    if (![from, to].every((z) => alt.includes(z))) {
      const ask = alt.includes(from);
      change({ dna: k, from: ask ? from : null, to: null, scope, line: null }, { reset: true });
      notify(
        tr('Для этой пары мало данных. Открыта доступная пара.', 'This pair has too little data. Showing an available pair.'),
      );
    } else change({ dna: k, line: null });
  };
  const controls =
    segment(
      'dna',
      tr('Линия', 'Line'),
      lineChoices.filter(([line]) => exists(dataKey('kin', line))),
      d,
      swapSet,
    ) +
    segment(
      'scope',
      tr('Уровень', 'Compare'),
      [
        ['region', tr('Регионы', 'Regions')],
        ['country', tr('Страны', 'Countries')],
      ],
      scope,
      (k) => change({ scope: k, from: null, to: null, line: null }, { reset: true }),
    ) +
    selectField('kinFrom', tr('Первая выборка', 'First sample'), names, from, (k) => choose(k, 'from'), 'grow') +
    selectField('kinTo', tr('Вторая выборка', 'Second sample'), names, to, (k) => choose(k, 'to'), 'grow');
  const sorted = stats
    .filter((x) => x.id !== a && x.used > 0)
    .sort((x, y) => y.branches.length - y.removed - (x.branches.length - x.removed) || y.weight - x.weight || x.id - y.id);
  const adjacent = sorted.filter((x) => x.id !== b).slice(0, 12);
  const cutText = tr('До ', 'Up to ') + fmt(years) + tr(' лет назад', ' years ago');
  rangeCallback = (yr) => {
    if (yr !== years) change({ years: yr, line: null }, { replace: true });
  };
  const tools =
    tr(
      '<div class="range-head"><label for="time">Общий предок</label><strong id="live">',
      '<div class="range-head"><label for="time">Common ancestor</label><strong id="live">',
    ) +
    cutText +
    '</strong></div>' +
    tr(
      '<input aria-label="Сколько лет назад жил общий предок" type="range" min="500" max="8000" step="250" id="time" value="',
      '<input aria-label="Age of the common ancestor in years" type="range" min="500" max="8000" step="250" id="time" value="',
    ) +
    years +
    '" autocomplete="off">' +
    '<div class="ticks">' +
    [500, 1000, 2000, 4000, 8000]
      .map((n) => btn('year' + n, fmt(n), () => change({ years: n, line: null }), 'tick', years === n))
      .join('') +
    '</div>' +
    '<div class="options">' +
    toggle('omit', tr('Убрать ветку с наибольшим числом пар', 'Exclude the branch with the most pairs'), drop, () =>
      change({ omit: drop ? 0 : 1, line: null }),
    ) +
    toggle('near', tr('Ещё связи', 'More links'), network, () => change({ near: network ? 0 : 1 })) +
    toggle('upper', tr('По верхней границе возраста', 'Use the upper age bound'), strictAge, () =>
      change({ upper: strictAge ? 0 : 1, line: null }),
    ) +
    '</div>';
  const topRows = rows.slice(0, 4);
  const arcs = topRows.map((r, i) => ({ name: r.name, n: r.n, fill: tone(kinColors[i]) }));
  const rest = sum(rows.slice(4).map((x) => x.n));
  if (rest > 0) arcs.push({ name: tr('Остальные', 'Others'), n: rest, fill: tone(kinColors[4]) });
  const sharePct = (n        , total        ) =>
    n && n / total < 0.00005 ? tr('менее 0,01%', 'under 0.01%') : total ? pct(n / total, 2) : '—';
  const restFill = tone(kinColors[4]);
  const segments           = selected
    ? [[selected.name + ' · ' + percent(selected.n, t.used), tone(kinColors[rows.indexOf(selected) % 4])]]
    : arcs.map((r) => [r.name + ' · ' + percent(r.n, t.used), r.fill]);
  if (selected && selected.n < t.used)
    segments.push([tr('Остальные', 'Others') + ' · ' + percent(t.used - selected.n, t.used), restFill]);
  const shareHead = top ? percent(t.leader, t.pairs) : '—';
  const expl =
    drop && top
      ? tr('Без ', 'Without ') + top.name + ' · ' + fmt(t.used) + tr(' из ', ' of ') + fmt(t.pairs)
      : tr('Общих веток · ', 'Shared branches · ') + fmt(rows.length) + tr('   /   Пар · ', ' / Pairs · ') + fmt(t.used);
  const makeRow = (r        , i        ) => {
    const label = esc(r.name);
    const indicator = selected === r ? i % 4 : i < 4 ? i : 4;
    return btn(
      'kinrow' + i,
      '<span class="line-top"><b>' +
        dot(tone(kinColors[indicator])) +
        ' ' +
        label +
        '</b><strong>' +
        percent(r.n, t.used) +
        '</strong></span><span class="line-top fine"><span>' +
        fmt(r.left) +
        ' × ' +
        fmt(r.right) +
        ' = ' +
        fmt(r.n) +
        '</span><span>≈ ' +
        fmt(r.age) +
        tr(' лет</span></span>', ' years</span></span>'),
      () => change({ line: key === r.name ? null : r.name }),
      'kin-row',
      key === r.name,
    );
  };
  const sub = selected || rows[0];
  const rowsLimit = 8;
  const selectedIndex = selected ? rows.indexOf(selected) : -1;
  const inspect = sub
    ? callout(
        sub.name + ' · ' + fmt(sub.n) + ' ' + pairWord(sub.n),
        esc(A.name) +
          ' — ' +
          fmt(sub.left) +
          ', ' +
          esc(B.name) +
          ' — ' +
          fmt(sub.right) +
          tr('. Оценка YFull в годах — ', '. YFull age in years — ') +
          fmt(sub.age) +
          (sub.ci.length ? tr(' (интервал ', ' (range ') + fmt(sub.ci[0]) + '–' + fmt(sub.ci[1]) + ').' : '.'),
      )
    : '';
  const panel =
    '<div class="head-row"><span class="overline">' +
    dateLine(d) +
    ' · YFull</span>' +
    btn('swap', ico('swap'), () => choose(from, 'to'), 'icon-btn', undefined, tr('Поменять выборки местами', 'Swap samples')) +
    '</div>' +
    '<h2>' +
    esc(title) +
    '</h2>' +
    tr('<div class="fine">Всего возможных пар · ', '<div class="fine">Possible pairs · ') +
    fmt(A.n) +
    ' × ' +
    fmt(B.n) +
    ' = ' +
    fmt(cnt) +
    '</div>' +
    '<div class="metrics">' +
    metric(
      tr('Общих веток', 'Shared branches'),
      fmt(rows.length),
      drop && top ? tr('было ', 'previously ') + fmt(t.branches.length) : cutText.toLowerCase(),
    ) +
    metric(tr('Пар в них', 'Pairs in them'), fmt(t.used), sharePct(t.used, cnt) + tr(' от всех пар', ' of all possible pairs')) +
    '</div>' +
    (top
      ? '<div class="callout"><strong>' +
        esc(top.name) +
        ' · ' +
        shareHead +
        '</strong><p>' +
        (drop
          ? tr(
              'Исключили ветку с наибольшим числом пар. На остальные приходится ',
              'Excluding the branch with the most pairs leaves ',
            ) +
            percent(t.used, t.pairs) +
            tr(' всех пар в общих ветках до исключения.', ' of the original pairs in shared branches.')
          : tr('Пар образцов в этой ветке — ', 'Pairs in this branch — ') +
            fmt(top.n) +
            tr(' из ', ' of ') +
            fmt(t.pairs) +
            '.') +
        '</p></div>'
      : tr(
          '<div class="warn">На этом пороге у выборок нет общих датированных веток. Попробуйте увеличить возраст.</div>',
          '<div class="warn">These samples share no dated branches at this cutoff. Try looking further back.</div>',
        )) +
    (rows.length
      ? stackBar(
          arcs.map((x) => ({ text: x.name, n: x.n, fill: x.fill })),
          t.used,
        ) +
        tr(
          '<div><div class="line-top"><b>Вклад веток</b><span class="fine">Всего пар · ',
          '<div><div class="line-top"><b>Branch contributions</b><span class="fine">Pairs · ',
        ) +
        fmt(t.used) +
        '</span></div>' +
        rows.slice(0, rowsLimit).map(makeRow).join('') +
        (selectedIndex >= rowsLimit ? makeRow(selected , selectedIndex) : '') +
        '</div>' +
        (rows.length > rowsLimit
          ? selectField(
              'kinbranch',
              tr('Все общие ветки', 'All shared branches'),
              [['', tr('Первые ', 'Top ') + rowsLimit], ...rows.map        ((r) => [r.name, r.name + ' · ' + fmt(r.n)])],
              key,
              (x) => change({ line: x || null }),
            )
          : '') +
        inspect
      : top
        ? tr(
            '<p class="fine">После исключения единственной общей ветки пар не осталось.</p>',
            '<p class="fine">After removing the only shared branch, no pairs remain.</p>',
          )
        : '');
  const examples                                    = [
    ['region', 'RU-KB', 'RU-KC', tr('Кабардино-Балкария и Карачаево-Черкесия', 'Kabardino-Balkaria and Karachay-Cherkessia')],
    ['region', 'RU-DA', 'RU-CE', tr('Дагестан и Чечня', 'Dagestan and Chechnya')],
    ['region', 'RU-CE', 'RU-IN', tr('Чечня и Ингушетия', 'Chechnya and Ingushetia')],
    ['country', 'PL', 'UA', tr('Польша и Украина', 'Poland and Ukraine')],
    ['country', 'FI', 'SE', tr('Финляндия и Швеция', 'Finland and Sweden')],
  ];
  const available = examples.filter(([scope, a, b]) => [a, b].every((code) => base.coverage[d]?.[scope].includes(code)));
  const presets = available.length
    ? pills(
        tr('Пары для сравнения', 'Try a pair'),
        available.map(([scope, from, to, text]) => [text, () => openMode('kin', { scope, from, to, dna: d })]),
      )
    : '';
  const peers = sorted
    .slice(0, 6)
    .map((t) =>
      btn(
        'peer-' + t.id,
        '<span>' + esc(m[t.id].name) + '</span><span class="tag">' + fmt(t.branches.length - t.removed) + '</span>',
        () => choose(m[t.id].code, 'to'),
        'peer',
        b === t.id,
      ),
    )
    .join('');
  const trend = [500, 1000, 1500, 2000, 2500, 3000, 4000, 6000, 8000];
  if (!trend.includes(years)) trend.push(years);
  const series = trend
    .sort((x, y) => x - y)
    .map((age) => {
      const all = kinCompare(kinSlice(data, age, strictAge), a, b);
      const total = sum(all.map((x) => x.n)),
        head = all[0]?.n || 0;
      return {
        age,
        leader: all[0]?.name || '',
        n: total - (drop ? head : 0),
        len: Math.max(0, all.length - (drop ? 1 : 0)),
        total,
      };
    });
  const maxN = Math.max(...series.map((x) => x.n), 1);
  const strip = series
    .map((x) =>
      btn(
        'pick' + x.age,
        '<span class="v-val">' +
          fmt(x.n) +
          '</span><span class="v-bar" style="height:' +
          Math.max(1, (82 * x.n) / maxN) +
          'px"></span><span class="v-tick">' +
          (x.age / 1000).toString().replace('.', english ? '.' : ',') +
          '</span>',
        () => change({ years: x.age, line: null }),
        'hist-col',
        x.age === years,
        fmt(x.age) + tr(' лет · веток ', ' years · branches ') + x.len + tr(' · пар ', ' · pairs ') + x.n,
      ),
    )
    .join('');
  return {
    title: tr('Сколько веток связывает две территории', 'How many branches link two places?'),
    lead: tr(
      'Выберите, как далеко заглянуть в прошлое. Полосы на дуге покажут, сколько пар образцов даёт каждая ветка.',
      'Choose how far back to look. The bands in the arc show how many pairs each branch contributes.',
    ),
    mapTitle: title,
    meta: expl,
    controls,
    tools,
    live: cutText,
    panel,
    legend:
      (t.removed && rows.length
        ? '<strong class="wide">' + tr('Доли среди оставшихся пар', 'Shares of the remaining pairs') + '</strong>'
        : '') +
      (segments.map(([k, c]) => legendChip(k, c)).join('') ||
        '<span>' +
          (t.removed
            ? tr('После исключения ветки пар не осталось', 'No pairs left after exclusion')
            : tr('Нет общих веток при этом пороге', 'No shared branches at this cutoff')) +
          '</span>') +
      (network
        ? tr(
            '<div class="legend-foot">Тонкие линии — другие связи первой территории.</div>',
            '<div class="legend-foot">Thin lines show other links to the first place.</div>',
          )
        : ''),
    clearSelection: clear,
    selectedCaption:
      cutText +
      ' · ' +
      (selected
        ? selected.name + ' · ' + fmt(selected.n) + tr(' из ', ' of ') + fmt(t.used) + ' (' + percent(selected.n, t.used) + ')'
        : top && !drop
          ? top.name + ' · ' + shareHead + tr(' пар в общих ветках', ' of pairs in shared branches')
          : expl),
    exportNote:
      (strictAge
        ? tr('По верхней границе интервала YFull. ', 'Upper bound of the YFull interval. ')
        : tr('По центральной оценке YFull. ', 'Central YFull estimate. ')) +
      (drop && top ? tr('Исключена ', 'Excluded ') + top.name + '. ' : '') +
      tr('Ширина полосы показывает долю пар каждой ветки.', 'Band width shows each branch’s share of pairs.'),
    extra:
      presets +
      tr(
        '<div class="moregrid"><section class="card"><h2>Сколько пар остаётся при разных порогах возраста</h2><p class="fine">Порог в тысячах лет · ',
        '<div class="moregrid"><section class="card"><h2>Pair counts at different age cutoffs</h2><p class="fine">Cutoff in thousands of years · ',
      ) +
      esc(title) +
      '</p><div class="histogram">' +
      strip +
      tr(
        '</div></section><section class="card"><h2>Больше всего общих веток</h2><p class="fine">',
        '</div></section><section class="card"><h2>Most shared branches</h2><p class="fine">',
      ) +
      esc(A.name) +
      ' · ' +
      cutText.toLowerCase() +
      '</p><div class="peers">' +
      (peers || tr('<p class="fine">Связей нет</p>', '<p class="fine">No links</p>')) +
      '</div></section></div>',
    notes:
      note(
        tr('Как считаем', 'How we count'),
        tr(
          'Берём современные образцы YFull с указанной территорией. Для выбранной пары идём по дереву от корня. Когда возраст узла не превышает порог, считаем все его подветки вместе. Каждый образец входит не более чем в одну такую ветку. При увеличении порога несколько веток могут объединиться в одну. Узлы без дат и открытые оценки пропускаем, их потомков проверяем.',
          'We use modern YFull samples with a reported place of origin. Starting at the root, we stop at the first node within the age cutoff and count all its descendants together. Each sample belongs to at most one such branch. Several branches can merge as the cutoff rises. We skip undated nodes and open-ended estimates but check their descendants.',
        ),
      ) +
      note(
        tr('Что означает дуга', 'What the arc shows'),
        tr(
          'Для каждой общей ветки умножаем число образцов одной территории на число образцов другой. Ширина полосы показывает её долю среди таких пар. Это сочетания записей, а не число семей. Результат зависит от размеров выборок и от того, сколько родственников сдали тесты.',
          'In each shared branch we multiply the sample counts for the two places. Band width shows that branch’s share of the resulting pairs. These are combinations of samples. One family can contribute many pairs, and the sample size matters.',
        ),
      ) +
      note(
        tr('Проверка устойчивости', 'Testing sensitivity'),
        tr(
          'По умолчанию берём центральную оценку YFull. Для более строгой проверки можно взять верхнюю границу интервала и пропустить ветки без интервала. Можно убрать ветку, которая даёт больше всего пар образцов. Для каждой пары территорий выбираем её отдельно. При равенстве выбираем первую по алфавиту. Общее число возможных пар остаётся прежним.',
          'By default we use the central YFull estimate. For a stricter comparison use the upper bound and skip nodes without intervals. You can exclude the branch with the most pairs for each link. We break ties alphabetically. The total number of possible pairs stays the same.',
        ),
      ) +
      note(
        tr('Охват', 'Coverage'),
        tr(
          'Берём территории, где есть как минимум 20 образцов. Таких территорий на карте — ',
          'We include places with at least 20 samples. Places on the map — ',
        ) +
          m.length +
          tr('. Выборок без надёжной точки на карте — ', '. Places without a reliable map point — ') +
          data.noPosition +
          tr(
            '. Фоновые дуги ведут к территориям с наибольшим числом общих веток. Точки обозначают территории, а не место жительства участников.',
            '. Background arcs lead to places with the most shared branches. Dots mark areas rather than participants’ addresses.',
          ),
      ),
    source: 'YFull · ' + simpleDate(ver.yfull.snapshot) + ' · ' + dateLine(d),
    box: fitBox([A.pt, B.pt], scope === 'region' ? 11 : 42, 0.56),
    paint: (p) => {
      const active = new Map                   ();
      for (const x of [A, B]) if (x.slug) active.set(x.slug, { fill: p.night ? '#285867' : '#c6e5df' });
      p.land(active);
      const g = p.ctx,
        pa = p.xy(A.pt),
        pb = p.xy(B.pt);
      const ends = [
        { ...A, xy: pa },
        { ...B, xy: pb },
      ];
      const arcShape = (start       , end       , k        ) => {
        const [x, y] = start,
          [xx, yy] = end;
        const span = Math.hypot(xx - x, yy - y),
          lift = Math.min(p.h * 0.29, span * 0.36);
        const midX = (x + xx) / 2,
          midY = (y + yy) / 2;
        const vertical = Math.abs(xx - x) < Math.abs(yy - y) * 0.65;
        const cx = midX + (vertical ? lift * 1.65 : 0),
          cy = midY - (vertical ? 0 : lift * 1.6) + k;
        return { cx, cy, midX, midY };
      };
      const neighbors = adjacent.filter((r) => p.on(...p.xy(m[r.id].pt), 35)).slice(0, 7);
      if (network) {
        g.save();
        for (const it of neighbors) {
          const peer = m[it.id],
            xy = p.xy(peer.pt);
          const cp = arcShape(pa, xy, 0);
          g.beginPath();
          g.moveTo(...pa);
          g.quadraticCurveTo(cp.cx, cp.cy, ...xy);
          g.lineWidth = 1.5;
          g.strokeStyle = p.night ? '#85b9c9' : '#83a3b2';
          g.stroke();
          p.circle(...xy, 4, p.colors.soft, p.colors.panel, 1.3);
          p.mark(...xy, 14, peer.name + tr(' · общих веток ', ' · shared branches ') + fmt(it.branches.length - it.removed), () =>
            choose(peer.code, 'to'),
          );
        }
        g.restore();
      }
      const dx = pb[0] - pa[0],
        dy = pb[1] - pa[1];
      const width = Math.min(p.w < 500 ? 24 : 36, Math.hypot(dx, dy) * 0.26);
      // Selecting a branch only highlights its share. Keep the denominator and total width.
      const ribbon = selected
        ? [
            { n: selected.n, fill: segments[0][1] },
            { n: t.used - selected.n, fill: restFill },
          ]
        : arcs;
      const cp = arcShape(pa, pb, 0),
        length = Math.max(1, Math.hypot(dx, dy)),
        normal        = [-dy / length, dx / length];
      let gap = -width / 2;
      if (!ribbon.length) {
        g.save();
        g.setLineDash([6, 6]);
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(...pa);
        g.quadraticCurveTo(cp.cx, cp.cy, ...pb);
        g.strokeStyle = p.colors.soft;
        g.stroke();
        g.restore();
      }
      for (const r of ribbon) {
        if (!r.n) continue;
        const w = (width * r.n) / t.used;
        g.beginPath();
        g.moveTo(...pa);
        g.quadraticCurveTo(cp.cx + normal[0] * 2 * gap, cp.cy + normal[1] * 2 * gap, ...pb);
        gap += w;
        g.quadraticCurveTo(cp.cx + normal[0] * 2 * gap, cp.cy + normal[1] * 2 * gap, ...pa);
        g.fillStyle = r.fill;
        g.fill();
      }
      for (const [j, end] of ends.entries()) {
        const [x, y] = end.xy;
        p.circle(x, y, 8, p.colors.panel, p.colors.ink, 1.7);
        p.circle(x, y, 4.7, end === ends[0] ? inkBlue : inkWarm);
        p.mark(x, y, 13, end.name + ' · ' + fmt(end.n), () => unselect({ [j === 0 ? 'from' : 'to']: 'none', line: null }));
        if (!p.labels) continue;
        const sz = p.w < 500 ? 12 : 15;
        const text = end.name;
        const yp = y + 24;
        const cx = guard(
          x,
          Math.min(text.length * sz * 0.29 + 5, p.w * 0.5),
          Math.max(p.w - text.length * sz * 0.29 - 5, p.w * 0.5),
        );
        for (const off of [0, j ? sz * 2.7 : -sz * 2.7, sz * 3, -sz * 3, sz * 5]) {
          if (p.text({ x: cx, y: yp + off, text, size: sz, important: true }, 3)) {
            p.text({ x: cx, y: yp + off + sz + 8, text: 'n = ' + fmt(end.n), size: sz - 1, color: p.colors.soft }, 1);
            break;
          }
        }
      }
      if (p.labels && ribbon.length) {
        const label = selected?.name || topRows[0]?.name || '';
        p.text({
          x: (cp.cx + cp.midX) / 2,
          y: (cp.cy + cp.midY) / 2 - width / 2 - 14,
          text: label,
          size: p.w < 500 ? 12 : 15,
          important: true,
        });
      }
      if (p.labels && network)
        for (const e of neighbors) {
          const other = m[e.id],
            [x, y] = p.xy(other.pt);
          if (!p.on(x, y)) continue;
          p.text({ x, y: y - 14, text: other.name, size: 11, color: p.colors.soft }, 4);
        }
      p.names(10, new Set([A.slug || '', B.slug || '', ...adjacent.map((e) => m[e.id].slug || '')]));
    },
    onMap: (_, id) => {
      const u = m.find((x) => x.slug === id);
      if (!u) return;
      if (u.code === from || u.code === to) unselect({ [u.code === from ? 'from' : 'to']: 'none', line: null });
      else choose(u.code, 'to');
    },
    onHover: (_, id) => (id && getArea(id) ? areaName(id) : ''),
  };
}

                                     
function siteCounts(sites           , removed             ) {
  const c         = {};
  let n = 0;
  sites.forEach(([, , , qty, counts], i) => {
    if (removed.has(i)) return;
    n += qty;
    for (const [k, v] of Object.entries(counts)) c[k] = (c[k] || 0) + v;
  });
  return { c, n };
}
function orderedGroups(c        ) {
  return Object.keys(c).sort((a, b) => c[b] - c[a] || ruSort(a, b));
}
function siteKey(row         ) {
  return (
    row[2] ||
    row[0].toFixed(2).replace('.', english ? '.' : ',') + '° / ' + row[1].toFixed(2).replace('.', english ? '.' : ',') + '°'
  );
}
function spanText(row         ) {
  const a = row[5],
    b = row[6],
    label = (v        ) => (v <= 0 ? fmt(-v) + tr(' до н. э.', ' BCE') : fmt(v) + tr(' н. э.', ' CE'));
  if (a === b) return label(a);
  return a < 0 && b < 0 ? fmt(-a) + '–' + label(b) : a > 0 ? fmt(a) + '–' + label(b) : label(a) + ' – ' + label(b);
}
function signedDelta(v        ) {
  const d = +(v * 100).toFixed(1);
  return (
    (d > 0 ? '+' : d < 0 ? '−' : '') +
    Math.abs(d)
      .toFixed(1)
      .replace('.', english ? '.' : ',') +
    tr(' п. п.', ' pp')
  );
}
function ancientCard()       {
  const arch = block             ('ancient');
  const lines = lineChoices.map((x) => x[0]           ).filter((k) => arch.cultures.some((c) => c[k]));
  const d = oneOf         ('dna', lines, lines[0]);
  const cultures = arch.cultures.filter((c) => c[d]).sort((a, b) => ruSort(a.name, b.name));
  const slug = use('culture', cultures.some((c) => c.slug === 'linear-pottery') ? 'linear-pottery' : cultures[0].slug, (v) =>
    cultures.some((c) => c.slug === v),
  );
  const culture = cultures.find((c) => c.slug === slug) ;
  const sites = culture[d] ;
  // Legacy stand links use a rank. New links survive additions that change the ranking.
  const keyOf = (site         ) =>
    'p' + Math.round((site[0] + 90) * 100).toString(36) + '_' + Math.round((site[1] + 180) * 100).toString(36);
  const keysBySite = sites.map(keyOf);
  const rank = (k        ) => (/^(0|[1-9][0-9]*)$/.test(k) && +k < sites.length ? +k : keysBySite.indexOf(k));
  const noSite = raw.get('site') === 'none';
  const clear = () => change({ site: 'none' });
  const selected = Math.max(0, rank(raw.get('site') || '0'));
  canonical.set('site', keysBySite[selected]);
  if (noSite) canonical.set('site', 'none');
  const omit = new Set(
    (raw.get('off') || '')
      .split('.')
      .map(rank)
      .filter((i) => i >= 0),
  );
  if (omit.size)
    canonical.set(
      'off',
      [...omit]
        .map((i) => keysBySite[i])
        .sort()
        .join('.'),
    );
  const all = siteCounts(sites, new Set()),
    sample = siteCounts(sites, omit);
  const keys = orderedGroups(all.c);
  const group = use('group', keys[0], (x) => keys.includes(x));
  const lead = orderedGroups(sample.c)[0];
  const leaders = orderedGroups(sample.c).filter((k) => sample.c[k] === sample.c[lead]);
  const leaderNames = leaders.map((k) => (k === '?' ? tr('Без группы', 'Unassigned') : k)).join(' / ');
  const glyph = group === '?' ? tr('Без группы', 'Unassigned') : group;
  const pAll = all.c[group] / all.n,
    pNow = (sample.c[group] || 0) / sample.n;
  const color = tone('#167eb7'),
    highlight = tone('#af5620'),
    muted = dark ? '#566679' : '#d5e0e5';
  const pointList = sites.map((r) => proj(r[0], r[1]));
  const source = tr('Древние образцы · ', 'Ancient samples · ') + dateLine(d) + ' · ' + simpleDate(ver.built);
  const sec = sites[selected];
  const result = sample.n ? percent(sample.c[group] || 0, sample.n) : '—';
  const caption =
    glyph +
    ' · ' +
    percent(all.c[group], all.n) +
    (omit.size
      ? ' → ' + result + tr(' · исключено точек ', ' · excluded sites ') + omit.size
      : ' · ' + fmt(all.c[group]) + tr(' из ', ' of ') + fmt(all.n));
  const rankAll = flag('rank');
  const rankBySite = rankSites(cultures, d);
  const maxEffect = Math.max(0.01, ...rankBySite.map((r) => Math.abs(r.delta)));
  const rankBlock =
    tr(
      '<section class="card rank-block"><div class="head-row"><h2>Где одна точка меняет долю сильнее всего</h2>',
      '<section class="card rank-block"><div class="head-row"><h2>Where one site changes the share most</h2>',
    ) +
    btn(
      'showRanks',
      rankAll ? tr('Свернуть', 'Show less') : tr('Все · ', 'All · ') + rankBySite.length,
      () => change({ rank: rankAll ? 0 : 1 }),
      'linkbtn',
      rankAll,
    ) +
    '</div>' +
    tr(
      '<p class="fine">Берём самую частую группу каждой выборки. Сравниваем её долю со всеми точками и без крупнейшей. Выберите строку, чтобы проверить на карте.</p>',
      '<p class="fine">For each sample, compare its leading group’s share with and without the largest site. Select a row to see it on the map.</p>',
    ) +
    '<div class="rank-table">' +
    rankBySite
      .slice(0, rankAll ? undefined : 5)
      .map((r, i) => {
        const txt = r.culture.name + ' · ' + r.k;
        return btn(
          'rank' + i,
          '<span class="rank-key"><b>' +
            esc(txt) +
            '</b><small>' +
            esc(siteKey(r.point)) +
            ' · ' +
            fmt(r.point[3]) +
            tr(' из ', ' of ') +
            fmt(r.n) +
            '</small></span>' +
            '<span class="delta-bar" aria-hidden="true"><i class="' +
            (r.delta < 0 ? 'negative' : 'positive') +
            '" style="width:' +
            (Math.abs(r.delta) / maxEffect) * 50 +
            '%"></i></span>' +
            '<span class="rank-values"><b>' +
            signedDelta(r.delta) +
            '</b><small>' +
            pct(r.before) +
            ' → ' +
            pct(r.after) +
            '</small></span>',
          () => openMode('ancient', { dna: d, culture: r.culture.slug, site: 0, group: r.k, off: '0' }),
          'rank-row',
          r.culture.slug === slug && group === r.k && omit.size === 1 && omit.has(0),
        );
      })
      .join('') +
    tr(
      '</div><p class="fine">Отбираем выборки от 50 записей и 5 точек. После исключения должно остаться хотя бы 30 записей. Самая частая группа и крупнейшая точка должны определяться однозначно. Разница — в процентных пунктах.</p></section>',
      '</div><p class="fine">At least 50 records and five sites, with at least 30 records left after exclusion. We require a single leading group and a single largest site. Differences are in percentage points.</p></section>',
    );
  const remove = (i        , solo = false) => {
    const set = solo ? new Set        () : new Set(omit);
    if (set.has(i)) set.delete(i);
    else set.add(i);
    change({ site: i, off: [...set].join('.') || null });
  };
  const restore = () => change({ off: null });
  const switchCulture = (k        ) => change({ culture: k, group: null, off: null, site: 0 }, { reset: true });
  const switchDNA = (dna        ) => {
    const available = !!culture[dna           ];
    change({ dna, culture: available ? slug : 'linear-pottery', group: null, off: null, site: 0 }, { reset: true });
    if (!available)
      notify(
        tr(
          'По этой линии у культуры меньше двух точек. Открыта другая выборка.',
          'Fewer than two sites are available for this lineage. Showing another sample.',
        ),
      );
  };
  const nameOptions           = cultures.map((u) => [u.slug, u.name + ' · ' + fmt(sum(u[d] .map((s) => s[3])))]);
  const controls =
    segment(
      'dna',
      tr('Линия', 'Line'),
      lineChoices.filter(([line]) => lines.includes(line           )),
      d,
      switchDNA,
    ) +
    selectField(
      'culture',
      tr('Культура · число записей', 'Culture · records'),
      nameOptions,
      slug,
      switchCulture,
      'grow allcol culture',
    ) +
    selectField(
      'group',
      tr('Доля группы', 'Group share'),
      keys.map((k) => [k, (k === '?' ? tr('Без группы', 'Unassigned') : k) + ' · ' + fmt(all.c[k])]),
      group,
      (k) => change({ group: k }),
      'short',
    ) +
    btn(
      'cutBig',
      omit.has(0)
        ? tr('Вернуть крупнейшую точку', 'Restore the largest site')
        : tr('Без крупнейшей точки', 'Exclude the largest site'),
      () => remove(0),
      'outline cut-primary',
      omit.has(0),
    );
  const tools =
    '<div class="points-controls">' +
    btn('return', tr('Все точки', 'All sites'), restore, 'linkbtn', omit.size === 0) +
    sites
      .slice(0, 2)
      .map((r, i) =>
        btn(
          'omit' + i,
          (omit.has(i) ? ico('plus') : ico('check')) + '<span>' + esc(siteKey(r)) + ' · ' + r[3] + '</span>',
          () => remove(i),
          'pill-check',
          !omit.has(i),
          omit.has(i) ? tr('Вернуть ', 'Restore ') + siteKey(r) : tr('Исключить ', 'Exclude ') + siteKey(r),
        ),
      )
      .join('') +
    '</div>';
  const listSelect = sites.map        ((s, i) => [String(i), (omit.has(i) ? '× ' : '') + siteKey(s) + ' · ' + fmt(s[3])]);
  listSelect.unshift(['none', tr('Точка не выбрана', 'No site selected')]);
  const choose = (i        ) => change({ site: i, ...jumpToPoint(pointList[i], 10) });
  const pointLabel = sec[2] ? esc(sec[2]) : tr('Точка № ', 'Site ') + (selected + 1);
  const bar = (n        , v        , t        , c        ) =>
    '<div class="shareline"><div class="line-top"><b>' +
    t +
    '</b><span>' +
    fmt(n) +
    tr(' из ', ' of ') +
    fmt(v) +
    '</span></div><div class="bar"><i style="width:' +
    (v ? (100 * n) / v : 0) +
    '%;background:' +
    c +
    '"></i></div></div>';
  const panel =
    '<div class="head-row"><span class="overline">' +
    dateLine(d) +
    ' · ' +
    esc(glyph) +
    '</span>' +
    (omit.size ? btn('resetall', tr('Вернуть все', 'Restore all'), restore, 'quiet') : '') +
    '</div>' +
    '<div class="metrics">' +
    metric(tr('Все точки', 'All sites'), pct(pAll), fmt(all.c[group]) + tr(' из ', ' of ') + fmt(all.n)) +
    metric(tr('Сейчас', 'Now'), result, sample.n ? signedDelta(pNow - pAll) : tr('Нет записей', 'No records')) +
    '</div>' +
    bar(all.c[group], all.n, tr('Все', 'All'), muted) +
    bar(sample.c[group] || 0, sample.n, tr('В расчёте', 'Included'), color) +
    (sample.n === 0
      ? tr(
          '<p class="warn">Верните хотя бы одну точку, чтобы увидеть новые доли.</p>',
          '<p class="warn">Restore at least one site to see the new shares.</p>',
        )
      : !omit.size
        ? callout(
            tr('Крупнейшая точка', 'Largest site'),
            esc(siteKey(sites[0])) +
              ' · ' +
              percent(sites[0][3], all.n) +
              tr(' выборки. ', ' of the sample. ') +
              (group === '?' ? tr('Без группы', 'Unassigned') : esc(glyph)) +
              ' · ' +
              fmt(sites[0][4][group] || 0) +
              tr(' из ', ' of ') +
              fmt(sites[0][3]) +
              '.',
          )
        : callout(
            tr('Осталось ', 'Remaining · ') + fmt(sample.n) + tr(' из ', ' of ') + fmt(all.n),
            esc(leaderNames) + ' · ' + (leaders.length > 1 ? tr('по ', 'each ') : '') + percent(sample.c[lead], sample.n) + '.',
          )) +
    '<hr class="sep">' +
    selectField('site', tr('Точка на карте', 'Site on the map'), listSelect, noSite ? 'none' : String(selected), (k) =>
      k === 'none' ? clear() : choose(+k),
    ) +
    (noSite
      ? ''
      : '<div><h3>' +
        pointLabel +
        '</h3><div class="fine">' +
        coordinates(sec[0], sec[1]) +
        ' · ' +
        spanText(sec) +
        '</div></div>' +
        '<p class="fine">' +
        orderedGroups(sec[4])
          .map((k) => esc(k) + ' · ' + fmt(sec[4][k]))
          .join('　') +
        '</p>' +
        '<div class="inline site-move">' +
        btn(
          'togglePoint',
          omit.has(selected) ? tr('Вернуть в расчёт', 'Include again') : tr('Исключить из расчёта', 'Exclude this site'),
          () => remove(selected),
          'outline',
        ) +
        btn(
          'jumpPoint',
          ico('pin'),
          () => change({ cam: rectState(fitBox([pointList[selected]], 6)), area: null }, { scroll: true }),
          'outline icon-btn',
          undefined,
          tr('Приблизить точку', 'Zoom to site'),
        ) +
        '</div>') +
    (omit.size
      ? tr(
          '<div class="off-list"><span class="fine">Исключены</span>',
          '<div class="off-list"><span class="fine">Excluded</span>',
        ) +
        [...omit]
          .sort((a, b) => a - b)
          .map((i) => btn('put' + i, esc(siteKey(sites[i])) + ico('plus'), () => remove(i), 'linkbtn'))
          .join('') +
        '</div>'
      : '');
  const comparisons = keys.map((k) => {
    const v = sample.c[k] || 0,
      delta = sample.n ? signedDelta(v / sample.n - all.c[k] / all.n) : '—';
    return btn(
      'hl-' + k,
      '<b>' +
        esc(k) +
        '</b><span>' +
        percent(all.c[k], all.n) +
        '</span><span>' +
        percent(v, sample.n) +
        '</span><span>' +
        delta +
        '</span>',
      () => change({ group: k }),
      'arch-row',
      group === k,
    );
  });
  const sensitivity = sites
    .map((r, i) => ({ i, val: (all.c[group] - (r[4][group] || 0)) / (all.n - r[3]) - pAll }))
    .sort((a, b) => Math.abs(b.val) - Math.abs(a.val) || a.i - b.i)
    .slice(0, 6);
  const examples = pills(
    tr('Другие выборки', 'More samples'),
    ['linear-pottery', 'tag-yamnaya', 'tag-avar', 'hallstatt', 'tag-scythian', 'koban', 'kura-araxes']
      .map((x) => cultures.find((c) => c.slug === x))
      .filter((c)               => !!c)
      .map((c) => [c.name, () => openMode('ancient', { dna: d, culture: c.slug })]),
  );
  const extra =
    examples +
    tr(
      '<div class="moregrid"><section class="card"><h2>Состав выборки</h2><div class="arch-row arch-title"><span>Группа</span><span>Все</span><span>Сейчас</span><span>Разница</span></div>',
      '<div class="moregrid"><section class="card"><h2>Sample breakdown</h2><div class="arch-row arch-title"><span>Group</span><span>All</span><span>Now</span><span>Change</span></div>',
    ) +
    comparisons.join('') +
    '</section>' +
    tr('<section class="card"><h2>Где доля ', '<section class="card"><h2>Where the share of ') +
    esc(glyph) +
    tr(
      ' меняется сильнее</h2><p class="fine">Если исключить только одну точку. Изменение в процентных пунктах.</p>',
      ' changes most</h2><p class="fine">Exclude one site at a time. Changes are in percentage points.</p>',
    ) +
    sensitivity
      .map((x) =>
        btn(
          'omitOnly' + x.i,
          '<span>' + esc(siteKey(sites[x.i])) + '</span><b>' + signedDelta(x.val) + '</b>',
          () => remove(x.i, true),
          'peer score',
          omit.size === 1 && omit.has(x.i),
        ),
      )
      .join('') +
    '</section></div>';
  const describe = (i        ) =>
    siteKey(sites[i]) +
    ' · ' +
    sites[i][3] +
    '\n' +
    glyph +
    ' · ' +
    (sites[i][4][group] || 0) +
    tr(' из ', ' of ') +
    sites[i][3] +
    (omit.has(i) ? tr(' · исключена', ' · excluded') : '');
  return {
    title: tr('Как одна точка меняет картину', 'How one site changes the picture'),
    lead: tr(
      'Чем больше круг, тем больше записей. Уберите одну или несколько точек и сравните доли гаплогрупп.',
      'Larger circles mean more records. Exclude one or more sites to compare haplogroup shares.',
    ),
    controls,
    tools,
    panel,
    extra: extra + rankBlock,
    mapTitle: culture.name,
    meta:
      tr('Записей ', 'Records ') +
      fmt(sample.n) +
      tr(' из ', ' of ') +
      fmt(all.n) +
      tr(' · точек ', ' · sites ') +
      (sites.length - omit.size) +
      tr(' из ', ' of ') +
      sites.length,
    legend:
      legendChip(glyph + tr(' в точке', ' at the site'), color) +
      legendChip(tr('Другие группы', 'Other groups'), muted) +
      tr(
        '<span class="legend-item"><i class="dash-circle"></i>Исключены</span><strong class="legend-score">',
        '<span class="legend-item"><i class="dash-circle"></i>Excluded</span><strong class="legend-score">',
      ) +
      esc(caption) +
      '</strong>',
    exportNote: tr(
      'Площадь круга — число записей. Пунктиром отмечены исключённые точки.',
      'Circle area shows the record count. Dashed circles mark excluded sites.',
    ),
    selectedCaption: caption,
    clearSelection: noSite ? undefined : clear,
    source,
    notes:
      note(
        tr('Что входит в выборку', 'Which records count?'),
        tr(
          'Берём датированные записи древней ДНК с координатами и культурой из карты ftdnastat. Для Y-ДНК сайт объединяет данные Discover и AADR, для мтДНК берёт Mitotree. Показаны культуры и подборки минимум с двумя точками.',
          'We use dated ancient DNA records with a location and culture on the ftdnastat map. Y-DNA comes from Discover and AADR. Mitochondrial DNA comes from Mitotree. Each culture or collection has at least two mapped locations.',
        ),
      ) +
      note(
        tr('Что такое точка', 'What is a site here?'),
        tr(
          'Группируем одинаковые координаты после округления до 0,01°. Одному месту могут соответствовать несколько точек, и наоборот. Если у записей одной линии и культуры в точке разные названия мест, показываем координаты. Диапазон лет охватывает центральные датировки записей в точке.',
          'We group records with matching coordinates rounded to 0.01°. One site can span several points and a point can cover several sites. Where site names disagree within a culture and lineage, we show coordinates. The years span the central date estimates at that point.',
        ),
      ) +
      note(
        tr('Как читать результат', 'How to read the result'),
        tr(
          'Считаем записи, в том числе возможных родственников. В разных источниках один человек может встречаться под разными кодами. Разница показывает, насколько доля группы в выборке зависит от записей в этой точке. Долю группы среди всего древнего населения по этим данным определить нельзя.',
          'Records may include relatives. Different sources may list the same person under different codes. The change shows how much this group’s share depends on records at this site. They cannot establish frequencies in the entire ancient population.',
        ),
      ),
    box: fitBox(pointList, 4, 0.21),
    paint: (p) => {
      p.land();
      const g = p.ctx,
        largest = sites[0][3];
      const unit = guard(Math.min(p.w, p.h) * 0.079, 18, 42) / Math.sqrt(largest);
      const screen = pointList.map((v, i) => {
        const [x, y] = p.xy(v);
        return { x, y, i, r: unit * Math.sqrt(sites[i][3]) };
      });
      for (const { x, y, i, r } of screen) {
        if (!p.on(x, y, r)) continue;
        const row = sites[i],
          v = (row[4][group] || 0) / row[3];
        g.save();
        if (omit.has(i)) {
          g.setLineDash([4, 3]);
          p.circle(x, y, r, '', p.colors.soft, 1.8);
        } else {
          p.circle(x, y, r, muted, p.colors.panel, Math.min(1.3, r / 2));
          if (v) {
            g.beginPath();
            g.moveTo(x, y);
            g.arc(x, y, r, -Math.PI / 2, Math.PI * (2 * v - 0.5));
            g.closePath();
            g.fillStyle = color;
            g.fill();
          }
          p.circle(x, y, r, '', p.colors.ink, Math.min(0.65, r / 3));
        }
        g.restore();
        if (!noSite && i === selected) p.circle(x, y, r + 3, '', highlight, 2.1);
        p.mark(x, y, Math.max(10, r + 4), describe(i), () => remove(i));
        p.occupied.push([x - r, y - r, x + r, y + r]);
      }
      if (!p.labels) return;
      const order = noSite ? screen : [screen[selected], ...screen.filter((x) => x.i !== selected)];
      for (const { x, y, i, r } of order.slice(0, p.w < 520 ? 5 : 12)) {
        if (!p.on(x, y)) continue;
        const chosen = !noSite && i === selected,
          sz = chosen ? 13 : p.w < 500 ? 11 : 12;
        const row = sites[i],
          s = row[2] || '';
        const text = (s.length > 23 ? s.slice(0, 21) + '…' : s) + (s ? ' · ' : '') + fmt(row[3]);
        for (const [a, b] of [
          [0, 1],
          [0, -1],
          [1, 0.85],
          [-1, -0.85],
          [1, -0.85],
          [-1, 0.85],
          [0, 2.2],
          [0, -2.2],
        ]) {
          const xx = guard(
              x + a * (24 + r),
              Math.min(p.w * 0.45, sz * text.length * 0.27 + 8),
              p.w - Math.min(p.w * 0.45, sz * text.length * 0.27 + 8),
            ),
            yy = y + b * (r + 19);
          if (!p.text({ x: xx, y: yy, text, size: sz, important: true }, 3)) continue;
          const len = Math.hypot(xx - x, yy - y);
          if (len > r + 11) {
            g.save();
            g.strokeStyle = p.colors.soft;
            g.lineWidth = 0.95;
            g.beginPath();
            g.moveTo(x + ((xx - x) * (r + 2)) / len, y + ((yy - y) * (r + 2)) / len);
            g.lineTo(xx - ((xx - x) * 10) / len, yy - ((yy - y) * 10) / len);
            g.stroke();
            g.restore();
          }
          break;
        }
      }
      p.names(9);
    },
    onHover: (_, id) => (id && getArea(id) ? areaName(id) : ''),
  };
}

function rankSites(cultures           , d         ) {
  const out                                                                                                             = [];
  for (const culture of cultures) {
    const sites = culture[d];
    if (!sites || sites.length < 5 || sites[0][3] === sites[1][3]) continue;
    const { c, n } = siteCounts(sites, new Set());
    if (n < 50 || n - sites[0][3] < 30) continue;
    const [k, second] = orderedGroups(c);
    if (k === '?' || c[k] === c[second]) continue;
    const before = c[k] / n,
      after = (c[k] - (sites[0][4][k] || 0)) / (n - sites[0][3]);
    out.push({ culture, point: sites[0], k, n, before, after, delta: after - before });
  }
  return out.sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta) || b.n - a.n);
}

// Grid points are 1/4 degree apart. Contributions use spherical distances to 1-degree bin centres.
const STEPS = 4,
  NX = 360 * STEPS,
  NY = 180 * STEPS + 1;
                                                                                                             
                                                                                                       
const flowA = '#00867f',
  flowB = '#d1782f',
  neutral = '#fbf1cf';
let currentSurface                     ;
function smoothGrid(spec             , radius        )          {
  if (currentSurface?.spec === spec && currentSurface.radius === radius) return currentSurface;
  const aa = new Float32Array(NX * NY),
    bb = new Float32Array(NX * NY),
    cells = new Uint16Array(NX * NY);
  const reach = radius / 6371,
    limit = Math.sin(reach / 2) ** 2;
  for (const [lat, lon, a, b] of spec.cells) {
    if (!(a + b)) continue;
    const y0 = (lat + 90) * STEPS,
      x0 = (lon + 180) * STEPS;
    const dy = Math.ceil((reach / toRad) * STEPS);
    for (let j = Math.max(0, y0 - dy); j <= Math.min(NY - 1, y0 + dy); j++) {
      const v = (j / STEPS - 90) * toRad;
      const base = Math.sin((v - lat * toRad) / 2) ** 2,
        c = Math.cos(v) * Math.cos(lat * toRad);
      if (base >= limit) continue;
      const dx = Math.min(
        NX / 2,
        Math.ceil(((Math.asin(Math.sqrt(Math.min(1, (limit - base) / Math.max(1e-14, c)))) * 2) / toRad) * STEPS),
      );
      for (let k = -dx; k <= Math.min(dx, NX / 2 - 1); k++) {
        const h = base + c * Math.sin(((k / STEPS) * toRad) / 2) ** 2;
        if (h >= limit) continue;
        const dist = (2 * Math.asin(Math.sqrt(h))) / reach,
          w = (1 - dist * dist) ** 2;
        const ix = j * NX + ((x0 + k + NX) % NX);
        aa[ix] += a * w;
        bb[ix] += b * w;
        cells[ix]++;
      }
    }
  }
  return (currentSurface = { spec, radius, aa, bb, cells });
}
function gridPoint(lat        , lon        )        {
  return [guard(Math.round(lat * STEPS) / STEPS, -89.75, 89.75), wrap(Math.round(lon * STEPS) / STEPS)];
}
function readGrid(field         , at       , min        )          {
  const [lat, lon] = gridPoint(...at);
  const i = (lat + 90) * STEPS * NX + (lon + 180) * STEPS;
  const left = field.aa[i],
    right = field.bb[i],
    mass = left + right,
    cells = field.cells[i];
  return { left, right, mass, cells, frac: mass ? left / mass : 0, ok: cells >= 2 && mass >= min };
}
const ramp = (t        ) => (t < 0.5 ? mix(flowB, neutral, 2 * t) : mix(neutral, flowA, 2 * t - 1));
const colorsRGB = Array.from({ length: 256 }, (_, i) => parseInt(ramp(i / 255).slice(1), 16));
function drawSurface(p         , f         , min        , line         ) {
  const g = p.ctx,
    step = Math.min(1, Math.sqrt((p.ratio > 1.8 ? 760000 : 465000) / (p.w * p.h))),
    w = Math.ceil(p.w * step),
    h = Math.ceil(p.h * step);
  const buffer = document.createElement('canvas');
  buffer.width = w;
  buffer.height = h;
  const z = buffer.getContext('2d') ,
    out = z.createImageData(w, h),
    pixels = out.data;
  const rowAbove = new Int8Array(w);
  const ink = p.night ? [175, 191, 197] : [145, 161, 171];
  for (let y = 0; y < h; y++) {
    const [lat, dx] = parallel(p.top + ((y + 0.5) * p.h) / h / p.scale);
    if (!Number.isFinite(lat)) continue;
    const yy = (lat + 90) * STEPS,
      v = guard(Math.floor(yy), 0, NY - 2),
      t = yy - v,
      nearest = Math.round(yy) * NX;
    const dyRow = v * NX,
      delX = (p.w / w / p.scale) * dx,
      lonStart = (p.left + geo.proj.x0 * geo.proj.k) * dx + delX / 2;
    let last = 0;
    for (let x = 0; x < w; x++) {
      const dlon = lonStart + x * delX;
      if (Math.abs(dlon) > 180) {
        rowAbove[x] = 0;
        continue;
      }
      const u = ((dlon + geo.proj.lon0 + 540) % 360) * STEPS,
        xx = Math.floor(u),
        s = u - xx;
      const close = nearest + (Math.round(u) % NX),
        n = f.cells[close];
      const prev = rowAbove[x];
      rowAbove[x] = 0;
      if (!n) {
        last = 0;
        continue;
      }
      const i = dyRow + xx,
        j = xx === NX - 1 ? dyRow : i + 1,
        k = i + NX,
        l = j + NX;
      const wi = (1 - t) * (1 - s),
        wj = (1 - t) * s,
        wk = t * (1 - s),
        wl = t * s;
      const a = f.aa[i] * wi + f.aa[j] * wj + f.aa[k] * wk + f.aa[l] * wl;
      const b = f.bb[i] * wi + f.bb[j] * wj + f.bb[k] * wk + f.bb[l] * wl;
      const q = 4 * (y * w + x);
      if (n < 2 || f.aa[close] + f.bb[close] < min) {
        last = 0;
        if ((x + y) % 7 < 1 && a + b > 0.35) {
          pixels[q] = ink[0];
          pixels[q + 1] = ink[1];
          pixels[q + 2] = ink[2];
          pixels[q + 3] = 155;
        }
        continue;
      }
      const sign = a >= b ? 1 : -1;
      const boundary = line && (last === -sign || prev === -sign);
      last = sign;
      rowAbove[x] = sign;
      const c = boundary ? 0x4c4941 : colorsRGB[Math.round((255 * a) / Math.max(0.0000001, a + b))];
      pixels[q] = c >> 16;
      pixels[q + 1] = (c >> 8) & 255;
      pixels[q + 2] = c & 255;
      pixels[q + 3] = 255;
    }
  }
  z.putImageData(out, 0, 0);
  g.save();
  p.clipLand();
  g.drawImage(buffer, 0, 0, p.w, p.h);
  g.restore();
  const disputed = polygons.get('x-ru-ua');
  if (disputed) {
    g.save();
    p.baseTransform();
    g.clip(disputed);
    g.setTransform(p.ratio, 0, 0, p.ratio, 0, 0);
    g.beginPath();
    g.strokeStyle = p.colors.hatch;
    g.lineWidth = 0.85;
    for (let i = -p.h; i < p.w; i += 6) {
      g.moveTo(i, p.h);
      g.lineTo(i + p.h, 0);
    }
    g.stroke();
    g.restore();
  }
  g.save();
  p.baseTransform();
  g.lineWidth = 0.85 / p.scale;
  g.strokeStyle = p.night ? '#657e8c' : '#869da0';
  if (borderLines) g.stroke(borders);
  g.restore();
}
function flowName(key        , d         ) {
  if (d === 'mt') return key;
  return shortBranch(key, base.tags[key] || '');
}
function surfaceCard()       {
  const d = oneOf         ('dna', ['y', 'mt'], 'y');
  const choices = block               ('surface-' + d);
  const code = (x             ) => x.a + '~' + x.b;
  const pair = use('pair', code(choices[0]), (k) => choices.some((x) => code(x) === k));
  const spec = choices.find((x) => code(x) === pair) ;
  const radius = numeric('km', [150, 250, 300, 500, 750], 300);
  const min = numeric('min', [3, 5, 10, 20, 50], 5);
  const circles = flag('cells', false),
    line = flag('iso', true);
  const f = smoothGrid(spec, radius);
  const left = flowName(spec.a, d),
    right = flowName(spec.b, d);
  const source = tr('Карты геопроектов FTDNA · ', 'FTDNA project maps · ') + simpleDate(ver.geo.snapshot) + ' · ' + dateLine(d);
  const center = zones[spec.view][1];
  const candidates = spec.cells
    .map((r) => ({ at: [r[0], r[1]]         , value: readGrid(f, [r[0], r[1]], min) }))
    .filter((x) => x.value.ok);
  const preferred = candidates.filter((o) => {
    const [x, y] = proj(...o.at);
    return x >= center[0] && y >= center[1] && x <= center[0] + center[2] && y <= center[1] + center[3];
  });
  const locations                    = [];
  function suggest(pool                   ) {
    const sorted = pool
      .slice()
      .sort((a, b) => Math.abs(a.value.frac - 0.5) - Math.abs(b.value.frac - 0.5) || b.value.mass - a.value.mass);
    for (const x of sorted) {
      if (locations.every((o) => km(...o.at, ...x.at) > radius * 0.75) && onLand(x.at)) locations.push(x);
      if (locations.length === 5) break;
    }
  }
  suggest(preferred);
  const local = locations.length > 0;
  if (!local) suggest(candidates);
  const link = (p       ) => p.map((x) => +x.toFixed(2)).join(',');
  const q = (raw.get('at') || '').split(',').map(Number);
  const given =
    q.length === 2 && q.every(Number.isFinite) && Math.abs(q[0]) < 90 && Math.abs(q[1]) <= 180 ? landAt(q[0], q[1]) : null;
  const fallback = () =>
    spec.cells.map(([a, b]) => [a, b]         ).find(onLand) || ([spec.cells[0][0], spec.cells[0][1]]         );
  const point        = given || locations[0]?.at || fallback();
  const noPoint = raw.get('at') === 'none';
  const clear = () => unselect({ at: 'none' });
  canonical.set('at', noPoint ? 'none' : link(point));
  const v = readGrid(f, point, min),
    locationLabel = unitAtPoint(point);
  const setPt = (xy       , fly = false) =>
    change({ at: link(xy), ...(fly ? jumpToPoint(proj(...xy), Math.max(radius * 0.023, 18)) : {}) });
  const selectPair = (k        ) => change({ pair: k, at: noPoint ? 'none' : null }, { reset: true });
  const controls =
    segment(
      'dna',
      tr('Линия', 'Line'),
      lineChoices.filter(([line]) => exists(dataKey('flow', line))),
      d,
      (k) => change({ dna: k, at: noPoint ? 'none' : null, pair: null }, { reset: true }),
    ) +
    selectField(
      'pair',
      tr('Какие ветки сравнить', 'Branches to compare'),
      choices.map((x) => [code(x), flowName(x.a, d) + ' / ' + flowName(x.b, d) + ' · ' + x.title]),
      pair,
      selectPair,
      'grow allcol pair',
    ) +
    selectField(
      'km',
      tr('Радиус', 'Radius'),
      [150, 250, 300, 500, 750].map((x) => [String(x), fmt(x) + tr(' км', ' km')]),
      String(radius),
      (k) => change({ km: k }),
      'short',
    ) +
    selectField(
      'flowmin',
      tr('Минимум голосов', 'Minimum weight'),
      [3, 5, 10, 20, 50].map((x) => [String(x), tr('От ', 'At least ') + x]),
      String(min),
      (k) => change({ min: k }),
      'short',
    );
  const caption =
    (v.ok
      ? left + ' · ' + pct(v.frac) + '   /   ' + right + ' · ' + pct(1 - v.frac)
      : tr('Недостаточно данных', 'Insufficient data')) +
    ' · ' +
    (locationLabel || coordinates(...point));
  const quant = (x        ) => (x > 0 && x < 0.1 ? tr('менее 0,1', 'under 0.1') : dec(x));
  const title = left + tr(' и ', ' and ') + right;
  const scopeText = tr(
    'Доли двух веток с учётом родства и расстояния',
    'Shares of two branches weighted by family ties and distance',
  );
  const notes =
    note(
      tr('Две ветки', 'Two branches'),
      tr('Сравниваем только ', 'We compare only ') +
        esc(spec.a) +
        tr(' и ', ' and ') +
        esc(spec.b) +
        tr(
          '. Их потомки не пересекаются. Доля первой равна её весу, делённому на сумму весов обеих. Участников с другими ветками в расчёт не берём. Цвет не показывает долю населения.',
          '. Their descendants do not overlap. The first share is its weight divided by the combined weight. Participants on other branches do not enter the calculation. The colours do not show population frequencies.',
        ),
    ) +
    note(
      tr('Где собираем голоса', 'How families count'),
      tr(
        'Берём анонимные записи с найденной в дереве веткой и местом предка на суше. В каждой ячейке 1° × 1° должно быть хотя бы три участника двух веток вместе. Участники с одинаковой записью о предке, основной группой и координатами обычно делят один голос. Для подтверждённых Y-линий с давним расхождением учитываем каждую линию отдельно.',
        'We use anonymous records with a branch on the tree and a mapped ancestral location on land. Each 1° × 1° cell needs at least three participants across the two branches. People with the same ancestor entry, major group and coordinates usually share one vote. Confirmed paternal lines that split long ago count separately.',
      ),
    ) +
    note(
      tr('Как сглаживаем', 'How we smooth the map'),
      tr(
        'От центров ячеек до выбранной точки считаем расстояние по сфере. У берега выбираем ближайший узел сетки на суше. Вес умножаем на (1 − (расстояние / радиус)²)² в пределах радиуса. Значения считаем на сетке с шагом 0,25°, на карте плавно смешиваем соседние значения. Океан скрыт, но расстояния учитывают обе стороны проливов.',
        'We measure distances on a sphere from cell centres to the selected point. Near coasts we use the nearest grid point on land. Within the radius we multiply the weight by (1 − (distance / radius)²)². We calculate estimates on a 0.25° grid and blend neighbouring values. Distances can span straits even though the sea is blank.',
      ),
    ) +
    note(
      tr('Где не хватает данных', 'Where evidence is sparse'),
      tr(
        'Для цвета нужны данные хотя бы двух ячеек и выбранное число взвешенных голосов. Если данных мало, цвет не показываем. Светлая полоса означает близкие доли. Линия равенства зависит от радиуса и состава выборки. Это не этническая граница.',
        'Colour requires at least two cells and the selected minimum weight. We leave areas with too little data uncoloured. Pale bands indicate similar shares. The line of equal shares moves with the radius and the sample. It cannot define ethnic boundaries.',
      ),
    );
  const panel = noPoint
    ? '<h3>' +
      esc(title) +
      '</h3><p class="fine">' +
      tr(
        'Выберите точку на суше, чтобы сравнить доли веток в её окрестностях.',
        'Choose a point on land to compare the two branches nearby.',
      ) +
      '</p>'
    : (spec.cells.length < 20
        ? tr(
            '<div class="warn">Во всей выборке меньше 20 подходящих ячеек. Картина особенно чувствительна к выбору радиуса.</div>',
            '<div class="warn">Fewer than 20 cells qualify worldwide. Changing the radius can strongly affect the picture.</div>',
          )
        : '') +
      tr('<div class="overline">В радиусе ', '<div class="overline">Within ') +
      radius +
      tr(' км</div><h2>', ' km</div><h2>') +
      esc(locationLabel || coordinates(...point)) +
      '</h2>' +
      (locationLabel ? '<span class="fine">' + coordinates(...point) + '</span>' : '') +
      '' +
      (v.ok
        ? '<div class="metrics">' +
          metric(left, pct(v.frac), tr('Голосов · ', 'Weight · ') + quant(v.left)) +
          metric(right, pct(1 - v.frac), tr('Голосов · ', 'Weight · ') + quant(v.right)) +
          '</div>' +
          stackBar(
            [
              { text: left, n: v.left, fill: flowA },
              { text: right, n: v.right, fill: flowB },
            ],
            v.mass,
          )
        : tr(
            '<p class="warn">Мало данных для сравнения. Увеличьте радиус или выберите другую точку.</p>',
            '<p class="warn">Too few observations. Increase the radius or choose another point.</p>',
          )) +
      tr('<div class="line-top"><span>Ячеек поблизости</span><b>', '<div class="line-top"><span>Nearby cells</span><b>') +
      fmt(v.cells) +
      tr(
        '</b></div><div class="line-top"><span>Сумма весов</span><b>',
        '</b></div><div class="line-top"><span>Total weight</span><b>',
      ) +
      quant(v.mass) +
      '</b></div>' +
      callout(
        tr('Что показывает цвет', 'What the colours show'),
        tr('Сравниваем только ', 'We compare only ') +
          esc(spec.a) +
          tr(' и ', ' and ') +
          esc(spec.b) +
          tr('. Чем ближе ячейка к центру круга, тем больше её вклад.', '. Cells closer to the centre carry more weight.'),
      ) +
      tr(
        '<div><h3>Если менять радиус</h3><div class="profile-radius">',
        '<div><h3>How the radius affects the result</h3><div class="profile-radius">',
      ) +
      [150, 250, 300, 500, 750]
        .map((r) => {
          const z = singleReading(spec.cells, point, r, min);
          return btn(
            'r-' + r,
            '<span>' +
              r +
              tr(' км</span><i class="meter" style="--pct:', ' km</span><i class="meter" style="--pct:') +
              (z.ok ? z.frac * 100 : 0) +
              '%;--lr:' +
              (z.ok ? flowB : 'var(--blank)') +
              '"></i><b>' +
              (z.ok ? pct(z.frac) : '—') +
              '</b>',
            () => change({ km: r }),
            'radius-row',
            r === radius,
          );
        })
        .join('') +
      tr('</div><small>Справа — доля ', '</div><small>The right column shows the share of ') +
      esc(left) +
      tr(
        '. Прочерк означает, что голосов или ячеек мало.</small></div>',
        '. A dash means too few cells or too little weight.</small></div>',
      );
  const legend =
    '<div class="flow-scale"><div class="line-top"><b>' +
    dot(flowA) +
    ' ' +
    esc(left) +
    tr('</b><span>Поровну</span><b>', '</b><span>Equal</span><b>') +
    esc(right) +
    ' ' +
    dot(flowB) +
    '</b></div>' +
    '<div class="ramp">' +
    (!noPoint && v.ok ? '<i style="left:' + (1 - v.frac) * 100 + '%"></i>' : '') +
    '</div><div class="scale-labels"><span>100 / 0</span><span>50 / 50</span><span>0 / 100</span></div></div>' +
    tr(
      '<div class="legend-foot"><span><i class="sw hatched"></i>Мало данных или нет отдельной выборки для территории</span>',
      '<div class="legend-foot"><span><i class="sw hatched"></i>Sparse data or no separate sample for this area</span>',
    ) +
    (noPoint ? '' : tr('<span>Пунктир — радиус расчёта</span>', '<span>Dashed circle · radius</span>')) +
    (line ? tr('<span>Линия — равные доли</span>', '<span>Line · equal shares</span>') : '') +
    '</div>';
  const tools =
    '<div class="options">' +
    toggle('cells', tr('Центры ячеек', 'Cell centres'), circles, () => change({ cells: circles ? 0 : 1 })) +
    toggle('iso', tr('Линия равных долей', 'Line of equal shares'), line, () => change({ iso: line ? 0 : 1 })) +
    '</div>';
  const extra =
    tr(
      '<div class="moregrid"><section class="card"><h2>Где доли ближе к равенству</h2><p class="fine">Среди центров ячеек на суше · ',
      '<div class="moregrid"><section class="card"><h2>Where shares come closest</h2><p class="fine">Cell centres on land · ',
    ) +
    esc(local ? spec.title : tr('весь мир', 'worldwide')) +
    tr(' · в правой колонке доля ', ' · right column shows the share of ') +
    esc(left) +
    '</p>' +
    (locations
      .map((x, i) =>
        btn(
          'sample-' + i,
          '<span>' +
            esc(unitAtPoint(x.at)) +
            '<small class="geo-coordinate">' +
            esc(coordinates(...x.at)) +
            '</small></span><b>' +
            pct(x.value.frac) +
            '</b>',
          () => setPt(x.at, true),
          'peer score',
          !noPoint && link(x.at) === link(point),
        ),
      )
      .join('') ||
      tr(
        '<p class="warn">Нет подходящих точек. Попробуйте увеличить радиус.</p>',
        '<p class="warn">No points qualify. Try increasing the radius.</p>',
      )) +
    tr(
      '</section><section class="card"><h2>Охват пары</h2><div class="stats">',
      '</section><section class="card"><h2>Coverage</h2><div class="stats">',
    ) +
    metric(
      tr('Записей в расчёте', 'Records included'),
      fmt(spec.coverage),
      tr('из ', 'of ') + fmt(spec.all) + tr(' по обеим веткам', ' across both branches'),
    ) +
    metric(tr('Ячеек в расчёте', 'Cells included'), fmt(spec.cells.length), tr('шаг 1°', '1° grid')) +
    tr(
      '</div><p class="fine" style="margin-top:14px">Ячейки, где меньше трёх участников обеих веток вместе, пропускаем. Чем больше радиус, тем шире область со сглаженными оценками. У мест предков на картах проектов разная точность.</p></section></div>',
      '</div><p class="fine" style="margin-top:14px">We skip cells with fewer than three participants across both branches. A larger radius spreads estimates over a wider area. The accuracy of ancestral locations varies.</p></section></div>',
    );
  return {
    title: tr('Где меняется соотношение веток', 'Where the balance shifts'),
    lead: tr(
      'Выберите точку на карте. Цвет показывает, у какой ветки больше голосов с учётом родства и расстояния.',
      'Pick a point on the map. The colour shows which branch has more weight after we account for family ties and distance.',
    ),
    exportNote:
      scopeText +
      tr(' · от ', ' · at least ') +
      min +
      tr(' голосов в двух и более ячейках.', ' weighted votes across two or more cells.'),
    controls,
    panel,
    legend,
    extra,
    tools,
    notes,
    source,
    box: local || !locations.length ? center : fitBox([proj(...point)], Math.max(28, radius * 0.08)),
    mapTitle: title,
    meta: tr('Радиус ', 'Radius ') + radius + tr(' км · минимум ', ' km · minimum ') + min,
    selectedCaption: noPoint ? '' : caption,
    clearSelection: noPoint ? undefined : clear,
    paint: (p) => {
      p.land(undefined, false);
      drawSurface(p, f, min, line);
      const g = p.ctx,
        [x, y] = p.xy(proj(...point));
      if (circles)
        for (const [lat, lon, , , ,] of spec.cells) {
          const xy = p.xy(proj(lat, lon));
          if (!p.on(...xy)) continue;
          p.circle(...xy, guard(p.scale * 0.29, 1.3, 3), p.colors.ink, p.colors.halo, 0.65);
        }
      if (noPoint) {
        p.names(27);
        return;
      }
      p.mark(x, y, 12, caption, clear);
      g.save();
      g.beginPath();
      let prev               = null;
      for (const [lng, lat] of EqEarth.circle(...point, radius, 150)) {
        const xy = p.xy(proj(lat, lng));
        if (!prev || Math.abs(xy[0] - prev[0]) > p.scale * 400) g.moveTo(...xy);
        else g.lineTo(...xy);
        prev = xy;
      }
      g.setLineDash([6, 4]);
      g.strokeStyle = p.colors.halo;
      g.lineWidth = 3.5;
      g.stroke();
      g.strokeStyle = p.colors.ink;
      g.lineWidth = 1.6;
      g.stroke();
      g.restore();
      p.circle(x, y, 7, v.ok ? ramp(v.frac) : p.colors.land, p.colors.halo, 4);
      p.circle(x, y, 7, '', p.colors.ink, 1.8);
      p.occupied.push([x - 9, y - 9, x + 9, y + 9]);
      if (p.labels && v.ok) p.text({ x, y: y - 23, text: left + ' ' + pct(v.frac, 0), important: true });
      p.names(27);
    },
    onMap: (xy) => {
      const coord = unproject(xy);
      if (!coord.every(Number.isFinite)) return;
      if (!painter.contains(coast, xy)) {
        notify(tr('Выберите точку на суше', 'Choose a point on land'));
        return;
      }
      const target = landAt(...coord);
      if (target && !noPoint && link(target) === link(point)) clear();
      else if (target) setPt(target);
      else notify(tr('У берега не нашлось подходящей точки сетки', 'No nearby grid point on land'));
    },
    onHover: (xy, id) => {
      if (!id) return '';
      const pos = unproject(xy);
      if (!pos.every(Number.isFinite)) return '';
      const entry = readGrid(f, pos, min);
      return (
        (getArea(id) ? areaName(id) : coordinates(...pos)) +
        '\n' +
        (entry.ok ? left + ' ' + pct(entry.frac) + ' · ' + right + ' ' + pct(1 - entry.frac) : tr('Мало данных', 'Sparse data'))
      );
    },
  };
}
function singleReading(cells            , pt       , radius        , min        )          {
  let left = 0,
    right = 0,
    n = 0;
  for (const [lat, lon, a, b] of cells) {
    const dist = km(...pt, lat, lon);
    if (dist >= radius) continue;
    const w = (1 - (dist / radius) ** 2) ** 2;
    left += a * w;
    right += b * w;
    n++;
  }
  return { left, right, cells: n, frac: left / (left + right), mass: left + right, ok: left + right >= min && n >= 2 };
}

                                                                                                
let onGallery = false;
function storyCollection()          {
  return [
    {
      v: 'tree',
      title: tr('Одна R1b, разные ветки', 'One R1b, different branches'),
      title2: tr('Нидерланды и Испания', 'Netherlands and Spain'),
      params: { dna: 'y', src: 'tree', area: 'atlantic', branch: 'R-M343', place: 'netherlands', other: 'spain', compare: '1' },
      describe: () => {
        const { nodes, data } = treeIndex('y');
        const count = (u        , id        ) => sparseCount(nodes.get(id) [4], placeBySlug.get(u) , 3, 1);
        const ratio = (u        , k        ) => percent(count(u, k), count(u, 'R-M343'));
        const share = (u        ) => percent(count(u, 'R-M343'), data.totals[placeBySlug.get(u) ][0]);
        return (
          tr('В Нидерландах на R1b приходится ', 'R1b accounts for ') +
          share('netherlands') +
          tr(' образцов, в Испании — ', ' of samples in the Netherlands and ') +
          share('spain') +
          tr('. Внутри R1b доля U106 в Нидерландах — <b>', ' in Spain. Within R1b, U106 accounts for <b>') +
          ratio('netherlands', 'R-U106') +
          tr('</b>, доля DF27 в Испании — <b>', '</b> in the Netherlands and DF27 for <b>') +
          ratio('spain', 'R-DF27') +
          '</b>.'
        );
      },
    },
    {
      v: 'kin',
      title: tr('Сколько пар даёт одна ветка', 'How many pairs does one branch account for?'),
      title2: tr('Кабардино-Балкария и Карачаево-Черкесия', 'Kabardino-Balkaria and Karachay-Cherkessia'),
      params: { scope: 'region', from: 'RU-KB', to: 'RU-KC', years: '2000', near: '0' },
      describe: () => {
        const data = block                        ('kin-y').region;
        const id = (c        ) => data.areas.findIndex((x) => x.code === c);
        const s = kinStats(data, kinSlice(data, 2000), id('RU-KB'), false)[id('RU-KC')];
        return (
          tr('При пороге 2 000 лет у двух республик ', 'At a cutoff of 2,000 years, the two republics share ') +
          fmt(s.branches.length) +
          tr(' общих веток Y-ДНК. На <b>', ' Y-DNA branches. <b>') +
          esc(s.branches[0].name) +
          tr('</b> приходится <b>', '</b> accounts for <b>') +
          percent(s.leader, s.pairs) +
          tr(
            '</b> пар в этих ветках. Что останется, если её убрать?',
            '</b> of pairs in these branches. What happens if you exclude it?',
          )
        );
      },
    },
    {
      v: 'ancient',
      title: tr('Если убрать одну точку с карты', 'What if we leave one map point out?'),
      title2: tr('Неолит Европы', 'Neolithic Europe'),
      params: { culture: 'linear-pottery', group: 'G', site: '0', off: '0' },
      describe: () => {
        const bins = block             ('ancient').cultures.find((x) => x.slug === 'linear-pottery') .y ;
        const a = siteCounts(bins, new Set()),
          b = siteCounts(bins, new Set([0]));
        return (
          tr('На точку с наибольшим числом записей приходится ', 'The point with the most records accounts for ') +
          fmt(bins[0][3]) +
          tr(' из ', ' of ') +
          fmt(a.n) +
          tr(
            ' записей Y-ДНК культуры линейно-ленточной керамики. Без неё доля G меняется <b>с ',
            ' Y-DNA records from the Linear Pottery culture. Removing it changes the share of G <b>from ',
          ) +
          pct((a.c.G || 0) / a.n) +
          tr(' до ', ' to ') +
          pct((b.c.G || 0) / b.n) +
          '</b>.'
        );
      },
    },
    {
      v: 'flow',
      title: tr('Где встречаются Z1842 и P58', 'Where Z1842 and P58 meet'),
      title2: tr('Кавказ и Аравия', 'Caucasus and Arabia'),
      params: { pair: 'J-Z1842~J-P58', at: '38.5,37.5', km: '300', min: '5' },
      describe: () => {
        const pair = block               ('surface-y').find((x) => x.a === 'J-Z1842' && x.b === 'J-P58') ;
        const at        = [38.5, 37.5],
          read = (r        ) => singleReading(pair.cells, at, r, 5);
        const left = read(150),
          right = read(500);
        return left.ok && right.ok
          ? tr(
              'Одна точка в Турции, два радиуса. Среди этих двух веток доля Z1842 с учётом родства и расстояния составляет <b>',
              'One point in Türkiye, two radii. Within these two branches, the share of Z1842 weighted by family ties and distance is <b>',
            ) +
              pct(left.frac) +
              tr('</b> в радиусе 150 км и <b>', '</b> at 150 km and <b>') +
              pct(right.frac) +
              tr('</b> в радиусе 500 км.', '</b> at 500 km.')
          : tr(
              'Выберите точку и сравните доли двух веток J1 по картам геопроектов. Измените радиус и сравните доли в той же точке.',
              'Select a point to compare two J1 branches on project maps. Change the radius and compare the shares at the same point.',
            );
      },
    },
  ];
}
let galleryScenes                                                          = [];
function drawGallery() {
  if (!onGallery) return;
  for (const { canvas, layer, box } of galleryScenes) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) continue;
    const p = new Painter(canvas, box, w, h, Math.min(2, window.devicePixelRatio || 1), dark, labels, true);
    layer.paint(p);
  }
}
function galleryMode(params                 , push         ) {
  const host = byId('gallery');
  host.hidden = false;
  onGallery = true;
  const keep = params.get('labels') === '0' ? '0' : '1';
  const hash = '#v=overview&labels=' + keep;
  if (hash !== location.hash)
    try {
      history[push ? 'pushState' : 'replaceState'](null, '', hash);
    } catch {
      location.hash = hash;
    }
  currentHash = location.hash;
  window.dispatchEvent(new Event('mapmode'));
  document.title = tr('Примеры на карте · ftdnastat', 'Map examples · ftdnastat');
  shell.dataset.mode = 'overview';
  shell.classList.remove('expanded');
  document.documentElement.classList.remove('atlas-expanded');
  big = false;
  dark = media.matches;
  labels = keep === '1';
  chosenZone = '';
  customRect = null;
  info = false;
  const stories = storyCollection().filter((s) => !!(dataCache.get('overview')                           )[dataKey(s.v, 'y')]);
  host.innerHTML =
    '<div class="gallery-title"><span class="overline">' +
    simpleDate(ver.built) +
    tr(
      '</span><h2>Истории на карте</h2><p>Сравните выборки, поменяйте масштаб и проверьте, как вывод зависит от данных.</p></div><div class="stories">',
      '</span><h2>Stories on the map</h2><p>Compare samples, zoom in and see how the results depend on the data.</p></div><div class="stories">',
    ) +
    stories
      .map((s, i) => {
        const dest = new URLSearchParams({ v: s.v, labels: keep, ...s.params });
        return (
          '<a class="story-link" href="#' +
          dest.toString() +
          '"><div class="story-top"><span class="overline">' +
          ico(s.v) +
          ' ' +
          modes[s.v] +
          '</span><span class="fine">' +
          s.title2 +
          '</span></div><canvas aria-hidden="true" id="sample' +
          i +
          '"></canvas><div class="story-bottom"><h2>' +
          esc(s.title) +
          '</h2><p>' +
          s.describe() +
          tr('</p><span class="story-go">Открыть карту ', '</p><span class="story-go">Open map ') +
          ico('right') +
          '</span></div></a>'
        );
      })
      .join('') +
    tr(
      '</div><div class="gallery-foot">FTDNA · YFull · Discover · Mitotree · AADR · Natural Earth 5.1.2<br>Это выборки участников и древних образцов. Переносить доли на всё население нельзя.</div>',
      '</div><div class="gallery-foot">FTDNA · YFull · Discover · Mitotree · AADR · Natural Earth 5.1.2<br>These are samples of test participants and ancient remains. The percentages do not describe the whole population.</div>',
    );
  galleryScenes = stories.map((s, i) => {
    raw = new URLSearchParams(s.params);
    canonical = new URLSearchParams();
    handlers = new Map();
    const layer = s.v === 'tree' ? treeCard() : s.v === 'kin' ? kinCard() : s.v === 'ancient' ? ancientCard() : surfaceCard();
    const box = zones[s.params.area]?.[1] || layer.box;
    return { canvas: byId                   ('sample' + i), box, layer };
  });
  handlers = new Map();
  rangeCallback = undefined;
  canonical = new URLSearchParams({ v: 'overview', labels: keep });
  drawGallery();
  if (push) window.scrollTo({ top: 0, behavior: 'instant' });
}

function exportMap() {
  if (!painter || pending) {
    cancelAnimationFrame(pending);
    paintNow();
  }
  const w = Math.min(1100, Math.max(414, painter.w)),
    phone = w < 640;
  const h = guard(Math.round((w * painter.h) / painter.w), 280, Math.round(w * 1.6));
  const scale = Math.max(2, Math.ceil(1920 / w));
  const frame = document.createElement('canvas'),
    p = new Painter(frame, currentBox(), w, h, scale, dark, labels, true);
  card.paint(p);
  const out = document.createElement('canvas'),
    g = out.getContext('2d') ,
    c = themeColors(dark);
  const margin = phone ? 17 : 28,
    textWidth = w - margin * 2;
  const font = (size        , weight = 400) => weight + ' ' + size + 'px Atlas, system-ui, sans-serif';
  const stamp = mapPngStamp(document.documentElement.lang, new Date());
  const bands = mapPngFrame(w, phone, dark, stamp, card.mapTitle, [modes[mode], card.meta].filter(Boolean).join(' · '));
  const descLine = phone ? 19 : 22, bodyLine = phone ? 21 : 24;
  const mapTop = bands.top;
  let y = mapTop + h + 18;
  const cap = card.exportCaption || card.selectedCaption || '';
  g.font = font(phone ? 16 : 18, 600);
  const caption = mapPngLines(g, cap, textWidth);
  const captionY = y;
  y += bodyLine * caption.length + (caption.length ? 7 : 0);
  g.font = font(phone ? 14 : 16);
  const notes = mapPngLines(g, card.exportNote || '', textWidth);
  const notesY = y;
  y += notes.length * descLine + 17;
  const footerY = y;
  g.font = font(phone ? 12 : 14);
  const source = mapPngLines(g, card.source + ' · Natural Earth 5.1.2', textWidth);
  const height = Math.ceil(y + source.length * descLine + 15) + bands.bottom;
  out.width = w * scale;
  out.height = height * scale;
  g.scale(scale, scale);
  g.fillStyle = c.panel;
  g.fillRect(0, 0, w, height);
  g.textBaseline = 'top';
  bands.paint(g, height);
  g.drawImage(frame, 0, mapTop, w, h);
  g.fillStyle = c.ink;
  g.font = font(phone ? 16 : 18, 600);
  caption.forEach((s, i) => g.fillText(s, margin, captionY + bodyLine * i));
  g.fillStyle = c.soft;
  g.font = font(phone ? 14 : 16);
  notes.forEach((s, i) => g.fillText(s, margin, notesY + descLine * i));
  g.font = font(phone ? 12 : 14);
  source.forEach((s, i) => g.fillText(s, margin, footerY + descLine * i));
  const name = mapPngName(mode, canonical, stamp.day, document.documentElement.lang, dark);
  out.toBlob((blob) => {
    if (!blob) {
      notify(tr('Не удалось создать PNG', 'Could not save PNG'));
      return;
    }
    const a = document.createElement('a'),
      url = URL.createObjectURL(blob);
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  });
}

// A slow response must not bring back the previous tab or overwrite a restored link.
let requestId = 0,
  waitingForData = false;
function update(opts                 , push = false, scroll = false) {
  const token = ++requestId;
  const requested = opts.get('v') || 'overview';
  const view = Object.hasOwn(modes, requested) ? requested : 'overview';
  const dna = opts.get('dna') === 'mt' ? 'mt' : 'y';
  const key = dataKey(view, dna);
  if (!exists(key)) {
    const alternate = dna === 'mt' ? 'y' : 'mt';
    if (exists(dataKey(view, alternate))) opts.set('dna', alternate);
    else opts.set('v', 'overview');
    update(opts, push, scroll);
    return;
  }
  const paint = () => {
    if (token !== requestId || hostElement.hidden) return;
    waitingForData = false;
    ready();
    if (onGallery !== (view === 'overview')) trees.clear();
    if (view === 'overview') galleryMode(opts, push);
    else renderCard(opts, push, scroll);
  };
  if (dataCache.has(key)) {
    paint();
    return;
  }
  if (push) {
    const hash = '#' + opts.toString();
    if (hash !== location.hash) history.pushState(null, '', hash);
    push = false;
  }
  currentHash = location.hash;
  waitingForData = true;
  progress();
  loadPart(key)
    .then(paint)
    .catch((cause) => {
      if (token === requestId) {
        waitingForData = false;
        progress({ cause, retry: () => update(opts, push, scroll) });
      }
    });
}
function renderFromURL() {
  slideActive = false;
  if (hostElement.hidden) {
    requestId++;
    waitingForData = false;
    currentHash = '';
    return;
  }
  update(new URLSearchParams(location.hash.slice(1)));
}
function block   (name        )    {
  if (onGallery) {
    const examples = dataCache.get('overview')                           ;
    return examples[name]     ;
  }
  return dataCache.get(name)     ;
}

const mapCanvas = byId                   ('canvas');
const mapWrap = byId('stage');
const region = byId                   ('region');
let pending = 0,
  noticeTimer = 0,
  slideActive = false;
let cachedMain                         = {};
let currentHash = '',
  lastV                  ;
function put(id        , html        ) {
  if (cachedMain[id] === html) return;
  byId(id).innerHTML = html;
  cachedMain[id] = html;
}
function notify(text        ) {
  const n = byId('notice');
  n.textContent = text;
  n.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => (n.hidden = true), 3200);
}
function renderCard(opts                 , push = false, scroll = false) {
  const leaving = onGallery;
  onGallery = false;
  byId('gallery').hidden = true;
  if (leaving) {
    byId('gallery').replaceChildren();
    galleryScenes = [];
  }
  const focused = ui.activeElement instanceof HTMLElement ? ui.activeElement.dataset.action : null;
  const before = byId('map-top').getBoundingClientRect().top;
  raw = opts;
  canonical = new URLSearchParams();
  handlers = new Map();
  mode = oneOf('v', Object.keys(modes)          , 'tree');
  shell.dataset.mode = mode;
  if (mode !== 'kin') slideActive = false;
  dark = media.matches;
  labels = flag('labels', true);
  borderLines = raw.get('borders') !== '0';
  gridLines = raw.get('grid') !== '0';
  showLegend = raw.get('legend') !== '0';
  layerMenu = raw.get('layers') === '1';
  if (!borderLines) canonical.set('borders', '0');
  if (!gridLines) canonical.set('grid', '0');
  if (!showLegend) canonical.set('legend', '0');
  if (layerMenu) canonical.set('layers', '1');
  info = flag('info');
  big = flag('big');
  chosenZone = use('area', '', (v) => Object.hasOwn(zones, v));
  const coords = readMapBox(raw.get('cam'));
  customRect = null;
  if (coords && coords[2] >= 0.75 && coords[3] >= 0.5) {
    customRect = clipBox(coords);
    canonical.set('cam', rectState(customRect));
    chosenZone = '';
  }
  if (!chosenZone) canonical.delete('area');
  rangeCallback = undefined;
  card = mode === 'tree' ? treeCard() : mode === 'kin' ? kinCard() : mode === 'ancient' ? ancientCard() : surfaceCard();
  const subtitle = mode === 'tree' ? '' : ' · ' + modes[mode];
  document.title = card.mapTitle + subtitle + ' · ftdnastat';
  shell.classList.toggle('expanded', big);
  document.documentElement.classList.toggle('atlas-expanded', big);
  byId('title').textContent = card.title;
  byId('lead').textContent = card.lead;
  const clearText = tr('Снять выбор', 'Clear selection');
  put(
    'actions',
    (card.clearSelection
      ? btn('clearSelection', clearText, card.clearSelection, 'outline')
      : '<button type="button" class="outline" disabled data-action="clearSelection">' + clearText + '</button>') +
      btn('export', ico('download') + '<span>' + tr('Экспорт в PNG', 'Export PNG') + '</span>', exportMap, 'outline export-png'),
  );
  put('controls', card.controls);
  drawSearch(card.finder);
  const quick = byId('quick');
  quick.hidden = big || !card.selectedCaption;
  quick.innerHTML = '<span aria-live="polite">' + esc(card.selectedCaption || '') + '</span>' + ico('down');
  byId('map-title').textContent = card.mapTitle;
  byId('map-meta').textContent = card.meta;
  region.value = customRect ? 'custom' : chosenZone || 'default';
  tools.sync();
  byId('legend').hidden = !showLegend;
  mapCanvas.setAttribute('aria-label', card.mapTitle + '. ' + card.meta + '. ' + (card.selectedCaption || ''));
  byId('tip').hidden = true;
  const pick = byId('pick');
  pick.hidden = !big || !card.selectedCaption;
  pick.textContent = card.selectedCaption || '';
  if (!slideActive) put('tools', card.tools || '');
  else if (card.live !== undefined && ui.getElementById('live')) {
    byId('live').textContent = card.live;
    for (const tick of byId('tools').querySelectorAll                   ('.tick')) {
      tick.setAttribute('aria-pressed', String(tick.dataset.action === 'year' + canonical.get('years')));
    }
  }
  put('legend', card.legend);
  put('panel', card.panel + btn('toMap', ico('pin') + tr('К карте', 'Back to map'), focusStage, 'outline to-map'));
  put('extra', card.extra);
  byId('hint').textContent =
    mode === 'kin' && (canonical.get('from') === 'none' || canonical.get('to') === 'none')
      ? tr('Нажмите на точки двух выборок, чтобы увидеть общие линии.', 'Tap two sample locations to see their shared lines.')
      : mode === 'tree' && canonical.get('paint') === 'share'
        ? tr(
            'Нажмите на страну или регион, чтобы узнать долю ветки в выборке.',
            'Tap a country or region to see the branch share.',
          )
        : mode === 'tree'
          ? tr(
              'Нажмите на страну или регион, чтобы увидеть состав выборки. Выберите ветку в легенде, чтобы раскрыть её.',
              'Tap a country or region to see the sample breakdown. Choose a branch in the legend to explore it.',
            )
          : mode === 'kin'
            ? tr(
                'Нажмите на точку, чтобы поменять вторую территорию. Дуги соединяют выборки и не указывают путь миграции.',
                'Select a point to change the second place. Arcs link samples and do not show migration routes.',
              )
            : mode === 'ancient'
              ? tr(
                  'Нажмите на круг, чтобы убрать точку из расчёта или вернуть её. Близкие точки удобно различать при увеличении.',
                  'Tap a circle to exclude or restore that site. Zoom in to separate nearby points.',
                )
              : tr(
                  'Нажмите на сушу, чтобы сравнить ветки в окрестностях выбранной точки.',
                  'Tap the map on land to compare the branches nearby.',
                );
  byId('info').setAttribute('aria-expanded', String(info));
  byId('method').hidden = !info;
  put('method', card.notes);
  byId('source').textContent = card.source;
  if (focused) ui.querySelector             ('[data-action="' + CSS.escape(focused) + '"]')?.focus({ preventScroll: true });
  save(push);
  currentHash = location.hash;
  window.dispatchEvent(new Event('mapmode'));
  if (scroll) focusStage();
  else if (!big && before < 0 && lastV === mode && !slideActive && !focused?.startsWith('case')) {
    const after = byId('map-top').getBoundingClientRect().top;
    if (Math.abs(after - before) > 1) window.scrollBy(0, after - before);
  }
  if (leaving) window.scrollTo({ top: 0, behavior: 'instant' });
  lastV = mode;
  redraw();
}
function paintNow() {
  pending = 0;
  if (onGallery) {
    drawGallery();
    return;
  }
  if (!card || !mapCanvas.clientWidth) return;
  const w = mapCanvas.clientWidth,
    h = mapCanvas.clientHeight;
  const p = new Painter(mapCanvas, currentBox(), w, h, Math.min(3, window.devicePixelRatio || 1), dark, labels);
  card.paint(p);
  painter = p;
}
function redraw() {
  if (!pending) pending = requestAnimationFrame(paintNow);
}
function onDelegate(ev       ) {
  const target = ev.target instanceof Element ? ev.target.closest             ('[data-action]') : null;
  if (!target || target.hasAttribute('disabled')) return;
  if (target.tagName === 'BUTTON' ? ev.type !== 'click' : ev.type !== 'change') return;
  const fn = handlers.get(target.dataset.action || '');
  if (fn) fn((target                     ).value);
}
ui.addEventListener('click', onDelegate);
ui.addEventListener('change', onDelegate);
ui.addEventListener('input', (ev) => {
  if (ev.target instanceof HTMLInputElement && ev.target.id === 'time' && rangeCallback) {
    slideActive = true;
    rangeCallback(ev.target.valueAsNumber);
  }
});
ui.addEventListener('change', (ev) => {
  if (ev.target instanceof HTMLInputElement && ev.target.id === 'time') {
    slideActive = false;
    const value = ev.target.value;
    if (canonical.get('years') !== value) rangeCallback?.(+value);
    else {
      ev.target.defaultValue = value;
      cachedMain.tools = card.tools || '';
    }
  }
});
window.addEventListener('hashchange', () => {
  if (currentHash !== location.hash) renderFromURL();
});
window.addEventListener('popstate', () => {
  if (currentHash !== location.hash) renderFromURL();
});
window.addEventListener('pageshow', (ev) => {
  if (ev.persisted && !waitingForData) {
    cachedMain = {};
    renderFromURL();
  }
});
media.addEventListener('change', () => {
  if (!hostElement.hidden && !waitingForData && canonical) renderFromURL();
});
byId('quick').onclick = () => {
  byId('panel').scrollIntoView({ block: 'start', behavior: 'instant' });
  byId('panel').focus({ preventScroll: true });
};
byId('info').innerHTML = ico('info') + tr('Как считали и что означают цвета ', 'Methods and colours ') + ico('down');
byId('info').onclick = () => {
  change({ info: info ? 0 : 1 });
  if (info) byId('info').scrollIntoView({ block: 'nearest' });
};
region.innerHTML =
  tr(
    '<option value="default">Обзор</option><option disabled value="custom">Свой масштаб</option>',
    '<option value="default">Overview</option><option disabled value="custom">Custom zoom</option>',
  ) +
  Object.entries(zones)
    .map(([k, [v]]) => '<option value="' + k + '">' + esc(v) + '</option>')
    .join('');
region.onchange = () => change({ area: region.value === 'default' ? null : region.value, cam: null });
function localXY(e            )        {
  const r = mapCanvas.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
}
function tooltip(e              ) {
  const [x, y] = localXY(e),
    spot = painter.find(x, y),
    w = painter.world(x, y);
  const title = spot?.title ?? card.onHover?.(w, painter.territory(w));
  const tip = byId('tip');
  tip.hidden = !title;
  if (!title) return;
  tip.textContent = title;
  tip.style.left = guard(x + 14, 6, Math.max(6, painter.w - tip.offsetWidth - 7)) + 'px';
  tip.style.top = (y < tip.offsetHeight + 12 ? y + 13 : y - tip.offsetHeight - 10) + 'px';
}
const camera = bindMapGestures({
  surface: mapCanvas, box: currentBox, apply: setCamera, move: moveBox, reset: resetCamera,
  active: () => !!painter && !waitingForData && !onGallery && !hostElement.hidden,
  grab: () => true,
  start: () => { byId('tip').hidden = true; },
  hover: (e) => { if (!big) tooltip(e); },
  tap: ([x, y]) => {
    const xy = painter.world(x, y), h = painter.find(x, y);
    if (h) h.action();
    else card.onMap?.(xy, painter.territory(xy));
  },
});
mapCanvas.addEventListener('pointerleave', () => (byId('tip').hidden = true));
const tools = mountMapControls({
  frame: mapCanvas.parentElement , name: 'atlas', legacyIds: true,
  zoom: (k) => camera.zoom(k), reset: resetCamera,
  open: () => layerMenu, setOpen: (on) => change({ layers: on ? 1 : null }),
  big: () => big, expand: (on) => change({ big: on ? 1 : 0 }),
  layers: [
    { key: 'labels', title: tr('Подписи', 'Labels'), checked: () => labels, toggle: (on) => change({ labels: on ? 1 : 0 }) },
    { key: 'borders', title: tr('Границы', 'Borders'), checked: () => borderLines, toggle: (on) => change({ borders: on ? null : 0 }) },
    { key: 'grid', title: tr('Градусная сетка', 'Grid'), checked: () => gridLines, toggle: (on) => change({ grid: on ? null : 0 }) },
    { key: 'legend', title: tr('Легенда', 'Legend'), checked: () => showLegend, toggle: (on) => change({ legend: on ? null : 0 }) },
  ],
});
new ResizeObserver(redraw).observe(mapCanvas);
new ResizeObserver(() => {
  if (onGallery) redraw();
}).observe(byId('gallery'));
findBounds();
renderFromURL();
document.fonts.ready.then(redraw);

}
bootAtlas();
})();
