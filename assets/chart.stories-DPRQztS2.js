import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-pYbByW2k.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./chart-DcvPgvQ-.js";import{n as u,t as d}from"./PolarAngleAxis-D69kOCHH.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./RadarChart-P-xCc2Z0.js";import{i as v,n as y,r as b,t as x}from"./PieChart-CnrVbiwP.js";import{d as S,i as C,r as w,u as T}from"./CartesianChart-Cdh_42Or.js";import{i as E,n as D,r as O,t as k}from"./LineChart-CwIlDPaA.js";import{i as A,n as j,r as M,t as N}from"./AreaChart-CfAPQUyo.js";import{i as P,n as F,r as I,t as L}from"./BarChart-CwsbLXhq.js";var R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),A(),j(),P(),F(),S(),E(),D(),v(),y(),u(),h(),p(),m(),C(),s(),R=t(),z=r.meta({title:`UI/Chart`,component:l,subcomponents:{ChartTooltip:a,ChartTooltipContent:i,ChartLegend:o,ChartLegendContent:c},args:{children:null},parameters:{docs:{description:{component:"Chart themes [Recharts](https://recharts.org) charts with the design tokens. Describe each series in\na `ChartConfig` (label and `color`, or `theme` with light/dark colors) and wrap any Recharts chart\nin `ChartContainer config={…}`; it exposes each key as `var(--color-<key>)` for fills and strokes.\nAdd `ChartTooltip`/`ChartTooltipContent` and `ChartLegend`/`ChartLegendContent` for themed tooltips\nand legends. Give the container a height or `aspect-*` class. For exact numbers that users read\none by one, use [Table](?path=/docs/ui-table--docs) instead.\n\n@summary Recharts charts themed with tokens via ChartContainer and ChartConfig"}}}}),B=z.story({name:`Default`,args:{config:{desktop:{label:`Desktop`,color:`var(--chart-1)`},mobile:{label:`Mobile`,color:`var(--chart-2)`}}},render:e=>(0,R.jsx)(l,{...e,className:`h-64 w-full max-w-lg`,children:(0,R.jsxs)(L,{accessibilityLayer:!0,data:[{month:`January`,desktop:186,mobile:80},{month:`February`,desktop:305,mobile:200},{month:`March`,desktop:237,mobile:120},{month:`April`,desktop:73,mobile:190},{month:`May`,desktop:209,mobile:130},{month:`June`,desktop:214,mobile:140}],children:[(0,R.jsx)(T,{vertical:!1}),(0,R.jsx)(w,{dataKey:`month`,tickLine:!1,axisLine:!1,tickFormatter:e=>e.slice(0,3)}),(0,R.jsx)(a,{content:(0,R.jsx)(i,{})}),(0,R.jsx)(I,{dataKey:`desktop`,fill:`var(--color-desktop)`,radius:4}),(0,R.jsx)(I,{dataKey:`mobile`,fill:`var(--color-mobile)`,radius:4})]})})}),V=z.story({name:`Line`,args:{config:{users:{label:`Active users`,color:`var(--chart-1)`}}},render:e=>(0,R.jsx)(l,{...e,className:`h-64 w-full max-w-lg`,children:(0,R.jsxs)(k,{accessibilityLayer:!0,data:[{day:`Mon`,users:1240},{day:`Tue`,users:1380},{day:`Wed`,users:1310},{day:`Thu`,users:1520},{day:`Fri`,users:1610},{day:`Sat`,users:990},{day:`Sun`,users:870}],margin:{left:12,right:12},children:[(0,R.jsx)(T,{vertical:!1}),(0,R.jsx)(w,{dataKey:`day`,tickLine:!1,axisLine:!1}),(0,R.jsx)(a,{content:(0,R.jsx)(i,{hideLabel:!0})}),(0,R.jsx)(O,{dataKey:`users`,type:`monotone`,stroke:`var(--color-users)`,strokeWidth:2,dot:!1})]})})}),H=z.story({name:`Area`,args:{config:{organic:{label:`Organic`,color:`var(--chart-1)`},paid:{label:`Paid`,color:`var(--chart-2)`}}},render:e=>(0,R.jsx)(l,{...e,className:`h-64 w-full max-w-lg`,children:(0,R.jsxs)(N,{accessibilityLayer:!0,data:[{month:`Jan`,organic:420,paid:180},{month:`Feb`,organic:460,paid:210},{month:`Mar`,organic:510,paid:260},{month:`Apr`,organic:490,paid:300},{month:`May`,organic:580,paid:280},{month:`Jun`,organic:640,paid:320}],margin:{left:12,right:12},children:[(0,R.jsx)(T,{vertical:!1}),(0,R.jsx)(w,{dataKey:`month`,tickLine:!1,axisLine:!1}),(0,R.jsx)(a,{content:(0,R.jsx)(i,{indicator:`dot`})}),(0,R.jsx)(M,{dataKey:`paid`,type:`natural`,stackId:`a`,fill:`var(--color-paid)`,fillOpacity:.4,stroke:`var(--color-paid)`}),(0,R.jsx)(M,{dataKey:`organic`,type:`natural`,stackId:`a`,fill:`var(--color-organic)`,fillOpacity:.4,stroke:`var(--color-organic)`}),(0,R.jsx)(o,{content:(0,R.jsx)(c,{})})]})})}),U=z.story({name:`Pie`,args:{config:{visitors:{label:`Visitors`},chrome:{label:`Chrome`,color:`var(--chart-1)`},safari:{label:`Safari`,color:`var(--chart-2)`},firefox:{label:`Firefox`,color:`var(--chart-3)`},other:{label:`Other`,color:`var(--chart-4)`}}},render:e=>(0,R.jsx)(l,{...e,className:`aspect-square h-64`,children:(0,R.jsxs)(x,{children:[(0,R.jsx)(a,{content:(0,R.jsx)(i,{nameKey:`browser`,hideLabel:!0})}),(0,R.jsx)(b,{data:[{browser:`chrome`,visitors:275,fill:`var(--color-chrome)`},{browser:`safari`,visitors:200,fill:`var(--color-safari)`},{browser:`firefox`,visitors:187,fill:`var(--color-firefox)`},{browser:`other`,visitors:90,fill:`var(--color-other)`}],dataKey:`visitors`,nameKey:`browser`,innerRadius:60}),(0,R.jsx)(o,{content:(0,R.jsx)(c,{nameKey:`browser`})})]})})}),W=z.story({name:`Radar`,args:{config:{score:{label:`Score`,color:`var(--chart-1)`}}},render:e=>(0,R.jsx)(l,{...e,className:`aspect-square h-64`,children:(0,R.jsxs)(_,{data:[{skill:`Speed`,score:80},{skill:`Quality`,score:92},{skill:`Docs`,score:64},{skill:`Tests`,score:71},{skill:`Support`,score:88}],children:[(0,R.jsx)(a,{content:(0,R.jsx)(i,{})}),(0,R.jsx)(f,{}),(0,R.jsx)(d,{dataKey:`skill`}),(0,R.jsx)(g,{dataKey:`score`,fill:`var(--color-score)`,fillOpacity:.6})]})})}),G=z.story({name:`Tooltip Indicator`,args:{config:{desktop:{label:`Desktop`,color:`var(--chart-1)`},mobile:{label:`Mobile`,color:`var(--chart-2)`}}},render:e=>(0,R.jsx)(l,{...e,className:`h-64 w-full max-w-lg`,children:(0,R.jsxs)(L,{accessibilityLayer:!0,data:[{month:`Jan`,desktop:186,mobile:80},{month:`Feb`,desktop:305,mobile:200},{month:`Mar`,desktop:237,mobile:120}],children:[(0,R.jsx)(w,{dataKey:`month`,tickLine:!1,axisLine:!1}),(0,R.jsx)(a,{defaultIndex:1,content:(0,R.jsx)(i,{indicator:`line`})}),(0,R.jsx)(I,{dataKey:`desktop`,fill:`var(--color-desktop)`,radius:4}),(0,R.jsx)(I,{dataKey:`mobile`,fill:`var(--color-mobile)`,radius:4})]})})}),K=z.story({name:`Theme Colors`,args:{config:{revenue:{label:`Revenue`,theme:{light:`#2563eb`,dark:`#60a5fa`}}}},render:e=>(0,R.jsx)(l,{...e,className:`h-64 w-full max-w-lg`,children:(0,R.jsxs)(L,{accessibilityLayer:!0,data:[{quarter:`Q1`,revenue:12e3},{quarter:`Q2`,revenue:15500},{quarter:`Q3`,revenue:14200},{quarter:`Q4`,revenue:18900}],children:[(0,R.jsx)(w,{dataKey:`quarter`,tickLine:!1,axisLine:!1}),(0,R.jsx)(I,{dataKey:`revenue`,fill:`var(--color-revenue)`,radius:4})]})})}),q=[`Default`,`LineStory`,`AreaStory`,`PieStory`,`RadarStory`,`TooltipIndicator`,`ThemeColors`],B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    config: {
      desktop: { label: "Desktop", color: "var(--chart-1)" },
      mobile: { label: "Mobile", color: "var(--chart-2)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <BarChart
        accessibilityLayer
        data={[
          { month: "January", desktop: 186, mobile: 80 },
          { month: "February", desktop: 305, mobile: 200 },
          { month: "March", desktop: 237, mobile: 120 },
          { month: "April", desktop: 73, mobile: 190 },
          { month: "May", desktop: 209, mobile: 130 },
          { month: "June", desktop: 214, mobile: 140 },
        ]}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})`,...B.input.parameters?.docs?.source},description:{story:`Compare amounts across categories, such as visitors per month on two devices.

@summary to compare amounts across categories; the default is a grouped bar chart`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Line",
  args: {
    config: {
      users: { label: "Active users", color: "var(--chart-1)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <LineChart
        accessibilityLayer
        data={[
          { day: "Mon", users: 1240 },
          { day: "Tue", users: 1380 },
          { day: "Wed", users: 1310 },
          { day: "Thu", users: 1520 },
          { day: "Fri", users: 1610 },
          { day: "Sat", users: 990 },
          { day: "Sun", users: 870 },
        ]}
        margin={{ left: 12, right: 12 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Line
          dataKey="users"
          type="monotone"
          stroke="var(--color-users)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  ),
})`,...V.input.parameters?.docs?.source},description:{story:`Show a trend over time, such as daily active users.

@summary to show a trend over time, such as daily active users`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Area",
  args: {
    config: {
      organic: { label: "Organic", color: "var(--chart-1)" },
      paid: { label: "Paid", color: "var(--chart-2)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <AreaChart
        accessibilityLayer
        data={[
          { month: "Jan", organic: 420, paid: 180 },
          { month: "Feb", organic: 460, paid: 210 },
          { month: "Mar", organic: 510, paid: 260 },
          { month: "Apr", organic: 490, paid: 300 },
          { month: "May", organic: 580, paid: 280 },
          { month: "Jun", organic: 640, paid: 320 },
        ]}
        margin={{ left: 12, right: 12 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
        <Area
          dataKey="paid"
          type="natural"
          stackId="a"
          fill="var(--color-paid)"
          fillOpacity={0.4}
          stroke="var(--color-paid)"
        />
        <Area
          dataKey="organic"
          type="natural"
          stackId="a"
          fill="var(--color-organic)"
          fillOpacity={0.4}
          stroke="var(--color-organic)"
        />
        <ChartLegend content={<ChartLegendContent />} />
      </AreaChart>
    </ChartContainer>
  ),
})`,...H.input.parameters?.docs?.source},description:{story:`Show how parts add up to a total over time, with a legend to name the stacked series.

@summary to show how parts add up to a total over time`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Pie",
  args: {
    config: {
      visitors: { label: "Visitors" },
      chrome: { label: "Chrome", color: "var(--chart-1)" },
      safari: { label: "Safari", color: "var(--chart-2)" },
      firefox: { label: "Firefox", color: "var(--chart-3)" },
      other: { label: "Other", color: "var(--chart-4)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="aspect-square h-64">
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="browser" hideLabel />}
        />
        <Pie
          data={[
            { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
            { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
            { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
            { browser: "other", visitors: 90, fill: "var(--color-other)" },
          ]}
          dataKey="visitors"
          nameKey="browser"
          innerRadius={60}
        />
        <ChartLegend content={<ChartLegendContent nameKey="browser" />} />
      </PieChart>
    </ChartContainer>
  ),
})`,...U.input.parameters?.docs?.source},description:{story:"Show shares of a whole with a few slices. Key each slice's config by the value of `nameKey` and set\n`fill` per row.\n\n@summary to show the shares of a whole with a few slices",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Radar",
  args: {
    config: {
      score: { label: "Score", color: "var(--chart-1)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="aspect-square h-64">
      <RadarChart
        data={[
          { skill: "Speed", score: 80 },
          { skill: "Quality", score: 92 },
          { skill: "Docs", score: 64 },
          { skill: "Tests", score: 71 },
          { skill: "Support", score: 88 },
        ]}
      >
        <ChartTooltip content={<ChartTooltipContent />} />
        <PolarGrid />
        <PolarAngleAxis dataKey="skill" />
        <Radar dataKey="score" fill="var(--color-score)" fillOpacity={0.6} />
      </RadarChart>
    </ChartContainer>
  ),
})`,...W.input.parameters?.docs?.source},description:{story:`Compare several metrics of one subject at a glance, such as skill scores.

@summary to compare several metrics of one subject, such as skill scores`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Tooltip Indicator",
  args: {
    config: {
      desktop: { label: "Desktop", color: "var(--chart-1)" },
      mobile: { label: "Mobile", color: "var(--chart-2)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <BarChart
        accessibilityLayer
        data={[
          { month: "Jan", desktop: 186, mobile: 80 },
          { month: "Feb", desktop: 305, mobile: 200 },
          { month: "Mar", desktop: 237, mobile: 120 },
        ]}
      >
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip
          defaultIndex={1}
          content={<ChartTooltipContent indicator="line" />}
        />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})`,...G.input.parameters?.docs?.source},description:{story:'`indicator="line"` or `"dashed"` on `ChartTooltipContent` changes the series marker; here the\ntooltip is pinned open with `defaultIndex` to show it without hovering.\n\n@summary to change how the tooltip marks each series',...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Theme Colors",
  args: {
    config: {
      revenue: {
        label: "Revenue",
        theme: { light: "#2563eb", dark: "#60a5fa" },
      },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <BarChart
        accessibilityLayer
        data={[
          { quarter: "Q1", revenue: 12000 },
          { quarter: "Q2", revenue: 15500 },
          { quarter: "Q3", revenue: 14200 },
          { quarter: "Q4", revenue: 18900 },
        ]}
      >
        <XAxis dataKey="quarter" tickLine={false} axisLine={false} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})`,...K.input.parameters?.docs?.source},description:{story:"`theme` instead of `color` sets a separate color for light and dark mode when a token does not fit.\n\n@summary when a series needs its own color in light and dark mode",...K.input.parameters?.docs?.description}}}})))()}J();export{H as AreaStory,B as Default,V as LineStory,U as PieStory,W as RadarStory,K as ThemeColors,G as TooltipIndicator,q as __namedExportsOrder,z as default};