import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-jjVPm5WF.js";import{an as i,t as a,xt as o}from"./lucide-react-DNzH74PT.js";import{r as s,t as c}from"./button-Cx_8OPrE.js";import{a as l,i as u,n as d,r as f,t as p}from"./alert-trg2XTi-.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),a(),l(),s(),m=t(),h=r.meta({title:`UI/Alert`,component:p,subcomponents:{AlertTitle:u,AlertDescription:f,AlertAction:d},parameters:{docs:{description:{component:`Alert is an inline, persistent message in the page flow, such as a notice above a form or a failed
payment. It has \`role="alert"\`, so screen readers announce it. For a brief message after an action
use [Toast](?path=/docs/ui-toast--docs); for a blocking confirmation use
[Alert Dialog](?path=/docs/ui-alert-dialog--docs).

@summary an inline message that stays in the page until resolved`}}}}),g=h.story({name:`Default`,render:e=>(0,m.jsxs)(p,{...e,className:`w-96`,children:[(0,m.jsx)(o,{}),(0,m.jsx)(u,{children:`Scheduled maintenance`}),(0,m.jsx)(f,{children:`The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC.`})]})}),_=h.story({name:`Destructive`,render:e=>(0,m.jsxs)(p,{...e,variant:`destructive`,className:`w-96`,children:[(0,m.jsx)(i,{}),(0,m.jsx)(u,{children:`Payment failed`}),(0,m.jsx)(f,{children:`Your card was declined. Update your billing details to keep your plan.`})]})}),v=h.story({name:`With Action`,render:e=>(0,m.jsxs)(p,{...e,className:`w-96`,children:[(0,m.jsx)(o,{}),(0,m.jsx)(u,{children:`New version available`}),(0,m.jsx)(f,{children:`Reload to get the latest features.`}),(0,m.jsx)(d,{children:(0,m.jsx)(c,{size:`xs`,variant:`outline`,children:`Reload`})})]})}),y=h.story({name:`Title Only`,render:e=>(0,m.jsxs)(p,{...e,className:`w-96`,children:[(0,m.jsx)(o,{}),(0,m.jsx)(u,{children:`Your changes were saved as a draft.`})]})}),b=[`Default`,`Destructive`,`WithAction`,`TitleOnly`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC.
      </AlertDescription>
    </Alert>
  ),
})`,...g.input.parameters?.docs?.source},description:{story:`Neutral information the user should notice, such as a pending change. An icon sets the tone.

@summary for neutral information users should notice, such as a pending change`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Destructive",
  render: (args) => (
    <Alert {...args} variant="destructive" className="w-96">
      <AlertCircleIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your card was declined. Update your billing details to keep your plan.
      </AlertDescription>
    </Alert>
  ),
})`,..._.input.parameters?.docs?.source},description:{story:`Errors the user must fix, such as a declined card. Say what went wrong and what to do next.

@summary when users must fix an error, such as a declined card`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Action",
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>New version available</AlertTitle>
      <AlertDescription>Reload to get the latest features.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Reload
        </Button>
      </AlertAction>
    </Alert>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:`\`AlertAction\` places a button in the top-right corner for the one thing that resolves the alert.

@summary when one action resolves the alert, such as retry or upgrade`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Title Only",
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>Your changes were saved as a draft.</AlertTitle>
    </Alert>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:`A one-line notice where a title alone says enough.

@summary when a one-line notice says enough`,...y.input.parameters?.docs?.description}}}})))()}x();export{g as Default,_ as Destructive,y as TitleOnly,v as WithAction,b as __namedExportsOrder,h as default};