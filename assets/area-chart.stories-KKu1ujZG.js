import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,S as r,V as i,n as a,r as o,z as s}from"./iframe-pYbByW2k.js";import{n as c,t as l}from"./clsx-IgXmugU6.js";import{Cn as u,D as d,Di as f,Dt as p,E as m,Fr as h,Ji as g,Ki as _,Kr as v,O as y,Ot as b,Pi as x,Ri as S,T as ee,Ur as te,Yi as ne,_i as C,en as re,er as w,in as ie,mi as T,mt as ae,n as oe,o as se,pt as ce,qi as le,qr as ue,r as de,t as fe,tr as pe,vi as me,vt as he,w as ge,yi as E,yn as _e}from"./chart-DcvPgvQ-.js";import{d as ve,g as ye,h as be,i as xe,r as Se,u as Ce}from"./CartesianChart-Cdh_42Or.js";import{i as we,n as Te,r as Ee,t as De}from"./AreaChart-CfAPQUyo.js";import{n as Oe,t as ke}from"./YAxis-BrDaB3O0.js";import{n as Ae,t as je}from"./dist-B1ljAZPu.js";import{i as Me,n as Ne,o as Pe,t as Fe}from"./shared-gVbxnTB9.js";var D;function O(){return(O=t((()=>{D=class{constructor(e){var{x:t,y:n}=e;this.xAxisScale=t,this.yAxisScale=n}map(e,t){var{position:n}=t;return{x:this.xAxisScale.map(e.x,{position:n})??0,y:this.yAxisScale.map(e.y,{position:n})??0}}mapWithFallback(e,t){var{position:n,fallback:r}=t,i=r===`rangeMin`?this.yAxisScale.rangeMin():r===`rangeMax`?this.yAxisScale.rangeMax():0,a=r===`rangeMin`?this.xAxisScale.rangeMin():r===`rangeMax`?this.xAxisScale.rangeMax():0;return{x:this.xAxisScale.map(e.x,{position:n})??a,y:this.yAxisScale.map(e.y,{position:n})??i}}isInRange(e){var{x:t,y:n}=e,r=t==null||this.xAxisScale.isInRange(t),i=n==null||this.yAxisScale.isInRange(n);return r&&i}}})))()}function k(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function A(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?k(Object(n),!0).forEach(function(t){Ie(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):k(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Ie(e,t,n){return(t=Le(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Le(e){var t=Re(e,`string`);return typeof t==`symbol`?t:t+``}function Re(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function j(){return j=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},j.apply(null,arguments)}function ze(e){var t=me();return(0,P.useEffect)(()=>(t(m(e)),()=>{t(y(e))})),null}function Be(e){var{xAxisId:t,yAxisId:n,shape:r,className:i,ifOverflow:a}=e,o=ue(),s=ee(),c=E(e=>_e(e,t)),d=E(e=>u(e,n)),f=E(e=>ie(e,`xAxis`,t,o)),m=E(e=>ie(e,`yAxis`,n,o)),h=te();if(!s||!h||c==null||d==null||f==null||m==null)return null;var g=Ve(f,m,h,e.position,c.orientation,d.orientation,e);if(!g)return null;var v=g[0],y=g[1];if(v==null||y==null)return null;var{x:b,y:x}=v,{x:S,y:C}=y,re=A(A({clipPath:a===`hidden`?`url(#${s})`:void 0},ne(e)),{},{x1:b,y1:x,x2:S,y2:C}),w=ye({x1:b,y1:x,x2:S,y2:C});return N.createElement(p,{zIndex:e.zIndex},N.createElement(_,{className:l(`recharts-reference-line`,i)},F(r,re),N.createElement(ce,j({},w,{lowerWidth:w.width,upperWidth:w.width}),N.createElement(ae,{label:e.label}),e.children)))}function M(e){var t=f(e,He);return N.createElement(N.Fragment,null,N.createElement(ze,{yAxisId:t.yAxisId,xAxisId:t.xAxisId,ifOverflow:t.ifOverflow,x:t.x,y:t.y,segment:t.segment}),N.createElement(Be,t))}var N,P,F,I,L,R,Ve,He;function Ue(){return(Ue=t((()=>{N=e(s()),P=s(),c(),le(),he(),x(),be(),h(),d(),C(),re(),v(),ge(),g(),b(),pe(),O(),F=(e,t)=>{var n;if(N.isValidElement(e))n=N.cloneElement(e,t);else if(typeof e==`function`)n=e(t);else{if(!T(t.x1)||!T(t.y1)||!T(t.x2)||!T(t.y2))return null;n=N.createElement(`line`,j({},t,{className:`recharts-reference-line-line`}))}return n},I=(e,t,n,r,i,a)=>{var{x:o,width:s}=a,c=i.map(e,{position:n});if(!T(c)||t===`discard`&&!i.isInRange(c))return null;var l=[{x:o+s,y:c},{x:o,y:c}];return r===`left`?l.reverse():l},L=(e,t,n,r,i,a)=>{var{y:o,height:s}=a,c=i.map(e,{position:n});if(!T(c)||t===`discard`&&!i.isInRange(c))return null;var l=[{x:c,y:o+s},{x:c,y:o}];return r===`top`?l.reverse():l},R=(e,t,n,r)=>{var i=[r.mapWithFallback(e[0],{position:n,fallback:`rangeMin`}),r.mapWithFallback(e[1],{position:n,fallback:`rangeMax`})];return t===`discard`&&i.some(e=>!r.isInRange(e))?null:i},Ve=(e,t,n,r,i,a,o)=>{var{x:s,y:c,segment:l,ifOverflow:u}=o,d=S(s);return S(c)?I(c,u,r,a,t,n):d?L(s,u,r,i,e,n):l!=null&&l.length===2?R(l,u,r,new D({x:e,y:t})):null},He={ifOverflow:`discard`,xAxisId:0,yAxisId:0,fill:`none`,label:!1,stroke:`#ccc`,fillOpacity:1,strokeWidth:1,position:`middle`,zIndex:w.line},M.displayName=`ReferenceLine`})))()}function We({data:e,config:t,categoryKey:n,stackMode:r=`none`,curve:i=`natural`,gradient:a=!1,showGrid:o=!0,showXAxis:s=!0,showYAxis:c=!1,showTooltip:l=!0,showLegend:u=!1,tooltipIndicator:d=`dot`,categoryFormatter:f,valueFormatter:p,className:m,children:h,title:g,desc:_}){let v=Pe(t,n),y=r!==`none`,b=(0,Ge.useId)().replace(/[^\w-]/g,``);return(0,z.jsx)(fe,{config:t,className:je(`h-64 w-full`,m),children:(0,z.jsxs)(De,{title:g,desc:_,data:e,margin:{left:12,right:12},stackOffset:r===`percent`?`expand`:void 0,children:[a&&(0,z.jsx)(`defs`,{children:v.map(e=>(0,z.jsxs)(`linearGradient`,{id:`${b}-${e}`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,z.jsx)(`stop`,{offset:`5%`,stopColor:`var(--color-${e})`,stopOpacity:.8}),(0,z.jsx)(`stop`,{offset:`95%`,stopColor:`var(--color-${e})`,stopOpacity:.1})]},e))}),o&&(0,z.jsx)(Ce,{vertical:!1}),(0,z.jsx)(Se,{dataKey:n,hide:!s,tickLine:!1,axisLine:!1,tickMargin:8,tickFormatter:f?e=>f(String(e)):void 0}),(0,z.jsx)(ke,{hide:!c,tickLine:!1,axisLine:!1,tickMargin:8,tickFormatter:r===`percent`?Fe:p}),l&&Me({config:t,categoryKey:n,tooltipIndicator:d,categoryFormatter:f,valueFormatter:p}),v.map(e=>(0,z.jsx)(Ee,{dataKey:e,type:i,stackId:y?`a`:void 0,fill:a?`url(#${b}-${e})`:`var(--color-${e})`,fillOpacity:.4,stroke:`var(--color-${e})`},e)),u&&(0,z.jsx)(oe,{itemSorter:null,content:(0,z.jsx)(de,{})}),h]})})}var Ge,z;function Ke(){return(Ke=t((()=>{Ge=s(),Te(),ve(),xe(),Oe(),we(),se(),Ae(),Ne(),z=r()})))()}var qe,B,Je,V,H,U,W,G,K,q,J,Y,X,Z,Q,Ye;function $(){return($=t((()=>{n(),a(),Ue(),Ke(),qe=r(),i(),{expect:B}=__STORYBOOK_MODULE_TEST__,Je=[{month:`January`,desktop:186,mobile:80},{month:`February`,desktop:305,mobile:200},{month:`March`,desktop:237,mobile:120},{month:`April`,desktop:73,mobile:190},{month:`May`,desktop:209,mobile:130},{month:`June`,desktop:214,mobile:140}],V={desktop:{label:`Desktop`,color:`var(--chart-1)`},mobile:{label:`Mobile`,color:`var(--chart-2)`}},H=o.meta({title:`Charts/Area Chart`,component:We,args:{data:Je,config:V,categoryKey:`month`,categoryFormatter:e=>e.slice(0,3),className:`max-w-lg`},parameters:{docs:{description:{component:"AreaChart draws an area chart from plain props: pass `data`, a `ChartConfig` (one key per series,\nwith label and color) and the `categoryKey` of the x-axis field. Series are the `config` keys except\n`categoryKey`, colored `var(--color-<key>)`. Use `stackMode` to stack, `curve` for the line shape,\n`gradient` for a faded fill, and the formatters for ticks and tooltip. For anything the props do not\ncover, pass Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs)\nby hand.\n\n@summary Area chart from data + config props; stack, curve, gradient, legend and formatters"}}}}),U=H.story({name:`Default`,play:async({canvasElement:e})=>{await B(e.querySelectorAll(`.recharts-area-area`).length).toBeGreaterThan(0)}}),W=H.story({name:`Linear`,args:{curve:`linear`}}),G=H.story({name:`Step`,args:{curve:`step`}}),K=H.story({name:`Stacked`,args:{stackMode:`normal`}}),q=H.story({name:`Percent`,args:{stackMode:`percent`,showYAxis:!0},play:async({canvas:e})=>{await B(await e.findByText(`100%`)).toBeInTheDocument()}}),J=H.story({name:`Gradient`,args:{gradient:!0,stackMode:`normal`}}),Y=H.story({name:`Legend`,args:{showLegend:!0,stackMode:`normal`},play:async({canvas:e})=>{await B(await e.findByText(`Desktop`)).toBeVisible(),await B(e.getByText(`Mobile`)).toBeVisible()}}),X=H.story({name:`Label-only Config Key`,args:{showLegend:!0,config:{visitors:{label:`Visitors`},...V}},play:async({canvas:e})=>{await B(await e.findByText(`Desktop`)).toBeVisible(),await B(e.getByText(`Mobile`)).toBeVisible(),await B(e.queryByText(`Visitors`)).toBeNull()}}),Z=H.story({name:`Y Axis + valueFormatter`,args:{showYAxis:!0,valueFormatter:e=>`$${e}`},play:async({canvas:e})=>{await B((await e.findAllByText(/^\$\d+$/)).length).toBeGreaterThan(0)}}),Q=H.story({name:`Children escape hatch`,args:{children:(0,qe.jsx)(M,{y:200,stroke:`var(--muted-foreground)`,strokeDasharray:`4 4`,label:`Target`})},play:async({canvas:e})=>{await B(await e.findByText(`Target`)).toBeInTheDocument()}}),Ye=[`Default`,`Linear`,`Step`,`Stacked`,`Percent`,`Gradient`,`Legend`,`LabelOnlyConfigKey`,`YAxisValueFormatter`,`Children`],U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-area-area").length
    ).toBeGreaterThan(0)
  },
})`,...U.input.parameters?.docs?.source},description:{story:`Show how one or more series change over time, with overlapping translucent areas.

@summary the default overlapping area chart with natural curves`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({ name: "Linear", args: { curve: "linear" } })`,...W.input.parameters?.docs?.source},description:{story:`Use straight segments when points are discrete measurements and smoothing would suggest values in between.

@summary straight lines between points`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({ name: "Step", args: { curve: "step" } })`,...G.input.parameters?.docs?.source},description:{story:`Use steps when the value holds until the next point, such as a price or plan tier.

@summary step lines for values that hold until the next change`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Stacked",
  args: { stackMode: "normal" },
})`,...K.input.parameters?.docs?.source},description:{story:`Stack the series to show how parts add up to a total.

@summary series stacked on top of each other to show a total`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Percent",
  args: { stackMode: "percent", showYAxis: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("100%")).toBeInTheDocument()
  },
})`,...q.input.parameters?.docs?.source},description:{story:`Stack the series to fill 100% to compare their shares, not their amounts; the value axis shows percents.

@summary stacked to 100% to compare each series' share`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Gradient",
  args: { gradient: true, stackMode: "normal" },
})`,...J.input.parameters?.docs?.source},description:{story:`Fade the fill from top to bottom for a lighter look, often on dashboards with one or two series.

@summary areas with a vertical gradient fill`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Legend",
  args: { showLegend: true, stackMode: "normal" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Name the series below the chart when the colors alone do not say which is which.

@summary a legend that names each series`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Label-only Config Key",
  args: {
    showLegend: true,
    config: { visitors: { label: "Visitors" }, ...config },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
    await expect(canvas.queryByText("Visitors")).toBeNull()
  },
})`,...X.input.parameters?.docs?.source},description:{story:"A `config` key without `color` or `theme` only names things (shadcn's `visitors: { label }`); it is not drawn\nas a series, and gets no legend or tooltip row.\n\n@summary label-only config keys are not series",...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Y Axis + valueFormatter",
  args: { showYAxis: true, valueFormatter: (value) => \`$\${value}\` },
  play: async ({ canvas }) => {
    await expect(
      (await canvas.findAllByText(/^\\$\\d+$/)).length
    ).toBeGreaterThan(0)
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Show the value axis when readers need the scale; \`valueFormatter\` formats its ticks and the tooltip values.

@summary a y-axis with formatted values, such as currency`,...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Children escape hatch",
  args: {
    children: (
      <ReferenceLine
        y={200}
        stroke="var(--muted-foreground)"
        strokeDasharray="4 4"
        label="Target"
      />
    ),
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Target")).toBeInTheDocument()
  },
})`,...Q.input.parameters?.docs?.source},description:{story:`Pass Recharts elements as \`children\` for what the props do not cover, such as a target line.

@summary children escape hatch: a ReferenceLine marks a target`,...Q.input.parameters?.docs?.description}}}})))()}$();export{Q as Children,U as Default,J as Gradient,X as LabelOnlyConfigKey,Y as Legend,W as Linear,q as Percent,K as Stacked,G as Step,Z as YAxisValueFormatter,Ye as __namedExportsOrder,H as default};