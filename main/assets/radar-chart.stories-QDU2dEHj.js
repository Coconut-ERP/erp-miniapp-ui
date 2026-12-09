import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{n as o,o as s,r as c,t as l}from"./chart-CNh_kOIy.js";import{n as u,t as d}from"./PolarAngleAxis-DwGmUIjE.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./RadarChart-DoIDGJrV.js";import{n as v,t as y}from"./dist-B1ljAZPu.js";import{i as b,n as x,o as S}from"./shared-BJg78bMW.js";function C({data:e,config:t,categoryKey:n,showDots:r=!1,showGrid:i=!0,gridShape:a=`polygon`,fillOpacity:s=.6,showTooltip:u=!0,showLegend:p=!1,tooltipIndicator:m=`dot`,categoryFormatter:h,valueFormatter:v,className:x,children:C,title:T,desc:E}){let D=S(t,n),O=s===0;return(0,w.jsx)(l,{config:t,className:y(`mx-auto aspect-square h-64`,x),children:(0,w.jsxs)(_,{title:T,desc:E,data:e,outerRadius:p?`65%`:`80%`,children:[u&&b({config:t,categoryKey:n,tooltipIndicator:m,categoryFormatter:h,valueFormatter:v}),(0,w.jsx)(d,{dataKey:n,tickFormatter:h?e=>h(String(e)):void 0}),i&&(0,w.jsx)(f,{gridType:a}),D.map(e=>(0,w.jsx)(g,{dataKey:e,fill:`var(--color-${e})`,fillOpacity:s,stroke:O?`var(--color-${e})`:void 0,strokeWidth:O?2:void 0,dot:r?{r:4,fillOpacity:1}:!1},e)),p&&(0,w.jsx)(o,{itemSorter:null,content:(0,w.jsx)(c,{})}),C]})})}var w;function T(){return(T=e((()=>{m(),u(),h(),p(),s(),v(),x(),w=n()})))()}var E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{t(),i(),T(),r(),{expect:E}=__STORYBOOK_MODULE_TEST__,D=[{month:`January`,desktop:186,mobile:80},{month:`February`,desktop:305,mobile:200},{month:`March`,desktop:237,mobile:120},{month:`April`,desktop:73,mobile:190},{month:`May`,desktop:209,mobile:130},{month:`June`,desktop:214,mobile:140}],O={desktop:{label:`Desktop`,color:`var(--chart-1)`},mobile:{label:`Mobile`,color:`var(--chart-2)`}},k={desktop:O.desktop},A=a.meta({title:`Charts/Radar Chart`,component:C,args:{data:D,config:k,categoryKey:`month`,categoryFormatter:e=>e.slice(0,3)},parameters:{docs:{description:{component:"RadarChart draws a radar (spider) chart from plain props: pass `data`, a `ChartConfig` (one key per series,\nwith label and color) and the `categoryKey` of the field that names each axis. Series are the `config` keys except\n`categoryKey`, colored `var(--color-<key>)`. Use `showDots` to mark values, `gridShape` for polygon or circle\nrings, `fillOpacity` (0 = outlines only), and the formatters for axis labels and tooltip. For anything the props do\nnot cover, pass Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.\n\n@summary Radar chart from data + config props; dots, grid shape, fill opacity, legend and formatters"}}}}),j=A.story({name:`Default`,play:async({canvasElement:e,canvas:t})=>{await E(e.querySelectorAll(`.recharts-radar`).length).toBe(1),await E(await t.findByText(`Feb`)).toBeInTheDocument()}}),M=A.story({name:`Multiple`,args:{config:O,showLegend:!0},play:async({canvas:e})=>{await E(await e.findByText(`Desktop`)).toBeVisible(),await E(e.getByText(`Mobile`)).toBeVisible()}}),N=A.story({name:`Dots`,args:{showDots:!0},play:async({canvasElement:e})=>{await E(e.querySelectorAll(`.recharts-radar-dot`).length).toBe(D.length)}}),P=A.story({name:`Circle Grid`,args:{gridShape:`circle`}}),F=A.story({name:`Lines Only`,args:{config:O,fillOpacity:0}}),I=[`Default`,`Multiple`,`Dots`,`CircleGrid`,`LinesOnly`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  play: async ({ canvasElement, canvas }) => {
    await expect(canvasElement.querySelectorAll(".recharts-radar").length).toBe(
      1
    )
    await expect(await canvas.findByText("Feb")).toBeInTheDocument()
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Compare one series across several dimensions at a glance.

@summary one filled series on a polygon grid`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  args: { config, showLegend: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
  },
})`,...M.input.parameters?.docs?.source},description:{story:`Overlay several series to compare their profiles; the legend names each one.

@summary two series overlaid, with a legend`,...M.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Dots",
  args: { showDots: true },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-radar-dot").length
    ).toBe(data.length)
  },
})`,...N.input.parameters?.docs?.source},description:{story:`Mark each value with a dot so single points are easy to read.

@summary dots on every value`,...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Circle Grid",
  args: { gridShape: "circle" },
})`,...P.input.parameters?.docs?.source},description:{story:`Draw the grid as circles for a softer look.

@summary grid rings as circles`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Lines Only",
  args: { config, fillOpacity: 0 },
})`,...F.input.parameters?.docs?.source},description:{story:`Draw outlines only, so overlapping series stay readable.

@summary two series as outlines without fill`,...F.input.parameters?.docs?.description}}}})))()}L();export{P as CircleGrid,j as Default,N as Dots,F as LinesOnly,M as Multiple,I as __namedExportsOrder,A as default};