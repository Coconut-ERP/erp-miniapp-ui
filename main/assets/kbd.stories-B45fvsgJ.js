import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S as t,n,r}from"./iframe-DaeI-I_N.js";import{n as i,r as a,t as o}from"./kbd-DsidLvHi.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),a(),s=t(),c=r.meta({title:`UI/Kbd`,component:o,subcomponents:{KbdGroup:i},parameters:{docs:{description:{component:"Kbd shows a keyboard key or shortcut in text, menus and tooltips. Group a key combination\nwith `KbdGroup`. It is display-only: it does not register the shortcut.\n\nProps: every native `<kbd>` attribute (plus `className`, merged with the default classes); there are no custom props.\n\n@summary displays a keyboard key or shortcut"}}}}),l=c.story({name:`Default`,args:{children:`Esc`}}),u=c.story({name:`Shortcut`,render:()=>(0,s.jsxs)(i,{children:[(0,s.jsx)(o,{children:`⌘`}),(0,s.jsx)(o,{children:`K`})]})}),d=c.story({name:`In Text`,render:()=>(0,s.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Press `,(0,s.jsx)(o,{children:`Enter`}),` to send, `,(0,s.jsx)(o,{children:`Shift`}),` + `,(0,s.jsx)(o,{children:`Enter`}),` for a new line.`]})}),f=[`Default`,`Shortcut`,`InText`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { children: "Esc" },
})`,...l.input.parameters?.docs?.source},description:{story:`A single key, such as in "Press Esc to close".

@summary to show a single key, such as in "Press Esc to close"`,...l.input.parameters?.docs?.description}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Shortcut",
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
})`,...u.input.parameters?.docs?.source},description:{story:`A combination of keys, such as the shortcut that opens a command palette.

@summary to show a key combination, such as the one that opens search`,...u.input.parameters?.docs?.description}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "In Text",
  render: () => (
    <p className="text-sm text-muted-foreground">
      Press <Kbd>Enter</Kbd> to send, <Kbd>Shift</Kbd> + <Kbd>Enter</Kbd> for a
      new line.
    </p>
  ),
})`,...d.input.parameters?.docs?.source},description:{story:`Keys inside a sentence, such as help text below a search field.

@summary for keys inside a sentence, such as help text`,...d.input.parameters?.docs?.description}}}})))()}p();export{l as Default,d as InText,u as Shortcut,f as __namedExportsOrder,c as default};