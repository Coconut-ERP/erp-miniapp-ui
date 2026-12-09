import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-DaeI-I_N.js";import{r as i,t as a}from"./button-BCLSeW1Q.js";import{n as o,t as s}from"./spinner-BjTuF09-.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=t(),l=r.meta({title:`UI/Spinner`,component:s,parameters:{docs:{description:{component:'Spinner shows that something is in progress for an unknown, short time. It has\n`role="status"` and `aria-label="Loading"`; override the label to say what is loading.\nFor loading content use [Skeleton](?path=/docs/ui-skeleton--docs); for measurable progress use\n[Progress](?path=/docs/ui-progress--docs).\n\nProps: every native `<svg>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary an indicator for short work of unknown duration'}}}}),u=l.story({name:`Default`}),d=l.story({name:`In Button`,render:()=>(0,c.jsxs)(a,{disabled:!0,children:[(0,c.jsx)(s,{"data-icon":`inline-start`}),`Saving`]})}),f=l.story({name:`Sizes`,render:()=>(0,c.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,c.jsx)(s,{className:`size-3`}),(0,c.jsx)(s,{}),(0,c.jsx)(s,{className:`size-6`}),(0,c.jsx)(s,{className:`size-8`})]})}),p=l.story({name:`Custom Label`,args:{"aria-label":`Loading messages`}}),m=[`Default`,`InButton`,`Sizes`,`CustomLabel`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({ name: "Default" })`,...u.input.parameters?.docs?.source},description:{story:`A standalone indicator while a small region loads.

@summary while a small region loads`,...u.input.parameters?.docs?.description}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Button",
  render: () => (
    <Button disabled>
      <Spinner data-icon="inline-start" />
      Saving
    </Button>
  ),
})`,...d.input.parameters?.docs?.source},description:{story:`Inside a disabled button while its request runs, so it cannot be sent twice.

@summary while a button's request runs`,...d.input.parameters?.docs?.description}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
})`,...f.input.parameters?.docs?.source},description:{story:`Size with \`size-*\` classes to match the text or area around it.

@summary to match the text or area around the spinner`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom Label",
  args: { "aria-label": "Loading messages" },
})`,...p.input.parameters?.docs?.source},description:{story:`Give the spinner a specific label when the page shows more than one, so each is distinct.

@summary when a page shows several spinners that must be told apart`,...p.input.parameters?.docs?.description}}}})))()}h();export{p as CustomLabel,u as Default,d as InButton,f as Sizes,m as __namedExportsOrder,l as default};