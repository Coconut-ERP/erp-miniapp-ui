import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{i as n,r}from"./react-BH_1_7GR.js";import{a as i,o as a}from"./blocks-BgenbRM4.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Patterns/Dashboard`}),`
`,(0,c.jsx)(t.h1,{id:`dashboard`,children:`Dashboard`}),`
`,(0,c.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,c.jsxs)(t.p,{children:[`Grid of `,(0,c.jsx)(t.code,{children:`StatisticCard`}),` + `,(0,c.jsx)(t.code,{children:`DashboardCard`}),` panels. Charts: `,(0,c.jsx)(t.code,{children:`BarChart`}),` / `,(0,c.jsx)(t.code,{children:`DonutChart`}),` / `,(0,c.jsx)(t.code,{children:`LineChart`}),` — pass data only.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { BarChart, Button, DashboardCard, StatisticCard } from "@erp/miniapp-ui";
import { InboxIcon } from "lucide-react";

<div className="grid gap-4 md:grid-cols-3">
  <StatisticCard label="Open" value={12} hint="This week" icon={<InboxIcon />} />
  <DashboardCard
    title="Leads"
    description="Generated vs expected"
  >
    <BarChart
      categories={["Jan", "Feb", "Mar"]}
      series={[
        { name: "Expected", data: [40, 55, 48], className: "bg-muted-foreground/30" },
        { name: "Generated", data: [32, 61, 50], className: "bg-primary" },
      ]}
      showLegend
    />
  </DashboardCard>
</div>
`})})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};