import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-DaeI-I_N.js";import{_ as o,h as s,l as c,rt as l,st as u,t as d,y as f}from"./lucide-react-B_Evnmej.js";import{n as p,r as m,t as h}from"./toggle-group-DX0RAsIR.js";var g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{t(),i(),d(),m(),g=n(),r(),{expect:_,fn:v}=__STORYBOOK_MODULE_TEST__,y=a.meta({title:`UI/Toggle Group`,component:h,subcomponents:{ToggleGroupItem:p},parameters:{docs:{description:{component:"Toggle Group is a set of related [Toggle](?path=/docs/ui-toggle--docs) buttons. By default one\nitem can be pressed at a time (like a segmented control); set `multiple` to allow several, such\nas Bold + Italic. `variant` and `size` on the group apply to every item. Give the group an\n`aria-label` and every icon-only item an `aria-label`. For a choice inside a form prefer\n[Radio Group](?path=/docs/ui-radio-group--docs).\n\n@summary a set of related toggle buttons, single or multiple choice"}}}}),b=y.story({name:`Default`,args:{onValueChange:v()},render:e=>(0,g.jsxs)(h,{"aria-label":`Text alignment`,defaultValue:[`left`],...e,children:[(0,g.jsx)(p,{value:`left`,"aria-label":`Align left`,children:(0,g.jsx)(s,{})}),(0,g.jsx)(p,{value:`center`,"aria-label":`Align center`,children:(0,g.jsx)(f,{})}),(0,g.jsx)(p,{value:`right`,"aria-label":`Align right`,children:(0,g.jsx)(o,{})})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Align left`}),i=e.getByRole(`button`,{name:`Align center`});await _(r).toHaveAttribute(`aria-pressed`,`true`),await t.click(i),await _(i).toHaveAttribute(`aria-pressed`,`true`),await _(r).toHaveAttribute(`aria-pressed`,`false`),await _(n.onValueChange).toHaveBeenCalledOnce()}}),x=y.story({name:`Multiple`,render:()=>(0,g.jsxs)(h,{"aria-label":`Text formatting`,multiple:!0,variant:`outline`,children:[(0,g.jsx)(p,{value:`bold`,"aria-label":`Bold`,children:(0,g.jsx)(l,{})}),(0,g.jsx)(p,{value:`italic`,"aria-label":`Italic`,children:(0,g.jsx)(u,{})}),(0,g.jsx)(p,{value:`underline`,"aria-label":`Underline`,children:(0,g.jsx)(c,{})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Bold`})),await t.click(e.getByRole(`button`,{name:`Italic`})),await _(e.getByRole(`button`,{name:`Bold`})).toHaveAttribute(`aria-pressed`,`true`),await _(e.getByRole(`button`,{name:`Italic`})).toHaveAttribute(`aria-pressed`,`true`)}}),S=y.story({name:`Outline`,render:()=>(0,g.jsxs)(h,{"aria-label":`Time range`,variant:`outline`,defaultValue:[`week`],children:[(0,g.jsx)(p,{value:`day`,children:`Day`}),(0,g.jsx)(p,{value:`week`,children:`Week`}),(0,g.jsx)(p,{value:`month`,children:`Month`})]})}),C=y.story({name:`Joined`,render:()=>(0,g.jsxs)(h,{"aria-label":`View`,variant:`outline`,spacing:0,defaultValue:[`list`],children:[(0,g.jsx)(p,{value:`list`,children:`List`}),(0,g.jsx)(p,{value:`board`,children:`Board`}),(0,g.jsx)(p,{value:`calendar`,children:`Calendar`})]})}),w=y.story({name:`Sizes`,render:()=>(0,g.jsxs)(`div`,{className:`flex flex-col items-start gap-3`,children:[(0,g.jsxs)(h,{"aria-label":`Formatting, small`,size:`sm`,variant:`outline`,multiple:!0,children:[(0,g.jsx)(p,{value:`bold`,"aria-label":`Bold`,children:(0,g.jsx)(l,{})}),(0,g.jsx)(p,{value:`italic`,"aria-label":`Italic`,children:(0,g.jsx)(u,{})})]}),(0,g.jsxs)(h,{"aria-label":`Formatting, default`,size:`default`,variant:`outline`,multiple:!0,children:[(0,g.jsx)(p,{value:`bold`,"aria-label":`Bold`,children:(0,g.jsx)(l,{})}),(0,g.jsx)(p,{value:`italic`,"aria-label":`Italic`,children:(0,g.jsx)(u,{})})]}),(0,g.jsxs)(h,{"aria-label":`Formatting, large`,size:`lg`,variant:`outline`,multiple:!0,children:[(0,g.jsx)(p,{value:`bold`,"aria-label":`Bold`,children:(0,g.jsx)(l,{})}),(0,g.jsx)(p,{value:`italic`,"aria-label":`Italic`,children:(0,g.jsx)(u,{})})]})]})}),T=y.story({name:`Vertical`,render:()=>(0,g.jsxs)(h,{"aria-label":`Text alignment`,orientation:`vertical`,variant:`outline`,defaultValue:[`left`],children:[(0,g.jsx)(p,{value:`left`,"aria-label":`Align left`,children:(0,g.jsx)(s,{})}),(0,g.jsx)(p,{value:`center`,"aria-label":`Align center`,children:(0,g.jsx)(f,{})}),(0,g.jsx)(p,{value:`right`,"aria-label":`Align right`,children:(0,g.jsx)(o,{})})]}),play:async({canvas:e,userEvent:t})=>{await _(e.getByRole(`group`,{name:`Text alignment`})).toHaveAttribute(`data-orientation`,`vertical`),await t.click(e.getByRole(`button`,{name:`Align left`})),await t.keyboard(`{ArrowDown}`),await _(e.getByRole(`button`,{name:`Align center`})).toHaveFocus()}}),E=y.story({name:`Disabled`,render:()=>(0,g.jsxs)(h,{"aria-label":`Text formatting`,multiple:!0,disabled:!0,children:[(0,g.jsx)(p,{value:`bold`,"aria-label":`Bold`,children:(0,g.jsx)(l,{})}),(0,g.jsx)(p,{value:`italic`,"aria-label":`Italic`,children:(0,g.jsx)(u,{})})]}),play:async({canvas:e})=>{await _(e.getByRole(`button`,{name:`Bold`})).toBeDisabled()}}),D=[`Default`,`Multiple`,`Outline`,`Joined`,`Sizes`,`Vertical`,`Disabled`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]} {...args}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const left = canvas.getByRole("button", { name: "Align left" })
    const center = canvas.getByRole("button", { name: "Align center" })
    await expect(left).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(center)
    await expect(center).toHaveAttribute("aria-pressed", "true")
    await expect(left).toHaveAttribute("aria-pressed", "false")
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A single choice, such as text alignment: pressing one item releases the others.

@summary for a single choice in a toolbar, such as text alignment`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  render: () => (
    <ToggleGroup aria-label="Text formatting" multiple variant="outline">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }))
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }))
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    await expect(
      canvas.getByRole("button", { name: "Italic" })
    ).toHaveAttribute("aria-pressed", "true")
  },
})`,...x.input.parameters?.docs?.source},description:{story:`\`multiple\` lets several items be pressed together, such as text formatting.

@summary when several options can be on together, such as text formatting`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Outline",
  render: () => (
    <ToggleGroup
      aria-label="Time range"
      variant="outline"
      defaultValue={["week"]}
    >
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
})`,...S.input.parameters?.docs?.source},description:{story:`\`variant="outline"\` borders every item so the group reads as a control outside a toolbar.

@summary for a toggle group outside a toolbar`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Joined",
  render: () => (
    <ToggleGroup
      aria-label="View"
      variant="outline"
      spacing={0}
      defaultValue={["list"]}
    >
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
      <ToggleGroupItem value="calendar">Calendar</ToggleGroupItem>
    </ToggleGroup>
  ),
})`,...C.input.parameters?.docs?.source},description:{story:`\`spacing={0}\` joins the items into one segmented bar with shared borders.

@summary when the options should read as one segmented control`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <ToggleGroup
        aria-label="Formatting, small"
        size="sm"
        variant="outline"
        multiple
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Formatting, default"
        size="default"
        variant="outline"
        multiple
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Formatting, large"
        size="lg"
        variant="outline"
        multiple
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
})`,...w.input.parameters?.docs?.source},description:{story:"Set `size` on the group, not on each item: `sm` for dense toolbars, `lg` for touch layouts.\n\n@summary to match the density: sm in toolbars, lg for touch",...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Vertical",
  render: () => (
    <ToggleGroup
      aria-label="Text alignment"
      orientation="vertical"
      variant="outline"
      defaultValue={["left"]}
    >
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("group", { name: "Text alignment" })
    ).toHaveAttribute("data-orientation", "vertical")
    await userEvent.click(canvas.getByRole("button", { name: "Align left" }))
    await userEvent.keyboard("{ArrowDown}")
    await expect(
      canvas.getByRole("button", { name: "Align center" })
    ).toHaveFocus()
  },
})`,...T.input.parameters?.docs?.source},description:{story:`\`orientation="vertical"\` stacks the items, for a side toolbar.

@summary for a side toolbar`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: () => (
    <ToggleGroup aria-label="Text formatting" multiple disabled>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Bold" })).toBeDisabled()
  },
})`,...E.input.parameters?.docs?.source},description:{story:`\`disabled\` on the group disables every item, for example while the editor is read-only.

@summary when the content cannot be changed, such as a read-only editor`,...E.input.parameters?.docs?.description}}}})))()}O();export{b as Default,E as Disabled,C as Joined,x as Multiple,S as Outline,w as Sizes,T as Vertical,D as __namedExportsOrder,y as default};