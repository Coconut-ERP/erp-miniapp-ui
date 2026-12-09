import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-DaeI-I_N.js";import{n as i,t as a}from"./skeleton-D7vbUIyx.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i(),o=t(),s=r.meta({title:`UI/Skeleton`,component:a,parameters:{docs:{description:{component:`Skeleton is a pulsing placeholder in the shape of content that is still loading, so the
layout does not jump when it arrives. Size it with classes. For a short action in progress
use [Spinner](?path=/docs/ui-spinner--docs); for known progress use
[Progress](?path=/docs/ui-progress--docs).

Props: every native \`<div>\` attribute (plus \`className\`, merged with the default classes); there are no custom props.

@summary a placeholder in the shape of content that is loading`}}}}),c=s.story({name:`Default`,args:{className:`h-4 w-48`}}),l=s.story({name:`Profile`,render:()=>(0,o.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,o.jsx)(a,{className:`size-10 rounded-full`}),(0,o.jsxs)(`div`,{className:`grid gap-2`,children:[(0,o.jsx)(a,{className:`h-4 w-40`}),(0,o.jsx)(a,{className:`h-4 w-28`})]})]})}),u=s.story({name:`Card`,render:()=>(0,o.jsxs)(`div`,{className:`grid w-64 gap-3`,children:[(0,o.jsx)(a,{className:`aspect-video w-full rounded-lg`}),(0,o.jsx)(a,{className:`h-4 w-3/4`}),(0,o.jsx)(a,{className:`h-4 w-1/2`})]})}),d=[`Default`,`Profile`,`Card`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { className: "h-4 w-48" },
})`,...c.input.parameters?.docs?.source},description:{story:`A single line of text that is loading.

@summary while a line of text loads`,...c.input.parameters?.docs?.description}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Profile",
  render: () => (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-28" />
      </div>
    </div>
  ),
})`,...l.input.parameters?.docs?.source},description:{story:`A list row with avatar and two lines, as a user or comment list loads.

@summary while a list of users or comments loads`,...l.input.parameters?.docs?.description}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Card",
  render: () => (
    <div className="grid w-64 gap-3">
      <Skeleton className="aspect-video w-full rounded-lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  ),
})`,...u.input.parameters?.docs?.source},description:{story:`A media card with image and text, as a grid of cards loads.

@summary while a grid of media cards loads`,...u.input.parameters?.docs?.description}}}})))()}f();export{u as Card,c as Default,l as Profile,d as __namedExportsOrder,s as default};