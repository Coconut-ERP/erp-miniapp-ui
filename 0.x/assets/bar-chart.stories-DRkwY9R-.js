import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./jsx-runtime-DeHZSEgm.js";import{n,t as r}from"./bar-chart-CISS6not.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`Charts/BarChart`,component:r,tags:[`autodocs`]},o={args:{categories:[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`],series:[{name:`Sales`,data:[12,19,8,15,22]}]},render:e=>(0,i.jsx)(`div`,{className:`w-80`,children:(0,i.jsx)(r,{...e})})},s={args:{categories:[`Q1`,`Q2`,`Q3`,`Q4`],series:[{name:`2024`,data:[10,14,9,18],className:`bg-primary`},{name:`2025`,data:[12,16,11,20],className:`bg-orange-500`}],showLegend:!0},render:e=>(0,i.jsx)(`div`,{className:`w-80`,children:(0,i.jsx)(r,{...e})})},c=[`Default`,`MultiSeriesWithLegend`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    series: [{
      name: "Sales",
      data: [12, 19, 8, 15, 22]
    }]
  },
  render: args => <div className="w-80">
      <BarChart {...args} />
    </div>
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    categories: ["Q1", "Q2", "Q3", "Q4"],
    series: [{
      name: "2024",
      data: [10, 14, 9, 18],
      className: "bg-primary"
    }, {
      name: "2025",
      data: [12, 16, 11, 20],
      className: "bg-orange-500"
    }],
    showLegend: true
  },
  render: args => <div className="w-80">
      <BarChart {...args} />
    </div>
}`,...s.parameters?.docs?.source}}}})))()}l();export{o as Default,s as MultiSeriesWithLegend,c as __namedExportsOrder,a as default};