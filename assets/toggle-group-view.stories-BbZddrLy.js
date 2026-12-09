import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{_ as s,d as c,ht as l,t as u,x as d,y as f,yt as p}from"./lucide-react-DNzH74PT.js";import{n as m,t as h}from"./selection-DVXDCEg7.js";import{n as g,r as _,t as v}from"./toggle-group-CtUxYY3I.js";function y(e){let{items:t,variant:n,size:r,hideLabel:i,disabled:a,className:o,"aria-label":s}=e;return(0,b.jsx)(v,{...m(e),variant:n,size:r,disabled:a,"aria-label":s,className:o,children:t.map(e=>{let t=i&&typeof e.label==`string`;return(0,b.jsxs)(g,{value:e.value,disabled:e.disabled,"aria-label":t?e.label:void 0,children:[e.icon,!t&&e.label]},e.value)})})}var b;function x(){return(x=e((()=>{o(),_(),h(),b=n()})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{t(),i(),u(),S=o(),x(),C=n(),r(),{expect:w,fn:T}=__STORYBOOK_MODULE_TEST__,E=a.meta({title:`Composed/ToggleGroupView`,component:y,parameters:{docs:{description:{component:"ToggleGroupView renders a Toggle Group from an `items` list, so each button is declared once.\nOne value is pressed at a time (`null` when released); with `multiple` the value is a list.\nUse when the options come from data; for custom layouts use [ToggleGroup](?path=/docs/ui-toggle-group--docs).\n\n@summary a toggle group built from an items list, single or multiple choice"}}}}),D=[{value:`left`,label:`Left`,icon:(0,C.jsx)(s,{})},{value:`center`,label:`Center`,icon:(0,C.jsx)(d,{})},{value:`right`,label:`Right`,icon:(0,C.jsx)(f,{})}],O=E.story({name:`Default`,args:{items:D,defaultValue:`left`,variant:`outline`,"aria-label":`Text alignment`},play:async({canvas:e,userEvent:t})=>{await w(e.getByRole(`button`,{name:`Left`})).toHaveAttribute(`aria-pressed`,`true`),await t.click(e.getByRole(`button`,{name:`Center`})),await w(e.getByRole(`button`,{name:`Center`})).toHaveAttribute(`aria-pressed`,`true`),await w(e.getByRole(`button`,{name:`Left`})).toHaveAttribute(`aria-pressed`,`false`)}}),k=[{value:`bold`,label:`Bold`,icon:(0,C.jsx)(l,{})},{value:`italic`,label:`Italic`,icon:(0,C.jsx)(p,{})},{value:`underline`,label:`Underline`,icon:(0,C.jsx)(c,{})}],A=E.story({name:`Multiple`,args:{items:k,multiple:!0,size:`sm`,"aria-label":`Text formatting`,onValueChange:T()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Bold`})),await t.click(e.getByRole(`button`,{name:`Italic`})),await w(n.onValueChange).toHaveBeenLastCalledWith([`bold`,`italic`])}}),j=E.story({name:`Icon Only`,args:{items:k,multiple:!0,hideLabel:!0,"aria-label":`Text formatting`,onValueChange:T()},play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Bold`});await w(r).toHaveAttribute(`aria-label`,`Bold`),await w(e.queryByText(`Bold`)).not.toBeInTheDocument(),await t.click(r),await w(n.onValueChange).toHaveBeenLastCalledWith([`bold`])}}),M=[{value:`list`,label:`List`},{value:`board`,label:`Board`},{value:`calendar`,label:`Calendar`,disabled:!0}],N=E.story({name:`Controlled`,args:{items:M,variant:`outline`,"aria-label":`View`,onValueChange:T()},render:function(e){let[t,n]=(0,S.useState)(`list`);return(0,C.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,C.jsx)(y,{items:e.items,variant:e.variant,"aria-label":e[`aria-label`],value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,C.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`View: `,t??`none`]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await w(e.getByRole(`button`,{name:`Calendar`})).toBeDisabled(),await t.click(e.getByRole(`button`,{name:`Board`})),await w(e.getByText(`View: board`)).toBeInTheDocument(),await w(n.onValueChange).toHaveBeenLastCalledWith(`board`),await t.click(e.getByRole(`button`,{name:`Board`})),await w(e.getByText(`View: none`)).toBeInTheDocument(),await w(n.onValueChange).toHaveBeenLastCalledWith(null)}}),P=E.story({name:`Disabled`,args:{items:D,defaultValue:`center`,disabled:!0,"aria-label":`Text alignment`},play:async({canvas:e})=>{await w(e.getByRole(`button`,{name:`Left`})).toBeDisabled(),await w(e.getByRole(`button`,{name:`Center`})).toHaveAttribute(`aria-pressed`,`true`)}}),F=[`Default`,`Multiple`,`IconOnly`,`Controlled`,`Disabled`],O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: {
    items: alignments,
    defaultValue: "left",
    variant: "outline",
    "aria-label": "Text alignment",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Left" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    await userEvent.click(canvas.getByRole("button", { name: "Center" }))
    await expect(
      canvas.getByRole("button", { name: "Center" })
    ).toHaveAttribute("aria-pressed", "true")
    await expect(canvas.getByRole("button", { name: "Left" })).toHaveAttribute(
      "aria-pressed",
      "false"
    )
  },
})`,...O.input.parameters?.docs?.source},description:{story:`A single choice: pressing one button releases the others; \`icon\` shows before the label.

@summary for a single choice in a toolbar, such as text alignment`,...O.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  args: {
    items: formats,
    multiple: true,
    size: "sm",
    "aria-label": "Text formatting",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }))
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      "bold",
      "italic",
    ])
  },
})`,...A.input.parameters?.docs?.source},description:{story:"`multiple` lets several buttons stay pressed; `value` and `onValueChange` then use a list.\n\n@summary for independent options pressed together, such as text formatting",...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Icon Only",
  args: {
    items: formats,
    multiple: true,
    hideLabel: true,
    "aria-label": "Text formatting",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const bold = canvas.getByRole("button", { name: "Bold" })
    await expect(bold).toHaveAttribute("aria-label", "Bold")
    await expect(canvas.queryByText("Bold")).not.toBeInTheDocument()
    await userEvent.click(bold)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["bold"])
  },
})`,...j.input.parameters?.docs?.source},description:{story:`\`hideLabel\` shows only the icons; each label becomes the button's accessible name, so screen
readers still say "Bold".

@summary for an icon-only toolbar`,...j.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: {
    items: views,
    variant: "outline",
    "aria-label": "View",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [view, setView] = useState<string | null>("list")
    return (
      <div className="flex flex-col gap-2">
        <ToggleGroupView
          items={args.items}
          variant={args.variant}
          aria-label={args["aria-label"]}
          value={view}
          onValueChange={(value) => {
            setView(value)
            ;(
              args.onValueChange as ((value: string | null) => void) | undefined
            )?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">View: {view ?? "none"}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByRole("button", { name: "Calendar" })
    ).toBeDisabled()
    await userEvent.click(canvas.getByRole("button", { name: "Board" }))
    await expect(canvas.getByText("View: board")).toBeInTheDocument()
    await expect(args.onValueChange).toHaveBeenLastCalledWith("board")
    await userEvent.click(canvas.getByRole("button", { name: "Board" }))
    await expect(canvas.getByText("View: none")).toBeInTheDocument()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
  },
})`,...N.input.parameters?.docs?.source},description:{story:"The parent owns the pressed value through `value` and `onValueChange`; pressing the pressed\nbutton again releases it and reports `null`. A `disabled` item cannot be pressed.\n\n@summary when the parent owns the pressed value",...N.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: alignments,
    defaultValue: "center",
    disabled: true,
    "aria-label": "Text alignment",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Left" })).toBeDisabled()
    await expect(
      canvas.getByRole("button", { name: "Center" })
    ).toHaveAttribute("aria-pressed", "true")
  },
})`,...P.input.parameters?.docs?.source},description:{story:`The value cannot change right now, such as while a document is read-only.

@summary when the value cannot change right now`,...P.input.parameters?.docs?.description}}}})))()}I();export{N as Controlled,O as Default,P as Disabled,j as IconOnly,A as Multiple,F as __namedExportsOrder,E as default};