import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-kAvd67qV.js";import{n as o,o as s,r as c,t as l}from"./chart-CNh_kOIy.js";import{i as u,n as d,r as f,t as p}from"./PieChart-CK7ogNgj.js";import{n as m,t as h}from"./dist-B1ljAZPu.js";import{a as g,i as _,n as v,r as y}from"./shared-BJg78bMW.js";function b({data:e,config:t,categoryKey:n,valueKey:r,donut:i=!1,centerValue:a,centerLabel:s,showValueLabels:u=!1,showTooltip:d=!0,showLegend:m=!1,tooltipIndicator:v=`dot`,valueFormatter:b,className:S,children:C,title:w,desc:T}){let E=e.map(e=>({fill:`var(--color-${String(e[n])})`,...e})),D=i&&(a!=null||s!=null);return(0,x.jsx)(l,{config:t,className:h(`mx-auto aspect-square h-64`,S),children:(0,x.jsxs)(p,{title:w,desc:T,children:[d&&_({config:t,categoryKey:n,tooltipIndicator:v,valueFormatter:b,nameKey:n,hideLabel:!0}),(0,x.jsxs)(f,{data:E,dataKey:r,nameKey:n,innerRadius:i?`55%`:0,strokeWidth:i?5:1,children:[u&&g({position:`outside`,valueFormatter:b}),D&&y({value:a,label:s,valueFormatter:b})]}),m&&(0,x.jsx)(o,{itemSorter:null,content:(0,x.jsx)(c,{nameKey:n})}),C]})})}var x;function S(){return(S=e((()=>{d(),u(),s(),m(),v(),x=n()})))()}var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),i(),S(),r(),{expect:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T=[{browser:`chrome`,visitors:275},{browser:`safari`,visitors:200},{browser:`firefox`,visitors:187},{browser:`edge`,visitors:173},{browser:`other`,visitors:90}],E=a.meta({title:`Charts/Pie Chart`,component:b,args:{data:T,config:{chrome:{label:`Chrome`,color:`var(--chart-1)`},safari:{label:`Safari`,color:`var(--chart-2)`},firefox:{label:`Firefox`,color:`var(--chart-3)`},edge:{label:`Edge`,color:`var(--chart-4)`},other:{label:`Other`,color:`var(--chart-5)`}},categoryKey:`browser`,valueKey:`visitors`},parameters:{docs:{description:{component:"PieChart draws a pie or donut from plain props: pass `data`, the `categoryKey` that names each slice, the\n`valueKey` with its size, and a `ChartConfig` keyed by category value (slice `chrome` is colored\n`var(--color-chrome)`; a `fill` field in the row wins). Use `donut` with `centerValue`/`centerLabel` for a total\nin the hole, `showValueLabels` to print values, and `valueFormatter` for labels and tooltip. For anything the\nprops do not cover, pass Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.\n\n@summary Pie or donut chart from data + config props; center value, value labels, legend and formatter"}}}}),D=E.story({name:`Default`,play:async({canvasElement:e})=>{await w(()=>C(e.querySelectorAll(`.recharts-pie-sector`).length).toBe(T.length))}}),O=E.story({name:`Donut`,args:{donut:!0}}),k=E.story({name:`Donut With Center Value`,args:{donut:!0,centerValue:925,centerLabel:`Visitors`},play:async({canvas:e})=>{await C(await e.findByText(`925`)).toBeInTheDocument(),await C(e.getByText(`Visitors`)).toBeInTheDocument()}}),A=E.story({name:`Value Labels`,args:{showValueLabels:!0,valueFormatter:e=>`${e}`},play:async({canvas:e})=>{await C(await e.findByText(`275`,{},{timeout:5e3})).toBeInTheDocument()}}),j=E.story({name:`Legend`,args:{showLegend:!0},play:async({canvas:e})=>{await C(await e.findByText(`Chrome`)).toBeVisible(),await C(e.getByText(`Other`)).toBeVisible()}}),M=[`Default`,`Donut`,`DonutWithCenterValue`,`ValueLabels`,`Legend`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll(".recharts-pie-sector").length
      ).toBe(data.length)
    )
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Show how a whole splits into a few parts.

@summary one slice per row`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({ name: "Donut", args: { donut: true } })`,...O.input.parameters?.docs?.source},description:{story:`A ring instead of a full pie; easier to compare slice lengths and leaves room in the middle.

@summary pie with a hole in the middle`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Donut With Center Value",
  args: { donut: true, centerValue: 925, centerLabel: "Visitors" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("925")).toBeInTheDocument()
    await expect(canvas.getByText("Visitors")).toBeInTheDocument()
  },
})`,...k.input.parameters?.docs?.source},description:{story:`Put the total (or any key figure) in the donut hole with a caption under it.

@summary donut with a total and caption in the middle`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Value Labels",
  args: { showValueLabels: true, valueFormatter: (value) => \`\${value}\` },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("275", {}, { timeout: 5000 })
    ).toBeInTheDocument()
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Print each slice's value next to it when exact numbers matter; \`valueFormatter\` formats them.

@summary values printed outside each slice`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Legend",
  args: { showLegend: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Chrome")).toBeVisible()
    await expect(canvas.getByText("Other")).toBeVisible()
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Name the slices in a legend below the chart.

@summary pie with a legend of the categories`,...j.input.parameters?.docs?.description}}}})))()}N();export{D as Default,O as Donut,k as DonutWithCenterValue,j as Legend,A as ValueLabels,M as __namedExportsOrder,E as default};