import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-O7Wkrg95.js";import{r as o,t as s}from"./button-pc7gaolx.js";import{n as c,t as l}from"./input-bMpDEWUG.js";import{d as u,o as d,t as f}from"./field-CfTIn6Gx.js";import{a as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./popover-CQWws5Kr.js";var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{t(),i(),o(),u(),c(),v(),b=n(),r(),{expect:x,screen:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w=a.meta({title:`UI/Popover`,component:y,subcomponents:{PopoverTrigger:g,PopoverContent:h,PopoverHeader:m,PopoverTitle:p,PopoverDescription:_},parameters:{docs:{description:{component:`Popover shows interactive content in a floating panel anchored to its trigger: a small form, a
share box, extra options. It opens on click and closes on Escape or an outside click; the page stays
usable. For a hint on hover use [Tooltip](?path=/docs/ui-tooltip--docs); for a preview of a link use
[Hover Card](?path=/docs/ui-hover-card--docs); for a focused task that blocks the page use
[Dialog](?path=/docs/ui-dialog--docs).

@summary a floating panel of interactive content anchored to a trigger`}}}}),T=w.story({name:`Default`,render:e=>(0,b.jsxs)(y,{...e,children:[(0,b.jsx)(g,{render:(0,b.jsx)(s,{variant:`outline`}),children:`Plan details`}),(0,b.jsx)(h,{children:(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{children:`Pro plan`}),(0,b.jsx)(_,{children:`10 seats, 100 GB storage, renews on 1 March.`})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Plan details`}));let n=await S.findByRole(`dialog`,{name:`Pro plan`});await C(()=>x(n).toBeVisible()),await t.keyboard(`{Escape}`),await C(()=>x(S.queryByRole(`dialog`)).not.toBeInTheDocument())}}),E=w.story({name:`With Form`,render:e=>(0,b.jsxs)(y,{...e,children:[(0,b.jsx)(g,{render:(0,b.jsx)(s,{variant:`outline`}),children:`Set width`}),(0,b.jsxs)(h,{children:[(0,b.jsxs)(m,{children:[(0,b.jsx)(p,{children:`Dimensions`}),(0,b.jsx)(_,{children:`Set the width of the layer.`})]}),(0,b.jsxs)(f,{children:[(0,b.jsx)(d,{htmlFor:`popover-form-width`,children:`Width`}),(0,b.jsx)(l,{id:`popover-form-width`,defaultValue:`100%`})]})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Set width`}));let n=await S.findByLabelText(`Width`);await C(()=>x(n).toBeVisible()),await t.click(e.getByRole(`button`,{name:`Set width`})),await C(()=>x(S.queryByRole(`dialog`)).not.toBeInTheDocument())}}),D=w.story({name:`Sides`,render:e=>(0,b.jsxs)(`div`,{className:`flex gap-2 p-16`,children:[(0,b.jsxs)(y,{...e,children:[(0,b.jsx)(g,{render:(0,b.jsx)(s,{variant:`outline`}),children:`Top`}),(0,b.jsx)(h,{side:`top`,children:`Opens above the trigger.`})]}),(0,b.jsxs)(y,{...e,children:[(0,b.jsx)(g,{render:(0,b.jsx)(s,{variant:`outline`}),children:`Right`}),(0,b.jsx)(h,{side:`right`,children:`Opens to the right of the trigger.`})]}),(0,b.jsxs)(y,{...e,children:[(0,b.jsx)(g,{render:(0,b.jsx)(s,{variant:`outline`}),children:`Bottom`}),(0,b.jsx)(h,{side:`bottom`,children:`Opens below the trigger.`})]}),(0,b.jsxs)(y,{...e,children:[(0,b.jsx)(g,{render:(0,b.jsx)(s,{variant:`outline`}),children:`Left`}),(0,b.jsx)(h,{side:`left`,children:`Opens to the left of the trigger.`})]})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Top`}));let n=await S.findByText(`Opens above the trigger.`);await C(()=>x(n).toBeVisible()),await t.keyboard(`{Escape}`),await C(()=>x(S.queryByText(`Opens above the trigger.`)).not.toBeInTheDocument())}}),O=[`Default`,`WithForm`,`Sides`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Plan details
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Pro plan</PopoverTitle>
          <PopoverDescription>
            10 seats, 100 GB storage, renews on 1 March.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Plan details" }))
    const popover = await screen.findByRole("dialog", { name: "Pro plan" })
    await waitFor(() => expect(popover).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Extra information next to a control, with a title and description. Escape closes it.

@summary for extra information next to a control`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "With Form",
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Set width
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the width of the layer.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor="popover-form-width">Width</FieldLabel>
          <Input id="popover-form-width" defaultValue="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Set width" }))
    const width = await screen.findByLabelText("Width")
    await waitFor(() => expect(width).toBeVisible())
    await userEvent.click(canvas.getByRole("button", { name: "Set width" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})`,...E.input.parameters?.docs?.source},description:{story:`Edit one or two values in place without opening a modal. Label each input with \`FieldLabel\`.

@summary to edit one or two values in place without a modal`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sides",
  render: (args) => (
    <div className="flex gap-2 p-16">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Top
        </PopoverTrigger>
        <PopoverContent side="top">Opens above the trigger.</PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Right
        </PopoverTrigger>
        <PopoverContent side="right">
          Opens to the right of the trigger.
        </PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Bottom
        </PopoverTrigger>
        <PopoverContent side="bottom">Opens below the trigger.</PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Left
        </PopoverTrigger>
        <PopoverContent side="left">
          Opens to the left of the trigger.
        </PopoverContent>
      </Popover>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Top" }))
    const content = await screen.findByText("Opens above the trigger.")
    await waitFor(() => expect(content).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByText("Opens above the trigger.")
      ).not.toBeInTheDocument()
    )
  },
})`,...D.input.parameters?.docs?.source},description:{story:`\`side\` (bottom by default) places the popover where it does not cover what the user is working on.
It flips automatically when there is no room.

@summary when the default position would cover what users work on`,...D.input.parameters?.docs?.description}}}})))()}k();export{T as Default,D as Sides,E as WithForm,O as __namedExportsOrder,w as default};