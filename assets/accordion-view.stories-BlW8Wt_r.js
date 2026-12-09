import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a,z as o}from"./iframe-jjVPm5WF.js";import{a as s,i as c,n as l,r as u,t as d}from"./accordion-QJPtoDA1.js";import{n as f,t as p}from"./selection-DVXDCEg7.js";function m(e){let{items:t,className:n}=e,{value:r,defaultValue:i,...a}=f(e);return(0,h.jsx)(d,{...a,value:r&&[...r],defaultValue:i&&[...i],className:n,children:t.map(e=>(0,h.jsxs)(u,{value:e.value,disabled:e.disabled,children:[(0,h.jsx)(c,{children:e.label}),(0,h.jsx)(l,{children:e.content})]},e.value))})}var h;function g(){return(g=e((()=>{o(),s(),p(),h=n()})))()}var _,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{t(),i(),_=o(),g(),v=n(),r(),{expect:y,fn:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,S=a.meta({title:`Composed/AccordionView`,component:m,parameters:{docs:{description:{component:"AccordionView renders an Accordion from an `items` list, so each heading and its content are\ndeclared once. One section is open at a time (`null` when all are closed); with `multiple` the\nvalue is a list.\nUse when the sections come from data, such as an FAQ; for custom layouts use [Accordion](?path=/docs/ui-accordion--docs).\n\n@summary an accordion built from an items list, single or multiple open sections"}}}}),C=[{value:`refunds`,label:`Can I get a refund?`,content:`Yes, within 30 days of purchase.`},{value:`seats`,label:`Can I add seats later?`,content:`Add seats any time from Billing.`},{value:`sso`,label:`Do you support SSO?`,content:`On the Enterprise plan.`,disabled:!0}],w=S.story({name:`Default`,args:{items:C,defaultValue:`refunds`,className:`w-80`},play:async({canvas:e,userEvent:t})=>{await y(e.getByText(`Yes, within 30 days of purchase.`)).toBeVisible(),await y(e.getByRole(`button`,{name:`Do you support SSO?`})).toBeDisabled(),await t.click(e.getByRole(`button`,{name:`Can I add seats later?`})),await x(()=>y(e.getByText(`Add seats any time from Billing.`)).toBeVisible()),await x(()=>y(e.getByRole(`button`,{name:`Can I get a refund?`})).toHaveAttribute(`aria-expanded`,`false`))}}),T=S.story({name:`Multiple`,args:{items:C,multiple:!0,className:`w-80`,onValueChange:b()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Can I get a refund?`})),await t.click(e.getByRole(`button`,{name:`Can I add seats later?`})),await x(()=>y(e.getByText(`Add seats any time from Billing.`)).toBeVisible()),await y(e.getByText(`Yes, within 30 days of purchase.`)).toBeVisible(),await y(n.onValueChange).toHaveBeenLastCalledWith([`refunds`,`seats`])}}),E=S.story({name:`Controlled`,args:{items:C,className:`w-80`,onValueChange:b()},render:function(e){let[t,n]=(0,_.useState)(`seats`);return(0,v.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,v.jsx)(m,{items:e.items,className:e.className,value:t,onValueChange:t=>{n(t),e.onValueChange?.(t)}}),(0,v.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Open: `,t??`none`]})]})},play:async({canvas:e,userEvent:t,args:n})=>{await y(e.getByText(`Add seats any time from Billing.`)).toBeVisible(),await t.click(e.getByRole(`button`,{name:`Can I add seats later?`})),await x(()=>y(e.getByText(`Open: none`)).toBeInTheDocument()),await y(n.onValueChange).toHaveBeenLastCalledWith(null),await t.click(e.getByRole(`button`,{name:`Can I get a refund?`})),await x(()=>y(e.getByText(`Open: refunds`)).toBeInTheDocument())}}),D=S.story({name:`Disabled`,args:{items:[{value:`refunds`,label:`Can I get a refund?`,content:`Yes, within 30 days of purchase.`,disabled:!0},{value:`seats`,label:`Can I add seats later?`,content:`Add seats any time from Billing.`,disabled:!0}],className:`w-80`},play:async({canvas:e})=>{await y(e.getByRole(`button`,{name:`Can I get a refund?`})).toBeDisabled()}}),O=[`Default`,`Multiple`,`Controlled`,`Disabled`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { items: faq, defaultValue: "refunds", className: "w-80" },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByText("Yes, within 30 days of purchase.")
    ).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "Do you support SSO?" })
    ).toBeDisabled()
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I add seats later?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Add seats any time from Billing.")).toBeVisible()
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Can I get a refund?" })
      ).toHaveAttribute("aria-expanded", "false")
    )
  },
})`,...w.input.parameters?.docs?.source},description:{story:`Opening a section closes the one open before; a \`disabled\` section cannot be opened.

@summary for an FAQ or settings sections, one open at a time`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  args: { items: faq, multiple: true, className: "w-80", onValueChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I get a refund?" })
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I add seats later?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Add seats any time from Billing.")).toBeVisible()
    )
    await expect(
      canvas.getByText("Yes, within 30 days of purchase.")
    ).toBeVisible()
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      "refunds",
      "seats",
    ])
  },
})`,...T.input.parameters?.docs?.source},description:{story:"`multiple` keeps several sections open; `value` and `onValueChange` then use a list.\n\n@summary for comparing several sections at once",...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Controlled",
  args: { items: faq, className: "w-80", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [open, setOpen] = useState<string | null>("seats")
    return (
      <div className="flex flex-col gap-2">
        <AccordionView
          items={args.items}
          className={args.className}
          value={open}
          onValueChange={(value) => {
            setOpen(value)
            ;(
              args.onValueChange as ((value: string | null) => void) | undefined
            )?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Open: {open ?? "none"}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByText("Add seats any time from Billing.")
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I add seats later?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Open: none")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I get a refund?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Open: refunds")).toBeInTheDocument()
    )
  },
})`,...E.input.parameters?.docs?.source},description:{story:"The parent owns the open section through `value` and `onValueChange`; closing it reports `null`.\n\n@summary when the parent owns the open section",...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  args: {
    items: [
      {
        value: "refunds",
        label: "Can I get a refund?",
        content: "Yes, within 30 days of purchase.",
        disabled: true,
      },
      {
        value: "seats",
        label: "Can I add seats later?",
        content: "Add seats any time from Billing.",
        disabled: true,
      },
    ],
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Can I get a refund?" })
    ).toBeDisabled()
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Every section is \`disabled\`, such as while the content loads.

@summary when no section can be opened right now`,...D.input.parameters?.docs?.description}}}})))()}k();export{E as Controlled,w as Default,D as Disabled,T as Multiple,O as __namedExportsOrder,S as default};