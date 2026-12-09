import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r,z as i}from"./iframe-jjVPm5WF.js";import{n as a,t as o}from"./dist-B1ljAZPu.js";import{i as s,o as c}from"./useRenderElement-cHQBbIB0.js";import{t as l,xt as u}from"./lucide-react-DNzH74PT.js";import{n as d,t as f}from"./dist-CtTcp5TH.js";import{n as p,t as m}from"./useRender-DMrAl30J.js";function h({className:e,variant:t=`default`,render:n,...r}){return p({defaultTagName:`div`,props:c({className:o(y({variant:t,className:e}))},r),render:n,state:{slot:`marker`,variant:t}})}function g({className:e,...t}){return(0,v.jsx)(`span`,{"data-slot":`marker-icon`,"aria-hidden":`true`,className:o(`size-4 shrink-0 [&_svg:not([class*='size-'])]:size-4`,e),...t})}function _({className:e,...t}){return(0,v.jsx)(`span`,{"data-slot":`marker-content`,className:o(`min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground`,e),...t})}var v,y;function b(){return(b=e((()=>{i(),s(),m(),d(),a(),v=t(),y=f(`group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground`,{variants:{variant:{default:``,separator:`before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-border`,border:`border-b border-border pb-2`}}})})))()}var x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),l(),b(),x=t(),S=r.meta({title:`UI/Marker`,component:h,subcomponents:{MarkerIcon:g,MarkerContent:_},parameters:{docs:{description:{component:`Marker is a muted inline note or divider label inside a feed or list: a date between chat
messages, "Edited", "Earlier", or "or" between sign-in options. Put the text in \`MarkerContent\`
and an optional icon in \`MarkerIcon\` (hidden from screen readers). For a plain line use
[Separator](?path=/docs/ui-separator--docs); for a message that needs attention use [Alert](?path=/docs/ui-alert--docs).

@summary a muted note or labelled divider inside a feed or list`}}}}),C=S.story({name:`Default`,render:e=>(0,x.jsxs)(h,{...e,className:`w-80`,children:[(0,x.jsx)(g,{children:(0,x.jsx)(u,{})}),(0,x.jsx)(_,{children:`Ada changed the status to In review`})]})}),w=S.story({name:`Separator`,render:e=>(0,x.jsx)(h,{...e,variant:`separator`,className:`w-80`,children:(0,x.jsx)(_,{children:`Today`})})}),T=S.story({name:`Border`,render:e=>(0,x.jsx)(h,{...e,variant:`border`,className:`w-80`,children:(0,x.jsx)(_,{children:`Earlier this week`})})}),E=S.story({name:`With Link`,render:e=>(0,x.jsx)(h,{...e,className:`w-80`,children:(0,x.jsxs)(_,{children:[`This conversation was summarised.`,` `,(0,x.jsx)(`a`,{href:`#history`,children:`View full history`})]})})}),D=[`Default`,`SeparatorVariant`,`Border`,`WithLink`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerIcon>
        <InfoIcon />
      </MarkerIcon>
      <MarkerContent>Ada changed the status to In review</MarkerContent>
    </Marker>
  ),
})`,...C.input.parameters?.docs?.source},description:{story:`A short system note in a feed, such as a status change.

@summary for a short system note in a feed, such as a status change`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Separator",
  render: (args) => (
    <Marker {...args} variant="separator" className="w-80">
      <MarkerContent>Today</MarkerContent>
    </Marker>
  ),
})`,...w.input.parameters?.docs?.source},description:{story:`A labelled divider centred between lines, such as a date between chat messages.

@summary to separate a feed by date or between alternatives ("or")`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Border",
  render: (args) => (
    <Marker {...args} variant="border" className="w-80">
      <MarkerContent>Earlier this week</MarkerContent>
    </Marker>
  ),
})`,...T.input.parameters?.docs?.source},description:{story:`A section heading in a list, underlined to set it off from the items below.

@summary to head a section in a list, such as "Earlier"`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Link",
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerContent>
        This conversation was summarised.{" "}
        <a href="#history">View full history</a>
      </MarkerContent>
    </Marker>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`A note with a link to more detail. Links inside are underlined automatically.

@summary when a note should lead to more detail`,...E.input.parameters?.docs?.description}}}})))()}O();export{T as Border,C as Default,w as SeparatorVariant,E as WithLink,D as __namedExportsOrder,S as default};