import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-DaeI-I_N.js";import{pn as i,t as a}from"./lucide-react-B_Evnmej.js";import{n as o,t as s}from"./badge-BbV5VMnP.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),a(),o(),c=t(),l=r.meta({title:`UI/Badge`,component:s,parameters:{docs:{description:{component:`Badge is a small non-interactive label for a status, count or category ("Beta", "3 new", "Paid").
It is not a control: for actions use [Button](?path=/docs/ui-button--docs); for removable filters
use [Toggle](?path=/docs/ui-toggle--docs) or a [Button](?path=/docs/ui-button--docs). Pass \`render={<a href="…" />}\` only when the badge itself is a link.

@summary a small label for a status, count or category`}}}}),u=l.story({name:`Default`,args:{children:`New`}}),d=l.story({name:`Secondary`,args:{variant:`secondary`,children:`Draft`}}),f=l.story({name:`With Icon`,render:e=>(0,c.jsxs)(s,{...e,variant:`secondary`,children:[(0,c.jsx)(i,{"data-icon":`inline-start`}),`Verified`]})}),p=l.story({name:`Destructive`,args:{variant:`destructive`,children:`Failed`}}),m=l.story({name:`Outline`,args:{variant:`outline`,children:`v2.4.0`}}),h=l.story({name:`Ghost`,args:{variant:`ghost`,children:`Archived`}}),g=l.story({name:`As Link`,render:e=>(0,c.jsx)(s,{...e,variant:`link`,render:(0,c.jsx)(`a`,{href:`#changelog`}),children:`Changelog`})}),_=l.story({name:`Count`,render:e=>(0,c.jsx)(s,{...e,className:`tabular-nums`,children:`12`})}),v=[`Default`,`Secondary`,`WithIcon`,`Destructive`,`Outline`,`Ghost`,`AsLink`,`Count`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { children: "New" },
})`,...u.input.parameters?.docs?.source},description:{story:`The most prominent status, such as a "New" or "Beta" tag.

@summary for the most prominent status, such as "New" or "Beta"`,...u.input.parameters?.docs?.description}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Secondary",
  args: { variant: "secondary", children: "Draft" },
})`,...d.input.parameters?.docs?.source},description:{story:`A neutral category or metadata label that should not draw attention.

@summary for a neutral category or metadata label that should not draw attention`,...d.input.parameters?.docs?.description}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Icon",
  render: (args) => (
    <Badge {...args} variant="secondary">
      <BadgeCheckIcon data-icon="inline-start" />
      Verified
    </Badge>
  ),
})`,...f.input.parameters?.docs?.source},description:{story:`An icon reinforces the meaning of a status. Mark it with \`data-icon\` so the padding adjusts.

@summary when an icon makes a status quicker to recognise`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  args: { variant: "destructive", children: "Failed" },
})`,...p.input.parameters?.docs?.source},description:{story:`Errors or failed states, such as a failed payment or deployment.

@summary for failed or error states, such as a failed payment`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  args: { variant: "outline", children: "v2.4.0" },
})`,...m.input.parameters?.docs?.source},description:{story:`A low-emphasis label in dense lists and tables.

@summary for low-emphasis labels in dense lists and tables`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Ghost",
  args: { variant: "ghost", children: "Archived" },
})`,...h.input.parameters?.docs?.source},description:{story:`A label without fill or border, for tags inside already busy surfaces.

@summary for tags on surfaces that are already busy`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "As Link",
  render: (args) => (
    <Badge {...args} variant="link" render={<a href="#changelog" />}>
      Changelog
    </Badge>
  ),
})`,...g.input.parameters?.docs?.source},description:{story:`When the whole badge navigates, render it as a link so it is focusable and announced as one.

@summary when the whole badge navigates, such as a tag that opens its filter`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Count",
  render: (args) => (
    <Badge {...args} className="tabular-nums">
      12
    </Badge>
  ),
})`,..._.input.parameters?.docs?.source},description:{story:`Counts on a tab or menu item. Use tabular numbers so the width stays stable.

@summary for counts on a tab or menu item, such as unread messages`,..._.input.parameters?.docs?.description}}}})))()}y();export{g as AsLink,_ as Count,u as Default,p as Destructive,h as Ghost,m as Outline,d as Secondary,f as WithIcon,v as __namedExportsOrder,l as default};