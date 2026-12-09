import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{F as o,rt as s,t as c}from"./lucide-react-B_Evnmej.js";import{r as l,t as u}from"./button-BCLSeW1Q.js";import{a as d,i as f,n as p,r as m,t as h}from"./tooltip-B4gNfi7Z.js";import{r as g,t as _}from"./kbd-DsidLvHi.js";var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),i(),c(),l(),g(),d(),v=n(),r(),{expect:y,screen:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,S=a.meta({title:`UI/Tooltip`,component:h,subcomponents:{TooltipProvider:m,TooltipTrigger:f,TooltipContent:p},parameters:{docs:{description:{component:`Tooltip shows a short text label for a control on hover or keyboard focus, most often the name of an
icon-only button. Keep it to a few words and never put essential or interactive content in it: touch
users do not see it. The icon button still needs its own \`aria-label\`. Wrap the app once in
\`TooltipProvider\` so moving between tooltips opens them without delay. For a preview of a link use
[Hover Card](?path=/docs/ui-hover-card--docs); for interactive content use
[Popover](?path=/docs/ui-popover--docs).

@summary a short hover or focus label, usually for an icon-only button`}}}}),C=S.story({name:`Default`,render:e=>(0,v.jsx)(m,{children:(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(f,{render:(0,v.jsx)(u,{variant:`outline`,size:`icon`,"aria-label":`Bold`}),children:(0,v.jsx)(s,{})}),(0,v.jsx)(p,{children:`Bold`})]})}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Bold`});await t.hover(n);let r=await b.findByText(`Bold`);await x(()=>y(r).toBeVisible()),await t.unhover(n),await x(()=>y(b.queryByText(`Bold`)).not.toBeInTheDocument())}}),w=S.story({name:`With Shortcut`,render:e=>(0,v.jsx)(m,{children:(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(f,{render:(0,v.jsx)(u,{variant:`outline`,size:`icon`,"aria-label":`Save`}),children:(0,v.jsx)(o,{})}),(0,v.jsxs)(p,{children:[`Save `,(0,v.jsx)(_,{children:`⌘S`})]})]})}),play:async({canvas:e,userEvent:t})=>{await t.hover(e.getByRole(`button`,{name:`Save`}));let n=await b.findByText(`⌘S`);await x(()=>y(n).toBeVisible()),await t.keyboard(`{Escape}`),await x(()=>y(b.queryByText(`⌘S`)).not.toBeInTheDocument())}}),T=S.story({name:`Sides`,render:e=>(0,v.jsx)(m,{children:(0,v.jsxs)(`div`,{className:`flex gap-2 p-12`,children:[(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(f,{render:(0,v.jsx)(u,{variant:`outline`}),children:`Top`}),(0,v.jsx)(p,{side:`top`,children:`Shown above`})]}),(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(f,{render:(0,v.jsx)(u,{variant:`outline`}),children:`Right`}),(0,v.jsx)(p,{side:`right`,children:`Shown to the right`})]}),(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(f,{render:(0,v.jsx)(u,{variant:`outline`}),children:`Bottom`}),(0,v.jsx)(p,{side:`bottom`,children:`Shown below`})]}),(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(f,{render:(0,v.jsx)(u,{variant:`outline`}),children:`Left`}),(0,v.jsx)(p,{side:`left`,children:`Shown to the left`})]})]})}),play:async({canvas:e,userEvent:t})=>{await t.hover(e.getByRole(`button`,{name:`Right`}));let n=await b.findByText(`Shown to the right`);await x(()=>y(n).toBeVisible()),await t.keyboard(`{Escape}`),await x(()=>y(b.queryByText(`Shown to the right`)).not.toBeInTheDocument())}}),E=[`Default`,`WithShortcut`,`Sides`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Bold" />}
        >
          <BoldIcon />
        </TooltipTrigger>
        <TooltipContent>Bold</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Bold" })
    await userEvent.hover(button)
    const tooltip = await screen.findByText("Bold")
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.unhover(button)
    await waitFor(() =>
      expect(screen.queryByText("Bold")).not.toBeInTheDocument()
    )
  },
})`,...C.input.parameters?.docs?.source},description:{story:`Name an icon-only button. Moving the pointer away hides the tooltip.

@summary to name an icon-only button`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Shortcut",
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Save" />}
        >
          <SaveIcon />
        </TooltipTrigger>
        <TooltipContent>
          Save <Kbd>⌘S</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Save" }))
    const shortcut = await screen.findByText("⌘S")
    await waitFor(() => expect(shortcut).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("⌘S")).not.toBeInTheDocument()
    )
  },
})`,...w.input.parameters?.docs?.source},description:{story:`Teach the keyboard shortcut of an action next to its name with a \`Kbd\`.

@summary to teach the keyboard shortcut of an action`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sides",
  render: (args) => (
    <TooltipProvider>
      <div className="flex gap-2 p-12">
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Top
          </TooltipTrigger>
          <TooltipContent side="top">Shown above</TooltipContent>
        </Tooltip>
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Right
          </TooltipTrigger>
          <TooltipContent side="right">Shown to the right</TooltipContent>
        </Tooltip>
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Bottom
          </TooltipTrigger>
          <TooltipContent side="bottom">Shown below</TooltipContent>
        </Tooltip>
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Left
          </TooltipTrigger>
          <TooltipContent side="left">Shown to the left</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Right" }))
    const tooltip = await screen.findByText("Shown to the right")
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("Shown to the right")).not.toBeInTheDocument()
    )
  },
})`,...T.input.parameters?.docs?.source},description:{story:"`side` (top by default) keeps the tooltip off nearby content, such as `right` in a vertical toolbar.\n\n@summary when the default position would cover nearby content",...T.input.parameters?.docs?.description}}}})))()}D();export{C as Default,T as Sides,w as WithShortcut,E as __namedExportsOrder,S as default};