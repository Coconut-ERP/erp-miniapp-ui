import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-pYbByW2k.js";import{n as o,o as s,r as c,t as l}from"./chart-DcvPgvQ-.js";import{d as u,i as d,r as f,u as p}from"./CartesianChart-Cdh_42Or.js";import{i as m,n as h,r as g,t as _}from"./LineChart-CwIlDPaA.js";import{n as v,t as y}from"./YAxis-BrDaB3O0.js";import{n as b,t as x}from"./dist-B1ljAZPu.js";import{a as S,i as C,n as w,o as T}from"./shared-gVbxnTB9.js";function E({data:e,config:t,categoryKey:n,curve:r=`natural`,showDots:i=!1,showValueLabels:a=!1,showGrid:s=!0,showXAxis:u=!0,showYAxis:d=!1,showTooltip:m=!0,showLegend:h=!1,tooltipIndicator:v=`dot`,categoryFormatter:b,valueFormatter:w,className:E,children:O,title:k,desc:A}){let j=T(t,n);return(0,D.jsx)(l,{config:t,className:x(`h-64 w-full`,E),children:(0,D.jsxs)(_,{title:k,desc:A,data:e,margin:{left:a?32:12,right:a?32:12,top:a?20:5},children:[s&&(0,D.jsx)(p,{vertical:!1}),(0,D.jsx)(f,{dataKey:n,hide:!u,tickLine:!1,axisLine:!1,tickMargin:8,tickFormatter:b?e=>b(String(e)):void 0}),(0,D.jsx)(y,{hide:!d,tickLine:!1,axisLine:!1,tickMargin:8,tickFormatter:w}),m&&C({config:t,categoryKey:n,tooltipIndicator:v,categoryFormatter:b,valueFormatter:w}),j.map(e=>(0,D.jsx)(g,{dataKey:e,type:r,stroke:`var(--color-${e})`,strokeWidth:2,dot:i||a?{fill:`var(--color-${e})`}:!1,activeDot:{r:6},children:a&&S({valueFormatter:w})},e)),h&&(0,D.jsx)(o,{itemSorter:null,content:(0,D.jsx)(c,{})}),O]})})}var D;function O(){return(O=e((()=>{h(),u(),d(),v(),m(),s(),b(),w(),D=n()})))()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{t(),i(),O(),r(),{expect:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j=[{month:`January`,desktop:186,mobile:80},{month:`February`,desktop:305,mobile:200},{month:`March`,desktop:237,mobile:120},{month:`April`,desktop:73,mobile:190},{month:`May`,desktop:209,mobile:130},{month:`June`,desktop:214,mobile:140}],M={desktop:{label:`Desktop`,color:`var(--chart-1)`},mobile:{label:`Mobile`,color:`var(--chart-2)`}},N=a.meta({title:`Charts/Line Chart`,component:E,args:{data:j,config:{desktop:{label:`Desktop`,color:`var(--chart-1)`}},categoryKey:`month`,categoryFormatter:e=>e.slice(0,3),className:`max-w-lg`},parameters:{docs:{description:{component:"LineChart draws a line chart from plain props: pass `data`, a `ChartConfig` (one key per series,\nwith label and color) and the `categoryKey` of the x-axis field. Series are the `config` keys except\n`categoryKey`, colored `var(--color-<key>)`. Use `curve` for the line shape, `showDots` to mark points,\n`showValueLabels` to print values, and the formatters for ticks, labels and tooltip. For anything the\nprops do not cover, pass Recharts elements as `children`, or compose\n[ChartContainer](?path=/docs/ui-chart--docs) by hand.\n\n@summary Line chart from data + config props; curve, dots, value labels, legend and formatters"}}}}),P=N.story({name:`Default`,args:{title:`Desktop visitors per month`,desc:`Visitors peak in February and dip in April.`},play:async({canvas:e,canvasElement:t})=>{await k(t.querySelectorAll(`.recharts-line-curve`).length).toBe(1);let n=e.getByRole(`application`,{name:`Desktop visitors per month`});await k(n.querySelector(`:scope > desc`)).toHaveTextContent(`Visitors peak in February and dip in April.`)}}),F=N.story({name:`Linear`,args:{curve:`linear`}}),I=N.story({name:`Step`,args:{curve:`step`}}),L=N.story({name:`Multiple`,args:{config:M,showLegend:!0},play:async({canvas:e,canvasElement:t})=>{await k(await e.findByText(`Mobile`)).toBeVisible(),await k(t.querySelectorAll(`.recharts-line-curve`).length).toBe(2)}}),R=N.story({name:`Dots`,args:{curve:`linear`,showDots:!0},play:async({canvasElement:e})=>{await k(e.querySelectorAll(`.recharts-line-dot`).length).toBe(j.length)}}),z=N.story({name:`Value Labels`,args:{showValueLabels:!0,valueFormatter:e=>`${e} visits`},play:async({canvas:e})=>{await k(await e.findByText(`305 visits`,{},{timeout:5e3})).toBeInTheDocument()}}),B=N.story({name:`Numeric Categories`,args:{data:[{hour:0,desktop:186},{hour:6,desktop:305},{hour:12,desktop:237},{hour:18,desktop:273}],categoryKey:`hour`,categoryFormatter:void 0,title:`Desktop visitors per hour`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{e.getByRole(`application`,{name:`Desktop visitors per hour`}).focus(),await n.keyboard(`{ArrowRight}{ArrowLeft}`);let r=t.querySelector(`.recharts-tooltip-wrapper`);await A(()=>k(r.querySelector(`.font-medium`)).toHaveTextContent(/^0$/)),await k(r.querySelector(`.font-medium`)).not.toHaveTextContent(`Desktop`)}}),V=N.story({name:`Unlabeled Series`,args:{config:{desktop:{color:`var(--chart-1)`}},showLegend:!0},play:async({canvasElement:e})=>{await k(e.querySelector(`.recharts-legend-wrapper`)).toHaveTextContent(`desktop`)}}),H=[`Default`,`Linear`,`Step`,`Multiple`,`Dots`,`ValueLabels`,`NumericCategories`,`UnlabeledSeries`],P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    title: "Desktop visitors per month",
    desc: "Visitors peak in February and dip in April.",
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-line-curve").length
    ).toBe(1)
    const svg = canvas.getByRole("application", {
      name: "Desktop visitors per month",
    })
    // Browsers read <desc> as the description (SVG-AAM); dom-accessibility-api does not, so check the element.
    await expect(svg.querySelector(":scope > desc")).toHaveTextContent(
      "Visitors peak in February and dip in April."
    )
  },
})`,...P.input.parameters?.docs?.source},description:{story:`Show how one value changes over time with a smooth line.

@summary one series with a natural curve`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({ name: "Linear", args: { curve: "linear" } })`,...F.input.parameters?.docs?.source},description:{story:`Use straight segments when points are discrete measurements and smoothing would suggest values in between.

@summary straight lines between points`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({ name: "Step", args: { curve: "step" } })`,...I.input.parameters?.docs?.source},description:{story:`Use steps when the value holds until the next point, such as a price or plan tier.

@summary step lines for values that hold until the next change`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  args: { config, showLegend: true },
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Mobile")).toBeVisible()
    await expect(
      canvasElement.querySelectorAll(".recharts-line-curve").length
    ).toBe(2)
  },
})`,...L.input.parameters?.docs?.source},description:{story:`Compare several series over the same categories; the legend names each line.

@summary two series with a legend`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Dots",
  args: { curve: "linear", showDots: true },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-line-dot").length
    ).toBe(data.length)
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Mark each data point when readers compare single months, not only the trend.

@summary a dot on every data point`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Value Labels",
  args: { showValueLabels: true, valueFormatter: (value) => \`\${value} visits\` },
  play: async ({ canvas }) => {
    // Recharts draws line labels only after the 1.5 s line animation.
    await expect(
      await canvas.findByText("305 visits", {}, { timeout: 5000 })
    ).toBeInTheDocument()
  },
})`,...z.input.parameters?.docs?.source},description:{story:`Print each value above its point when exact numbers matter; \`valueFormatter\` formats them.

@summary values printed above each point`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Numeric Categories",
  args: {
    data: [
      { hour: 0, desktop: 186 },
      { hour: 6, desktop: 305 },
      { hour: 12, desktop: 237 },
      { hour: 18, desktop: 273 },
    ],
    categoryKey: "hour",
    categoryFormatter: undefined,
    title: "Desktop visitors per hour",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    // Keyboard instead of hover: Recharts' accessibility layer moves the tooltip with the arrow keys.
    canvas
      .getByRole("application", { name: "Desktop visitors per hour" })
      .focus()
    // the first ArrowRight lands on the second point; ArrowLeft goes back to category 0, which must still get a header
    await userEvent.keyboard("{ArrowRight}{ArrowLeft}")
    const tooltip = canvasElement.querySelector<HTMLElement>(
      ".recharts-tooltip-wrapper"
    )!
    await waitFor(() =>
      expect(tooltip.querySelector(".font-medium")).toHaveTextContent(/^0$/)
    )
    await expect(tooltip.querySelector(".font-medium")).not.toHaveTextContent(
      "Desktop"
    )
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Numbers work as categories too, such as hours, including 0; the tooltip header shows the number itself.

@summary numeric categories (hours from 0) on the x-axis`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Unlabeled Series",
  args: { config: { desktop: { color: "var(--chart-1)" } }, showLegend: true },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector(".recharts-legend-wrapper")
    ).toHaveTextContent("desktop")
  },
})`,...V.input.parameters?.docs?.source},description:{story:"A `config` entry without `label` still gets a legend entry, named by its key.\n\n@summary legend falls back to the series key without a label",...V.input.parameters?.docs?.description}}}})))()}U();export{P as Default,R as Dots,F as Linear,L as Multiple,B as NumericCategories,I as Step,V as UnlabeledSeries,z as ValueLabels,H as __namedExportsOrder,N as default};