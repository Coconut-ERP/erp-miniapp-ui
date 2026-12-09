import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-kAvd67qV.js";import{i,n as a,r as o,t as s}from"./progress-BaGayftp.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),c=t(),l=r.meta({title:`UI/Progress`,component:s,subcomponents:{ProgressLabel:a,ProgressValue:o},parameters:{docs:{description:{component:`Progress shows how far a task with a known end has come (upload, setup steps, quota).
Put \`ProgressLabel\` and \`ProgressValue\` inside as children; the track is built in.
For unknown duration use [Spinner](?path=/docs/ui-spinner--docs).

@summary a bar for the progress of a task with a known end`}}}}),u=l.story({name:`Default`,render:()=>(0,c.jsxs)(s,{value:60,className:`w-72`,children:[(0,c.jsx)(a,{children:`Uploading report.pdf`}),(0,c.jsx)(o,{})]})}),d=l.story({name:`Bar Only`,args:{value:33,"aria-label":`Profile completion`,className:`w-72`}}),f=l.story({name:`Indeterminate`,render:()=>(0,c.jsx)(s,{value:null,className:`w-72`,children:(0,c.jsx)(a,{children:`Preparing export`})})}),p=l.story({name:`Complete`,render:()=>(0,c.jsxs)(s,{value:100,className:`w-72`,children:[(0,c.jsx)(a,{children:`Upload complete`}),(0,c.jsx)(o,{})]})}),m=[`Default`,`BarOnly`,`Indeterminate`,`Complete`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: () => (
    <Progress value={60} className="w-72">
      <ProgressLabel>Uploading report.pdf</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})`,...u.input.parameters?.docs?.source},description:{story:`A bar with a visible label and percentage, such as a file upload.

@summary to show how far a task has come, such as a file upload`,...u.input.parameters?.docs?.description}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Bar Only",
  args: { value: 33, "aria-label": "Profile completion", className: "w-72" },
})`,...d.input.parameters?.docs?.source},description:{story:`A compact bar where the context already says what it measures. Give it an \`aria-label\`.

@summary when the context already says what the bar measures`,...d.input.parameters?.docs?.description}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Indeterminate",
  render: () => (
    <Progress value={null} className="w-72">
      <ProgressLabel>Preparing export</ProgressLabel>
    </Progress>
  ),
})`,...f.input.parameters?.docs?.source},description:{story:`When the end is known but the current amount is not yet, pass \`value={null}\`.

@summary while the amount done is not known yet`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Complete",
  render: () => (
    <Progress value={100} className="w-72">
      <ProgressLabel>Upload complete</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})`,...p.input.parameters?.docs?.source},description:{story:`A finished task. Keep the bar briefly so the user sees it completed.

@summary to confirm briefly that a task has finished`,...p.input.parameters?.docs?.description}}}})))()}h();export{d as BarOnly,p as Complete,u as Default,f as Indeterminate,m as __namedExportsOrder,l as default};