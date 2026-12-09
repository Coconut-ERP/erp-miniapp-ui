import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,S as n,V as r,n as i,r as a}from"./iframe-jjVPm5WF.js";import{a as o,i as s,n as c,r as l,t as u}from"./accordion-QJPtoDA1.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),o(),d=n(),r(),{expect:f,fn:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`UI/Accordion`,component:u,subcomponents:{AccordionItem:l,AccordionTrigger:s,AccordionContent:c},parameters:{docs:{description:{component:`Accordion is a vertical list of headings that each expand a section, such as an FAQ or the groups of a
long settings form. It saves space when users need only some sections. For one show/hide region use
[Collapsible](?path=/docs/ui-collapsible--docs); to switch between views where exactly one is shown use
[Tabs](?path=/docs/ui-tabs--docs).

@summary a list of headings that each expand a section, such as an FAQ`}}}}),g=h.story({name:`Default`,args:{onValueChange:p()},render:e=>(0,d.jsxs)(u,{...e,className:`w-80`,children:[(0,d.jsxs)(l,{value:`refunds`,children:[(0,d.jsx)(s,{children:`Can I get a refund?`}),(0,d.jsx)(c,{children:`Yes, within 30 days of purchase.`})]}),(0,d.jsxs)(l,{value:`seats`,children:[(0,d.jsx)(s,{children:`Can I add more seats?`}),(0,d.jsx)(c,{children:`Add seats any time from the billing page.`})]})]}),play:async({canvas:e,userEvent:t,args:n})=>{let r=e.getByRole(`button`,{name:`Can I get a refund?`}),i=e.getByRole(`button`,{name:`Can I add more seats?`});await t.click(r),await f(r).toHaveAttribute(`aria-expanded`,`true`),await m(()=>f(e.getByText(`Yes, within 30 days of purchase.`)).toBeVisible()),await t.click(i),await f(i).toHaveAttribute(`aria-expanded`,`true`),await f(r).toHaveAttribute(`aria-expanded`,`false`),await f(n.onValueChange).toHaveBeenLastCalledWith([`seats`],f.anything())}}),_=h.story({name:`Multiple`,render:e=>(0,d.jsxs)(u,{...e,multiple:!0,className:`w-80`,children:[(0,d.jsxs)(l,{value:`shipping`,children:[(0,d.jsx)(s,{children:`Shipping`}),(0,d.jsx)(c,{children:`Ships in 2–3 business days.`})]}),(0,d.jsxs)(l,{value:`returns`,children:[(0,d.jsx)(s,{children:`Returns`}),(0,d.jsx)(c,{children:`Free returns within 30 days.`})]})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Shipping`}),r=e.getByRole(`button`,{name:`Returns`});await t.click(n),await t.click(r),await f(n).toHaveAttribute(`aria-expanded`,`true`),await f(r).toHaveAttribute(`aria-expanded`,`true`)}}),v=h.story({name:`Default Open`,render:e=>(0,d.jsxs)(u,{...e,defaultValue:[`plan`],className:`w-80`,children:[(0,d.jsxs)(l,{value:`plan`,children:[(0,d.jsx)(s,{children:`Which plan am I on?`}),(0,d.jsx)(c,{children:`You are on the Pro plan.`})]}),(0,d.jsxs)(l,{value:`cancel`,children:[(0,d.jsx)(s,{children:`How do I cancel?`}),(0,d.jsx)(c,{children:`Cancel from the billing page.`})]})]}),play:async({canvas:e})=>{await f(e.getByRole(`button`,{name:`Which plan am I on?`})).toHaveAttribute(`aria-expanded`,`true`)}}),y=h.story({name:`Disabled`,render:e=>(0,d.jsxs)(u,{...e,className:`w-80`,children:[(0,d.jsxs)(l,{value:`general`,children:[(0,d.jsx)(s,{children:`General`}),(0,d.jsx)(c,{children:`Name, language and time zone.`})]}),(0,d.jsxs)(l,{value:`sso`,disabled:!0,children:[(0,d.jsx)(s,{children:`Single sign-on`}),(0,d.jsx)(c,{children:`Available on the Enterprise plan.`})]})]}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Single sign-on`});await f(t).toBeDisabled(),await f(t).toHaveAttribute(`data-disabled`),await f(Number(getComputedStyle(t).opacity)).toBeLessThan(1)}}),b=[`Default`,`Multiple`,`DefaultOpen`,`Disabled`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Accordion {...args} className="w-80">
      <AccordionItem value="refunds">
        <AccordionTrigger>Can I get a refund?</AccordionTrigger>
        <AccordionContent>Yes, within 30 days of purchase.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="seats">
        <AccordionTrigger>Can I add more seats?</AccordionTrigger>
        <AccordionContent>
          Add seats any time from the billing page.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const refunds = canvas.getByRole("button", { name: "Can I get a refund?" })
    const seats = canvas.getByRole("button", { name: "Can I add more seats?" })
    await userEvent.click(refunds)
    await expect(refunds).toHaveAttribute("aria-expanded", "true")
    await waitFor(() =>
      expect(canvas.getByText("Yes, within 30 days of purchase.")).toBeVisible()
    )
    await userEvent.click(seats)
    await expect(seats).toHaveAttribute("aria-expanded", "true")
    await expect(refunds).toHaveAttribute("aria-expanded", "false")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ["seats"],
      expect.anything()
    )
  },
})`,...g.input.parameters?.docs?.source},description:{story:`An FAQ where opening one answer closes the other. \`onValueChange\` reports the open items.

@summary for FAQs where reading one answer at a time keeps the page short`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Multiple",
  render: (args) => (
    <Accordion {...args} multiple className="w-80">
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Ships in 2–3 business days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>Free returns within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas, userEvent }) => {
    const shipping = canvas.getByRole("button", { name: "Shipping" })
    const returns = canvas.getByRole("button", { name: "Returns" })
    await userEvent.click(shipping)
    await userEvent.click(returns)
    await expect(shipping).toHaveAttribute("aria-expanded", "true")
    await expect(returns).toHaveAttribute("aria-expanded", "true")
  },
})`,..._.input.parameters?.docs?.source},description:{story:`\`multiple\` lets users keep several sections open, for comparing answers or filling several form groups.

@summary when users compare answers or fill several sections side by side`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Default Open",
  render: (args) => (
    <Accordion {...args} defaultValue={["plan"]} className="w-80">
      <AccordionItem value="plan">
        <AccordionTrigger>Which plan am I on?</AccordionTrigger>
        <AccordionContent>You are on the Pro plan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="cancel">
        <AccordionTrigger>How do I cancel?</AccordionTrigger>
        <AccordionContent>Cancel from the billing page.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Which plan am I on?" })
    ).toHaveAttribute("aria-expanded", "true")
  },
})`,...v.input.parameters?.docs?.source},description:{story:`Open the most relevant section on load with \`defaultValue\`, such as the answer the user came for.

@summary when one section is what most users came for, such as the top question`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Disabled",
  render: (args) => (
    <Accordion {...args} className="w-80">
      <AccordionItem value="general">
        <AccordionTrigger>General</AccordionTrigger>
        <AccordionContent>Name, language and time zone.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionTrigger>Single sign-on</AccordionTrigger>
        <AccordionContent>Available on the Enterprise plan.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Single sign-on" })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveAttribute("data-disabled")
    await expect(Number(getComputedStyle(trigger).opacity)).toBeLessThan(1)
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Keep a section that does not apply visible but \`disabled\`, such as options of a plan the user lacks.

@summary when a section does not apply, such as options locked by plan or role`,...y.input.parameters?.docs?.description}}}})))()}x();export{g as Default,v as DefaultOpen,y as Disabled,_ as Multiple,b as __namedExportsOrder,h as default};