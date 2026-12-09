import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-jjVPm5WF.js";import{t as i,yn as a}from"./lucide-react-DNzH74PT.js";import{a as o,i as s,n as c,o as l,r as u,s as d,t as f}from"./avatar-B0FJ4kUZ.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),d(),p=t(),m=r.meta({title:`UI/Avatar`,component:f,subcomponents:{AvatarImage:l,AvatarFallback:u,AvatarBadge:c,AvatarGroup:s,AvatarGroupCount:o},parameters:{docs:{description:{component:"Avatar shows a user or team as an image, with initials as `AvatarFallback` while the image\nloads or when it fails. Always give `AvatarImage` an `alt`. Stack several with `AvatarGroup`\nand `AvatarGroupCount`; show presence with `AvatarBadge`.\n\n@summary a user or team picture with an initials fallback"}}}}),h=m.story({name:`Default`,render:e=>(0,p.jsxs)(f,{...e,children:[(0,p.jsx)(l,{src:`/favicon.svg`,alt:`Ada Lovelace`}),(0,p.jsx)(u,{children:`AL`})]})}),g=m.story({name:`Fallback`,render:e=>(0,p.jsx)(f,{...e,children:(0,p.jsx)(u,{children:`GH`})})}),_=m.story({name:`Group`,render:()=>(0,p.jsxs)(s,{children:[(0,p.jsx)(f,{children:(0,p.jsx)(u,{children:`AL`})}),(0,p.jsx)(f,{children:(0,p.jsx)(u,{children:`GH`})}),(0,p.jsx)(f,{children:(0,p.jsx)(u,{children:`AT`})}),(0,p.jsx)(o,{children:`+4`})]})}),v=m.story({name:`Sizes`,render:()=>(0,p.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,p.jsx)(f,{size:`sm`,children:(0,p.jsx)(u,{children:`AL`})}),(0,p.jsx)(f,{size:`default`,children:(0,p.jsx)(u,{children:`AL`})}),(0,p.jsx)(f,{size:`lg`,children:(0,p.jsx)(u,{children:`AL`})})]})}),y=m.story({name:`With Badge`,render:()=>(0,p.jsxs)(f,{size:`lg`,children:[(0,p.jsx)(u,{children:`AL`}),(0,p.jsx)(c,{children:(0,p.jsx)(a,{})})]})}),b=[`Default`,`Fallback`,`Group`,`Sizes`,`WithBadge`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src="/favicon.svg" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
})`,...h.input.parameters?.docs?.source},description:{story:`A user's picture, with initials shown until it loads.

@summary to show who a user is, with initials while the picture loads`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Fallback",
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
  ),
})`,...g.input.parameters?.docs?.source},description:{story:`Users without a picture, or a picture that failed to load, show their initials.

@summary for users without a picture or when the picture fails to load`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Group",
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AT</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
})`,..._.input.parameters?.docs?.source},description:{story:`The members of a project or thread, with a count for the rest.

@summary to show the members of a project or thread in little space`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
    </div>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:"`sm` for dense lists and comments, `lg` for profile headers.\n\n@summary to fit the context: sm in lists and comments, lg in profile headers",...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Badge",
  render: () => (
    <Avatar size="lg">
      <AvatarFallback>AL</AvatarFallback>
      <AvatarBadge>
        <CheckIcon />
      </AvatarBadge>
    </Avatar>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`Presence or verification on the avatar corner. The badge is visual only, so state it in text too.

@summary to show presence or verification on a user's picture`,...y.input.parameters?.docs?.description}}}})))()}x();export{h as Default,g as Fallback,_ as Group,v as Sizes,y as WithBadge,b as __namedExportsOrder,m as default};