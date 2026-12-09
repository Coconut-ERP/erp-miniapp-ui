import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{dn as o,rt as s,st as c,t as l}from"./lucide-react-B_Evnmej.js";import{n as u,t as d}from"./toggle-BeK54iZ0.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),i(),l(),u(),f=n(),r(),{expect:p,fn:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`UI/Toggle`,component:d,parameters:{docs:{description:{component:`Toggle is a button that stays pressed or unpressed (\`aria-pressed\`), such as Bold in a text
toolbar or Bookmark on a card. For a set of related toggles use
[Toggle Group](?path=/docs/ui-toggle-group--docs); for a setting in a form use
[Switch](?path=/docs/ui-switch--docs); for a one-off action use
[Button](?path=/docs/ui-button--docs). Icon-only toggles need an \`aria-label\`.

@summary a button that stays pressed or unpressed`}}}}),g=h.story({name:`Default`,args:{onPressedChange:m()},render:e=>(0,f.jsx)(d,{"aria-label":`Bold`,...e,children:(0,f.jsx)(s,{})}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Bold`});await p(r).toHaveAttribute(`aria-pressed`,`false`),await t.click(r),await p(r).toHaveAttribute(`aria-pressed`,`true`),await p(n.onPressedChange).toHaveBeenCalledOnce()}}),_=h.story({name:`With Text`,render:()=>(0,f.jsxs)(d,{defaultPressed:!0,children:[(0,f.jsx)(o,{"data-icon":`inline-start`}),`Bookmark`]}),play:async({canvas:e})=>{await p(e.getByRole(`button`,{name:`Bookmark`})).toHaveAttribute(`aria-pressed`,`true`)}}),v=h.story({name:`Outline`,render:()=>(0,f.jsx)(d,{variant:`outline`,"aria-label":`Italic`,children:(0,f.jsx)(c,{})})}),y=h.story({name:`Sizes`,render:()=>(0,f.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,f.jsx)(d,{size:`sm`,variant:`outline`,"aria-label":`Bold, small`,children:(0,f.jsx)(s,{})}),(0,f.jsx)(d,{size:`default`,variant:`outline`,"aria-label":`Bold, default`,children:(0,f.jsx)(s,{})}),(0,f.jsx)(d,{size:`lg`,variant:`outline`,"aria-label":`Bold, large`,children:(0,f.jsx)(s,{})})]})}),b=h.story({name:`Disabled`,render:()=>(0,f.jsx)(d,{"aria-label":`Italic`,disabled:!0,children:(0,f.jsx)(c,{})}),play:async({canvas:e})=>{await p(e.getByRole(`button`,{name:`Italic`})).toBeDisabled()}}),x=[`Default`,`WithText`,`Outline`,`Sizes`,`Disabled`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onPressedChange: fn() },
  render: (args) => (
    <Toggle aria-label="Bold" {...args}>
      <BoldIcon />
    </Toggle>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" })
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await expect(args.onPressedChange).toHaveBeenCalledOnce()
  },
})`,...g.input.parameters?.docs?.source},description:{story:`An icon-only formatting toggle in a toolbar. The \`aria-label\` names it for screen readers.

@summary for an on/off formatting option in a toolbar`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Text",
  render: () => (
    <Toggle defaultPressed>
      <BookmarkIcon data-icon="inline-start" />
      Bookmark
    </Toggle>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Bookmark" })
    ).toHaveAttribute("aria-pressed", "true")
  },
})`,..._.input.parameters?.docs?.source},description:{story:`An icon with text when the meaning is not clear from the icon alone.

@summary when the icon alone does not make the meaning clear`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  render: () => (
    <Toggle variant="outline" aria-label="Italic">
      <ItalicIcon />
    </Toggle>
  ),
})`,...v.input.parameters?.docs?.source},description:{story:`\`variant="outline"\` gives the toggle a border so it reads as a control outside a toolbar.

@summary for a toggle outside a toolbar`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" variant="outline" aria-label="Bold, small">
        <BoldIcon />
      </Toggle>
      <Toggle size="default" variant="outline" aria-label="Bold, default">
        <BoldIcon />
      </Toggle>
      <Toggle size="lg" variant="outline" aria-label="Bold, large">
        <BoldIcon />
      </Toggle>
    </div>
  ),
})`,...y.input.parameters?.docs?.source},description:{story:"Match the size to the surrounding controls: `sm` in dense toolbars, `lg` in touch layouts.\n\n@summary to match the controls around it: sm in toolbars, lg for touch",...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <Toggle aria-label="Italic" disabled>
      <ItalicIcon />
    </Toggle>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Italic" })).toBeDisabled()
  },
})`,...b.input.parameters?.docs?.source},description:{story:`An option that is unavailable in the current context, such as formatting in a code block.

@summary when the option does not apply, such as formatting in a code block`,...b.input.parameters?.docs?.description}}}})))()}S();export{g as Default,b as Disabled,v as Outline,y as Sizes,_ as WithText,x as __namedExportsOrder,h as default};