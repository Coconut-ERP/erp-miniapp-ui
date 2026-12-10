import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{n as o,o as s,r as c,t as l}from"./chart-DcvPgvQ-.js";import{d as u,i as d,r as f,u as p}from"./CartesianChart-Cdh_42Or.js";import{i as m,n as h,r as g,t as _}from"./BarChart-CwsbLXhq.js";import{n as v,t as y}from"./YAxis-BrDaB3O0.js";import{n as b,t as x}from"./dist-B1ljAZPu.js";import{a as S,i as C,n as w,o as T,t as E}from"./shared-gVbxnTB9.js";function D({data:e,config:t,categoryKey:n,stackMode:r=`none`,orientation:i=`vertical`,radius:a=4,showValueLabels:s=!1,showGrid:u=!0,showXAxis:d,showYAxis:m,showTooltip:h=!0,showLegend:v=!1,tooltipIndicator:b=`dot`,categoryFormatter:w,valueFormatter:D,className:k,children:A,title:j,desc:M}){let N=T(t,n),P=r!==`none`,F=i===`horizontal`,I=d??!F,L=m??F,R=w?e=>w(String(e)):void 0,z=r===`percent`?E:D,B={type:`category`,dataKey:n,tickFormatter:R},V={type:`number`,tickFormatter:z},H={tickLine:!1,axisLine:!1,tickMargin:8},U=a,W=e=>{if(!P||N.length===1)return U;let t=e===N.length-1;return e!==0&&!t?0:F?t?[0,U,U,0]:[U,0,0,U]:t?[U,U,0,0]:[0,0,U,U]};return(0,O.jsx)(l,{config:t,className:x(`h-64 w-full`,k),children:(0,O.jsxs)(_,{title:j,desc:M,data:e,layout:F?`vertical`:`horizontal`,margin:s&&!P?F?{right:40}:{top:20}:void 0,stackOffset:r===`percent`?`expand`:void 0,children:[u&&(0,O.jsx)(p,{vertical:F,horizontal:!F}),(0,O.jsx)(f,{hide:!I,...H,...F?V:B}),(0,O.jsx)(y,{hide:!L,...H,...F?B:V}),h&&C({config:t,categoryKey:n,tooltipIndicator:b,categoryFormatter:w,valueFormatter:D}),N.map((e,t)=>(0,O.jsx)(g,{dataKey:e,fill:`var(--color-${e})`,radius:W(t),stackId:P?`a`:void 0,children:s&&S({dataKey:e,valueFormatter:D,position:P?`inside`:F?`right`:`top`,className:P?`fill-foreground stroke-background stroke-3 [paint-order:stroke]`:`fill-foreground`})},e)),v&&(0,O.jsx)(o,{itemSorter:null,content:(0,O.jsx)(c,{})}),A]})})}var O;function k(){return(k=e((()=>{h(),u(),d(),v(),m(),s(),b(),w(),O=n()})))()}var A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{t(),i(),k(),r(),{expect:A}=__STORYBOOK_MODULE_TEST__,j=[{month:`January`,desktop:186,mobile:80},{month:`February`,desktop:305,mobile:200},{month:`March`,desktop:237,mobile:120},{month:`April`,desktop:73,mobile:190},{month:`May`,desktop:209,mobile:130},{month:`June`,desktop:214,mobile:140}],M={desktop:{label:`Desktop`,color:`var(--chart-1)`},mobile:{label:`Mobile`,color:`var(--chart-2)`}},N=a.meta({title:`Charts/Bar Chart`,component:D,args:{data:j,config:{desktop:{label:`Desktop`,color:`var(--chart-1)`}},categoryKey:`month`,categoryFormatter:e=>e.slice(0,3),className:`max-w-lg`},parameters:{docs:{description:{component:"BarChart draws a bar chart from plain props: pass `data`, a `ChartConfig` (one key per series,\nwith label and color) and the `categoryKey` of the category field. Series are the `config` keys except\n`categoryKey`, colored `var(--color-<key>)`. Use `orientation` for horizontal bars, `stackMode` to stack,\n`radius` for the corners, `showValueLabels` to print values, and the formatters for ticks, labels and\ntooltip. `showXAxis`/`showYAxis` always mean the screen axes; by default\nthe category axis is shown and the value axis hidden, in both orientations. For anything the props do not cover, pass\nRecharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.\n\n@summary Bar chart from data + config props; orientation, stack, radius, value labels, legend and formatters"}}}}),P=N.story({name:`Default`,play:async({canvasElement:e})=>{await A(e.querySelectorAll(`.recharts-bar-rectangle`).length).toBe(j.length)}}),F=N.story({name:`Multiple`,args:{config:M,tooltipIndicator:`dashed`}}),I=N.story({name:`Horizontal`,args:{orientation:`horizontal`},play:async({canvas:e})=>{await A(await e.findByText(`Feb`)).toBeVisible()}}),L=N.story({name:`Stacked`,args:{config:M,stackMode:`normal`,showLegend:!0},play:async({canvas:e})=>{await A(await e.findByText(`Desktop`)).toBeVisible(),await A(e.getByText(`Mobile`)).toBeVisible()}}),R=N.story({name:`Percent`,args:{config:M,stackMode:`percent`,showYAxis:!0},play:async({canvas:e})=>{await A(await e.findByText(`100%`)).toBeInTheDocument()}}),z=N.story({name:`Value Labels`,args:{showValueLabels:!0,valueFormatter:e=>`${e} visits`},play:async({canvas:e})=>{await A(await e.findByText(`305 visits`,{},{timeout:5e3})).toBeInTheDocument()}}),B=[`Default`,`Multiple`,`Horizontal`,`Stacked`,`Percent`,`ValueLabels`],P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-bar-rectangle").length
    ).toBe(data.length)
  },
})`,...P.input.parameters?.docs?.source},description:{story:`Compare one amount across categories, such as visitors per month.

@summary one series of vertical bars`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  args: { config, tooltipIndicator: "dashed" },
})`,...F.input.parameters?.docs?.source},description:{story:`Put bars of several series side by side to compare them per category.

@summary two series grouped per category`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Horizontal",
  args: { orientation: "horizontal" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Feb")).toBeVisible()
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Lay bars horizontally when category names are long or there are many categories; the categories move
to the y-axis, which is shown by default while the value axis is hidden.

@summary horizontal bars with the categories on the y-axis`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Stacked",
  args: { config, stackMode: "normal", showLegend: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
  },
})`,...L.input.parameters?.docs?.source},description:{story:`Stack the series to show how parts add up to a total; the legend names each part.

@summary series stacked into one bar per category, with a legend`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Percent",
  args: { config, stackMode: "percent", showYAxis: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("100%")).toBeInTheDocument()
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Stack the series to fill 100% to compare their shares, not their amounts; the value axis shows percents.

@summary stacked to 100% to compare each series' share`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Value Labels",
  args: { showValueLabels: true, valueFormatter: (value) => \`\${value} visits\` },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("305 visits", {}, { timeout: 5000 })
    ).toBeInTheDocument()
  },
})`,...z.input.parameters?.docs?.source},description:{story:`Print each value at the end of its bar when exact numbers matter; \`valueFormatter\` formats them.

@summary values printed above each bar`,...z.input.parameters?.docs?.description}}}})))()}V();export{P as Default,I as Horizontal,F as Multiple,R as Percent,L as Stacked,z as ValueLabels,B as __namedExportsOrder,N as default};